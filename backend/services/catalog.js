/**
 * Catalog Service — Search and filter the pre-scraped Blinkit product catalog
 */
const catalog = require('../data/blinkit-catalog.json');

/**
 * Search products by keywords, category, and price range
 */
function searchProducts({ keywords = [], category = 'all', maxPrice = Infinity, limit = 30 }) {
  let results = catalog.products;

  // Filter by category
  if (category && category !== 'all') {
    const categoryMap = {
      'food': ['Dairy & Breakfast', 'Fruits & Vegetables', 'Snacks & Munchies', 'Beverages', 'Instant Food', 'Bakery', 'Frozen & Ice Cream', 'Dry Fruits & Nuts'],
      'items': ['Cleaning & Household', 'Personal Care', 'Baby Care', 'Travel Essentials', 'Puja & Worship'],
    };
    const allowedCategories = categoryMap[category.toLowerCase()] || [];
    if (allowedCategories.length > 0) {
      results = results.filter(p => allowedCategories.includes(p.category));
    }
  }

  // Filter by max price
  if (maxPrice < Infinity) {
    results = results.filter(p => p.price <= maxPrice);
  }

  // Score by keyword relevance
  if (keywords.length > 0) {
    const lowerKeywords = keywords.map(k => k.toLowerCase());

    results = results.map(product => {
      let score = 0;
      const searchText = `${product.name} ${product.description} ${product.category} ${(product.tags || []).join(' ')}`.toLowerCase();

      for (const keyword of lowerKeywords) {
        if (searchText.includes(keyword)) {
          score += 10;
          // Bonus for name match
          if (product.name.toLowerCase().includes(keyword)) score += 5;
          // Bonus for tag match
          if ((product.tags || []).some(t => t.toLowerCase().includes(keyword))) score += 3;
        }
      }
      return { ...product, _score: score };
    })
    .filter(p => p._score > 0)
    .sort((a, b) => b._score - a._score);
  }

  return results.slice(0, limit);
}

/**
 * Get all categories
 */
function getCategories() {
  return catalog.categories;
}

/**
 * Get products by specific category
 */
function getProductsByCategory(categoryName) {
  return catalog.products.filter(p => p.category === categoryName);
}

/**
 * Get the full catalog for LLM context (trimmed)
 */
function getCatalogForLLM(category = 'all') {
  let products = catalog.products;

  if (category && category !== 'all') {
    const categoryMap = {
      'food': ['Dairy & Breakfast', 'Fruits & Vegetables', 'Snacks & Munchies', 'Beverages', 'Instant Food', 'Bakery', 'Frozen & Ice Cream', 'Dry Fruits & Nuts'],
      'items': ['Cleaning & Household', 'Personal Care', 'Baby Care', 'Travel Essentials', 'Puja & Worship'],
    };
    const allowedCategories = categoryMap[category.toLowerCase()] || [];
    if (allowedCategories.length > 0) {
      products = products.filter(p => allowedCategories.includes(p.category));
    }
  }

  // Return a compressed version for LLM context
  return products.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    price: p.price,
    weight: p.weight,
    tags: p.tags,
  }));
}

module.exports = { searchProducts, getCategories, getProductsByCategory, getCatalogForLLM };
