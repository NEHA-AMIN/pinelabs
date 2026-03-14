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

/**
 * Pine Labs hosted checkout callback endpoint.
 *
 * Why this exists:
 * - Pine Labs needs a stable URL to call after checkout events.
 * - Keeping this under `/api/order/callback` makes the flow discoverable
 *   and colocated with order creation.
 *
 * Note: in production this route should validate signatures using
 * `PINE_LABS_WEBHOOK_SECRET` before trusting payload contents.
 */
router.post('/callback', (req, res) => {
  console.log('🔔 Pine Labs callback received (POST):', req.body);
  res.status(200).json({ success: true, message: 'Callback received' });
});

// Some gateways redirect users with query params (GET), so we accept this too.
router.get('/callback', (req, res) => {
  console.log('🔔 Pine Labs callback received (GET):', req.query);
  res.status(200).send('Payment callback received. You can close this window.');
});

module.exports = router;
