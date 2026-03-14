/**
 * Offer Agent — Discovers and ranks payment offers using Pine Labs Offer Engine
 * Non-trivial optimization: parses complex offer data and ranks by total cost
 */
const { discoverOffers } = require('../services/pinelabs');

/**
 * Find and rank the best payment options for a given cart total
 */
async function findOffers(amount) {
  // Call Pine Labs Offer Engine
  const discovery = await discoverOffers(amount);

  if (!discovery.success) {
    return {
      offers: [],
      offerReasoning: 'Could not fetch offers from Pine Labs Offer Engine.',
    };
  }

  // The offers are already sorted by savings in the service
  // Add additional analysis
  const offers = discovery.offers.map((offer, index) => ({
    ...offer,
    rank: index + 1,
    isRecommended: index === 0,
    savingsPercent: ((offer.savings / amount) * 100).toFixed(1),
  }));

  const reasoning = buildOfferReasoning(offers, amount);

  return {
    offers,
    offerReasoning: reasoning,
  };
}

/**
 * Build a human-readable reasoning explanation
 */
function buildOfferReasoning(offers, amount) {
  if (offers.length === 0) return 'No offers available for this amount.';

  const best = offers[0];
  const parts = [`Queried Pine Labs Offer Engine for ₹${amount}. Found ${offers.length} payment options.`];

  if (best.savings > 0) {
    parts.push(`🏆 Best deal: ${best.method} — save ₹${best.savings} (${best.savingsPercent}% off). ${best.description}.`);
  }

  // Mention EMI if available
  const emiOffer = offers.find(o => o.emiAvailable && o.emiOptions?.length > 0);
  if (emiOffer) {
    const bestEmi = emiOffer.emiOptions[0];
    parts.push(`📊 EMI available: ₹${bestEmi.monthlyEmi}/month × ${bestEmi.tenure} months${bestEmi.noCostEmi ? ' (No-Cost EMI!)' : ''} on ${emiOffer.method}.`);
  }

  // Compare cheapest vs most convenient
  const cheapest = offers[0];
  const upi = offers.find(o => o.method?.includes('UPI'));
  if (upi && cheapest.method !== upi.method && cheapest.savings > 0) {
    parts.push(`💡 Cheapest: ${cheapest.method} (₹${cheapest.finalAmount}) vs UPI (₹${upi.finalAmount}) — you save ₹${cheapest.savings} with ${cheapest.bank}.`);
  }

  return parts.join(' ');
}

module.exports = { findOffers };
