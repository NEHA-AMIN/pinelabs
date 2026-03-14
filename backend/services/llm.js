/**
 * LLM Service — Groq (fast inference) with mock fallback
 * Set USE_MOCK_LLM=true in .env for mock mode
 */

const USE_MOCK = process.env.USE_MOCK_LLM === 'true';
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

/**
 * Call the LLM with a system prompt and user message
 * Returns the parsed JSON response
 */
async function callLLM(systemPrompt, userMessage) {
  if (USE_MOCK || !GROQ_API_KEY) {
    console.log('⚠️ Using mock LLM (set USE_MOCK_LLM=false and GROQ_API_KEY to use Groq)');
    return mockLLMResponse(systemPrompt, userMessage);
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        temperature: 0.7,
        max_tokens: 2048,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Groq API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;

    if (!text) throw new Error('Empty response from Groq');

    console.log(`✅ [Groq] Response received (${data.usage?.total_tokens || '?'} tokens)`);

    // Parse JSON from response
    try {
      return JSON.parse(text);
    } catch {
      // Try to extract JSON from markdown code blocks
      const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) || text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[1] || jsonMatch[0]);
      }
      return { rawText: text };
    }
  } catch (error) {
    console.error('❌ Groq LLM error:', error.message);
    console.log('⚠️ Falling back to mock LLM response');
    return mockLLMResponse(systemPrompt, userMessage);
  }
}

/**
 * Intelligent mock LLM that returns realistic structured responses
 */
function mockLLMResponse(systemPrompt, userMessage) {
  const msg = userMessage.toLowerCase();

  if (systemPrompt.includes('INTENT_PARSING')) {
    return mockIntentParsing(msg);
  }
  if (systemPrompt.includes('CART_BUILDING')) {
    return mockCartBuilding(msg);
  }
  if (systemPrompt.includes('FOLLOW_UP')) {
    return mockFollowUp(msg);
  }
  return { rawText: 'Mock response' };
}

function mockIntentParsing(msg) {
  if (msg.includes('diwali') || msg.includes('puja') || msg.includes('festival')) {
    return {
      parsedIntent: {
        occasion: 'Diwali / Puja',
        items_needed: ['puja supplies', 'diyas', 'incense', 'sweets', 'dry fruits', 'decorations'],
        constraints: ['festive items', 'traditional'],
      },
      needsFollowUp: true,
      followUp: {
        question: 'What kind of Diwali essentials are you looking for?',
        options: ['Puja Kit & Supplies', 'Sweets & Dry Fruits', 'Decorations & Lights', 'Everything'],
      },
      reasoning: 'Detected Diwali/Puja occasion. Need to narrow down between puja supplies, gifting items, decorations, or sweets.',
    };
  }
  if (msg.includes('breakfast') || msg.includes('morning')) {
    return {
      parsedIntent: {
        occasion: 'Weekly Breakfast',
        items_needed: ['milk', 'eggs', 'bread', 'cereal', 'butter', 'jam', 'fruits'],
        constraints: ['healthy', 'weekly supply'],
      },
      needsFollowUp: true,
      followUp: {
        question: 'What kind of breakfast do you prefer?',
        options: ['Traditional Indian (Poha, Upma)', 'Continental (Cereal, Toast)', 'Healthy (Oats, Muesli, Fruits)', 'Mix of everything'],
      },
      reasoning: 'Detected weekly breakfast shopping intent. Need to understand preference between Indian, continental, and healthy options.',
    };
  }
  if (msg.includes('trip') || msg.includes('travel') || msg.includes('trek') || msg.includes('weekend') || msg.includes('outing') || msg.includes('picnic')) {
    return {
      parsedIntent: {
        occasion: 'Trip / Travel',
        items_needed: ['snacks', 'water', 'toiletries', 'first aid', 'convenience food'],
        constraints: ['portable', 'travel-friendly'],
      },
      needsFollowUp: true,
      followUp: {
        question: 'What type of trip is this?',
        options: ['Weekend Getaway', 'Road Trip / Long Drive', 'Trekking / Outdoor', 'Family Outing / Picnic'],
      },
      reasoning: 'Detected travel/trip intent. Trip type affects which items to prioritize.',
    };
  }
  if (msg.includes('party') || msg.includes('celebration') || msg.includes('birthday') || msg.includes('gathering')) {
    return {
      parsedIntent: {
        occasion: 'Party / Celebration',
        items_needed: ['snacks', 'drinks', 'sweets', 'disposables', 'ice cream'],
        constraints: ['party-size', 'convenience'],
      },
      needsFollowUp: false,
      reasoning: 'Detected party/celebration intent. Building a party supplies cart.',
    };
  }
  return {
    parsedIntent: {
      occasion: 'General Shopping',
      items_needed: ['groceries', 'essentials', 'daily needs'],
      constraints: [],
    },
    needsFollowUp: false,
    reasoning: `Parsed general shopping intent from user message. Building a balanced cart.`,
  };
}

function mockCartBuilding(msg) {
  return { useSearch: true };
}

function mockFollowUp(msg) {
  return { refined: true, additionalContext: msg };
}

module.exports = { callLLM };
