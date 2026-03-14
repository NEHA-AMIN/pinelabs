/**
 * Refine Route — POST /api/refine
 * Handles follow-up answers and refines the cart
 */
const express = require('express');
const router = express.Router();
const { processRefine } = require('../agents/orchestrator');

router.post('/', async (req, res) => {
  try {
    const { conversationId, selectedOption, intent, category, budget, scenarioKey } = req.body;

    if (!selectedOption) {
      return res.status(400).json({ error: 'selectedOption is required' });
    }

    // Get conversation state from intent route
    const intentRoute = require('./intent');
    const conversation = intentRoute.conversations?.get(conversationId);

    const result = await processRefine({
      intent,
      category,
      budget,
      selectedOption,
      parsedIntent: conversation?.parsedIntent,
      scenarioKey: scenarioKey || conversation?.scenarioKey,
    });

    // Update conversation
    if (conversation) {
      conversation.step = 'cart';
      conversation.selectedOption = selectedOption;
    }

    res.json({
      ...result,
      conversationId,
    });
  } catch (error) {
    console.error('❌ Refine route error:', error);
    res.status(500).json({ error: 'Failed to refine cart', details: error.message });
  }
});

module.exports = router;
