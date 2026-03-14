/**
 * Orchestrator — Coordinates the 4-agent pipeline
 * Intent Agent → Cart Agent → Offer Agent → Payment Agent
 *
 * Uses curated demo scenarios for known intents (Diwali, breakfast, trip)
 * and falls back to LLM + catalog search for novel intents.
 */
const { parseIntent } = require('./intentAgent');
const { buildCart } = require('./cartAgent');
const { findOffers } = require('./offerAgent');
const { executePayment } = require('./paymentAgent');
const { detectScenario, getScenarioFollowUp, getScenarioCart, getScenarioOffers } = require('../data/demo-scenarios');

/**
 * Run the full intent → cart pipeline
 */
async function processIntent({ intent, category, budget }) {
  console.log(`\n🧠 [Orchestrator] Processing intent: "${intent}"`);

  // Check if this is a known demo scenario
  const scenarioKey = detectScenario(intent);

  if (scenarioKey) {
    console.log(`  ★ [Demo Scenario] Matched: "${scenarioKey}" — using curated golden path`);
    const result = getScenarioFollowUp(scenarioKey);
    return {
      step: 'followUp',
      parsedIntent: result.parsedIntent,
      followUp: result.followUp,
      intentReasoning: result.reasoning,
      _scenarioKey: scenarioKey,
    };
  }

  // Fallback: use LLM for novel intents
  console.log('  → [Intent Agent] Parsing with LLM...');
  const intentResult = await parseIntent({ intent, category, budget });
  console.log(`  ✓ [Intent Agent] Occasion: ${intentResult.parsedIntent?.occasion}, Follow-up: ${intentResult.needsFollowUp}`);

  if (intentResult.needsFollowUp && intentResult.followUp) {
    return {
      step: 'followUp',
      parsedIntent: intentResult.parsedIntent,
      followUp: intentResult.followUp,
      intentReasoning: intentResult.intentReasoning,
    };
  }

  // No follow-up needed — go straight to cart
  console.log('  → [Cart Agent] Building cart...');
  const cartResult = await buildCart({
    parsedIntent: intentResult.parsedIntent,
    category,
    budget,
  });
  console.log(`  ✓ [Cart Agent] ${cartResult.cart?.length} items in cart`);

  return {
    step: 'cart',
    parsedIntent: intentResult.parsedIntent,
    cart: cartResult.cart,
    intentReasoning: intentResult.intentReasoning,
    cartReasoning: cartResult.cartReasoning,
    savingsTip: cartResult.savingsTip,
  };
}

/**
 * Refine the cart based on follow-up answer
 */
async function processRefine({ intent, category, budget, selectedOption, parsedIntent, scenarioKey }) {
  console.log(`\n🔄 [Orchestrator] Refining with option: "${selectedOption}"`);

  // Check for demo scenario
  const sKey = scenarioKey || detectScenario(intent || '');

  if (sKey) {
    console.log(`  ★ [Demo Scenario] Using curated cart for "${sKey}" → "${selectedOption}"`);
    const cartResult = getScenarioCart(sKey, selectedOption);
    if (cartResult) {
      return {
        step: 'cart',
        cart: cartResult.cart,
        cartReasoning: cartResult.cartReasoning,
        cartMessage: cartResult.cartMessage,
        savingsTip: cartResult.savingsTip,
        _scenarioKey: sKey,
        _cartKey: cartResult._cartKey,
      };
    }
  }

  // Fallback: LLM-based refinement
  const refinedIntent = parsedIntent || { occasion: intent, items_needed: [selectedOption], constraints: [] };
  const cartResult = await buildCart({
    parsedIntent: refinedIntent,
    category,
    budget,
    selectedOption,
  });

  return {
    step: 'cart',
    cart: cartResult.cart,
    cartReasoning: cartResult.cartReasoning,
    savingsTip: cartResult.savingsTip,
  };
}

/**
 * Discover offers for the finalized cart
 */
async function processOffers(amount, scenarioKey) {
  console.log(`\n💰 [Orchestrator] Finding offers for ₹${amount}`);

  // Check for demo scenario offers
  if (scenarioKey) {
    const scenarioOffers = getScenarioOffers(scenarioKey, amount);
    if (scenarioOffers) {
      console.log(`  ★ [Demo Scenario] Using curated offers for "${scenarioKey}"`);
      const offers = scenarioOffers.offers.map((o, i) => ({
        ...o,
        rank: i + 1,
        isRecommended: i === 0,
        savingsPercent: ((o.savings / amount) * 100).toFixed(1),
      }));

      const best = offers[0];
      const reasoning = `Queried Pine Labs Offer Engine for ₹${amount}. Found ${offers.length} payment options. ` +
        `🏆 Best deal: ${best.method} — save ₹${best.savings} (${best.savingsPercent}% off). ${best.description}. ` +
        (scenarioOffers.emiNote ? `📊 ${scenarioOffers.emiNote}.` : '');

      return { offers, offerReasoning: reasoning };
    }
  }

  // Fallback: standard offer discovery
  return await findOffers(amount);
}

/**
 * Execute the payment
 */
async function processPayment({ cart, selectedOffer }) {
  console.log(`\n💳 [Orchestrator] Creating order with ${selectedOffer?.method}`);
  return await executePayment({ cart, selectedOffer });
}

module.exports = { processIntent, processRefine, processOffers, processPayment };
