/**
 * Intent Agent — Parses natural language into structured commerce intent
 * Handles ambiguity, infers budget, detects recurring patterns
 */
const { callLLM } = require('../services/llm');
const { getCatalogForLLM } = require('../services/catalog');

async function parseIntent({ intent, category, budget }) {
  const catalogSummary = getCatalogForLLM(category);

  const systemPrompt = `INTENT_PARSING
You are an AI shopping assistant for Blinkit (a quick commerce platform in India).
Your job is to parse the user's shopping intent and determine:
1. What occasion/purpose they're shopping for
2. What specific items they need
3. Any constraints (budget, dietary, preferences)
4. Whether you need to ask follow-up questions for clarity

Available product categories: ${JSON.stringify([...new Set(catalogSummary.map(p => p.category))])}

Respond in JSON format:
{
  "parsedIntent": {
    "occasion": "string",
    "items_needed": ["string"],
    "constraints": ["string"]
  },
  "needsFollowUp": boolean,
  "followUp": {
    "question": "string",
    "options": ["string"]
  } | null,
  "reasoning": "string explaining your analysis"
}`;

  const userMessage = `User intent: "${intent}"
Category filter: ${category}
Budget: ${budget ? '₹' + budget : 'No budget specified'}

Available products (${catalogSummary.length} items):
${JSON.stringify(catalogSummary.slice(0, 50), null, 0)}`;

  const result = await callLLM(systemPrompt, userMessage);

  return {
    ...result,
    intentReasoning: result.reasoning || `Analyzed intent: "${intent}" → ${result.parsedIntent?.occasion || 'General Shopping'}`,
  };
}

module.exports = { parseIntent };
