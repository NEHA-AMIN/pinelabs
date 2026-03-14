/**
 * Intent Route — POST /api/intent
 * Parses user intent and builds initial cart
 */
const express = require('express');
const router = express.Router();
const { processIntent } = require('../agents/orchestrator');
const { v4: uuidv4 } = require('uuid');

// In-memory conversation store (for hackathon demo)
const conversations = new Map();

router.post('/', async (req, res) => {
  try {
    const { intent, category, budget, conversationId } = req.body;

    if (!intent) {
      return res.status(400).json({ error: 'Intent is required' });
    }

    const convId = conversationId || uuidv4();
    const result = await processIntent({ intent, category, budget });

    // Store conversation state including scenarioKey
    conversations.set(convId, {
      intent,
      category,
      budget,
      parsedIntent: result.parsedIntent,
      step: result.step,
      scenarioKey: result._scenarioKey || null,
    });

    res.json({
      ...result,
      conversationId: convId,
    });
  } catch (error) {
    console.error('❌ Intent route error:', error);
    res.status(500).json({ error: 'Failed to process intent', details: error.message });
  }
});

router.conversations = conversations;
module.exports = router;
