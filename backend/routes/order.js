/**
 * Order Route — POST /api/order
 * Creates an order via Pine Labs Agent Toolkit
 */
const express = require('express');
const router = express.Router();
const { processPayment } = require('../agents/orchestrator');

router.post('/', async (req, res) => {
  try {
    const { cart, selectedOffer, conversationId } = req.body;

    if (!cart || cart.length === 0) {
      return res.status(400).json({ error: 'Cart is required' });
    }

    const result = await processPayment({ cart, selectedOffer });

    res.json({
      ...result,
      conversationId,
    });
  } catch (error) {
    console.error('❌ Order route error:', error);
    res.status(500).json({ error: 'Failed to create order', details: error.message });
  }
});

module.exports = router;
