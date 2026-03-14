/**
 * Cart Agent — Builds optimized carts from parsed intent + product catalog
 * Maximizes value within budget constraints
 */
const { callLLM } = require('../services/llm');
const { searchProducts, getCatalogForLLM } = require('../services/catalog');

/**
 * Build a smart cart from parsed intent
 */
async function buildCart({ parsedIntent, category, budget, selectedOption }) {
  // Gather search keywords from intent
  const keywords = [
    ...(parsedIntent?.items_needed || []),
    ...(parsedIntent?.constraints || []),
    parsedIntent?.occasion || '',
    selectedOption || '',
  ].filter(Boolean);

  const budgetNum = budget ? parseFloat(budget) : Infinity;

  // Search catalog with relevance scoring
  const matchedProducts = searchProducts({
    keywords,
    category,
    maxPrice: budgetNum,
    limit: 40,
  });

  // If LLM is available, let it curate the selection
  const catalogForLLM = getCatalogForLLM(category);

  const systemPrompt = `CART_BUILDING
You are an AI shopping cart builder for Blinkit. Based on the user's intent and matched products, build an optimal cart.

Rules:
1. Select products that genuinely match the user's need
2. Assign sensible quantities (e.g., 1 packet of milk, 12 eggs, 2 packets of snacks)
3. Stay within the budget if one is specified
4. Prioritize variety over quantity
5. Include 6-12 items typically
6. prefer cheaper options when budget is tight

Respond in JSON:
{
  "cart": [
    { "id": "product_id", "name": "product name", "category": "category", "price": number, "quantity": number, "weight": "weight string", "reason": "why this item" }
  ],
  "reasoning": "string explaining your cart choices"
}`;

  const userMessage = `Intent: ${JSON.stringify(parsedIntent)}
${selectedOption ? `User selected: "${selectedOption}"` : ''}
Budget: ${budget ? '₹' + budget : 'No limit'}

Top matching products:
${JSON.stringify(matchedProducts.map(p => ({ id: p.id, name: p.name, category: p.category, price: p.price, weight: p.weight })), null, 0)}`;

  try {
    const llmResult = await callLLM(systemPrompt, userMessage);

    if (llmResult.cart) {
      return {
        cart: llmResult.cart,
        cartReasoning: llmResult.reasoning || 'Cart built based on your preferences and budget.',
      };
    }
  } catch (e) {
    console.log('⚠️ LLM cart building failed, using smart fallback');
  }

  // Smart fallback: build cart without LLM
  return buildCartFallback(parsedIntent, matchedProducts, budgetNum, selectedOption);
}

/**
 * Fallback cart builder (no LLM needed)
 */
function buildCartFallback(parsedIntent, matchedProducts, budget, selectedOption) {
  const occasion = (parsedIntent?.occasion || '').toLowerCase();
  const option = (selectedOption || '').toLowerCase();

  let cart = [];
  let totalSpent = 0;

  // Map of occasion-specific product profiles
  const occasionProfiles = {
    'diwali': {
      'puja kit & supplies': ['puja', 'diya', 'agarbatti', 'camphor', 'wicks', 'kumkum', 'coconut', 'thali', 'oil', 'match'],
      'sweets & dry fruits': ['sweet', 'mithai', 'kaju', 'soan papdi', 'rasgulla', 'dry fruit', 'almond', 'cashew'],
      'decorations & lights': ['rangoli', 'toran', 'fairy light', 'electric diya', 'candle', 'decoration'],
      'everything': ['puja', 'diya', 'sweet', 'dry fruit', 'rangoli', 'decoration', 'light'],
    },
    'breakfast': {
      'traditional indian': ['poha', 'upma', 'eggs', 'bread', 'butter', 'curd', 'milk'],
      'continental': ['cereal', 'corn flakes', 'bread', 'butter', 'jam', 'eggs', 'milk', 'croissant'],
      'healthy': ['oats', 'muesli', 'fruits', 'yogurt', 'banana', 'honey', 'milk'],
      'mix of everything': ['eggs', 'bread', 'milk', 'cereal', 'oats', 'butter', 'banana', 'curd'],
    },
    'trip': {
      'weekend getaway': ['snacks', 'water', 'chips', 'biscuit', 'juice', 'toothbrush', 'sanitizer', 'wipes'],
      'road trip': ['chips', 'snacks', 'cold drink', 'water', 'noodles', 'juice', 'tissue', 'biscuit'],
      'trekking': ['energy', 'peanuts', 'water', 'ors', 'band-aid', 'pain', 'sanitizer', 'dry fruits'],
      'family outing': ['snacks', 'juice', 'water', 'plates', 'cups', 'chips', 'namkeen', 'cold drink'],
    },
    'party': {
      'default': ['chips', 'cold drink', 'namkeen', 'snacks', 'sweet', 'ice cream', 'juice', 'plates', 'cups'],
    },
  };

  // Find matching profile
  let searchKeywords = [];
  for (const [occ, profiles] of Object.entries(occasionProfiles)) {
    if (occasion.includes(occ)) {
      for (const [opt, keywords] of Object.entries(profiles)) {
        if (option.includes(opt) || opt === 'default' || opt === 'everything') {
          searchKeywords = keywords;
          break;
        }
      }
      if (searchKeywords.length > 0) break;
    }
  }

  // If no specific profile matched, use the intent keywords
  if (searchKeywords.length === 0) {
    searchKeywords = parsedIntent?.items_needed || ['essential', 'daily'];
  }

  // Build cart from matched products
  const usedCategories = new Set();
  for (const product of matchedProducts) {
    if (totalSpent + product.price > budget) continue;
    if (cart.length >= 12) break;

    // Check if product matches any search keyword
    const productText = `${product.name} ${product.description} ${(product.tags || []).join(' ')}`.toLowerCase();
    const matches = searchKeywords.some(kw => productText.includes(kw.toLowerCase()));

    if (matches) {
      // Limit to 2 items per category for variety
      const catCount = cart.filter(i => i.category === product.category).length;
      if (catCount >= 3) continue;

      const qty = product.price < 50 ? 2 : 1;
      const itemTotal = product.price * qty;

      if (totalSpent + itemTotal <= budget) {
        cart.push({
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          quantity: qty,
          weight: product.weight,
          reason: `Matches ${occasion || 'your shopping'} needs`,
        });
        totalSpent += itemTotal;
      }
    }
  }

  // If cart is too small, fill with top-scored products
  if (cart.length < 5) {
    for (const product of matchedProducts) {
      if (cart.find(c => c.id === product.id)) continue;
      if (totalSpent + product.price > budget) continue;
      if (cart.length >= 10) break;

      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        quantity: 1,
        weight: product.weight,
        reason: 'Relevant to your search',
      });
      totalSpent += product.price;
    }
  }

  const reasoning = `Built a cart with ${cart.length} items totaling ₹${totalSpent.toFixed(0)}${budget < Infinity ? ` (within ₹${budget} budget)` : ''}. ` +
    `Selected items for "${occasion || 'general shopping'}"${option ? ` focused on "${selectedOption}"` : ''}.`;

  return { cart, cartReasoning: reasoning };
}

module.exports = { buildCart };
