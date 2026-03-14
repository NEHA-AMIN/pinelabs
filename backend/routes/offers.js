/**
 * Offers Route — POST /api/offers
 * Discovers payment offers via Pine Labs Offer Engine
 */
const express = require('express');
const router = express.Router();
const { processOffers } = require('../agents/orchestrator');

router.post('/', async (req, res) => {
  try {
    const { amount, conversationId, scenarioKey } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Valid amount is required' });
    }

    // Get conversation to check for scenario
    const intentRoute = require('./intent');
    const conversation = intentRoute.conversations?.get(conversationId);
    const sKey = scenarioKey || conversation?.scenarioKey;

    const result = await processOffers(amount, sKey);

    res.json({
      ...result,
      conversationId,
    });
  } catch (error) {
    console.error('❌ Offers route error:', error);
    res.status(500).json({ error: 'Failed to discover offers', details: error.message });
  }
});

module.exports = router;
