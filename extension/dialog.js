/**
 * Agentic Commerce Copilot — Dialog Logic
 * Handles the multi-step flow: Intent → Follow-ups → Cart → Offers → Payment
 * With visible agent reasoning at each step
 */

const COPILOT_API = 'http://localhost:3001/api';

// ============= STATE MANAGEMENT =============
const CopilotState = {
  step: 'input', // input | loading | followup | cart | offers | payment | success
  intent: '',
  category: 'all',
  budget: '',
  cart: [],
  offers: [],
  selectedOffer: null,
  conversationId: null,
  scenarioKey: null,
  savingsTip: null,
  cartMessage: null,
  agentSteps: [],
};

// ============= DIALOG BUILDER =============
function createCopilotDialog() {
  const dialog = document.createElement('div');
  dialog.id = 'copilot-dialog';
  dialog.innerHTML = `
    <div class="copilot-header">
      <div class="copilot-header-left">
        <div class="copilot-logo">🧠</div>
        <div>
          <div class="copilot-title">Commerce Copilot</div>
          <div class="copilot-subtitle">AI-Powered Smart Checkout</div>
        </div>
      </div>
      <button class="copilot-close-btn" id="copilot-close">✕</button>
    </div>
    <div class="copilot-content" id="copilot-content">
      ${renderInputForm()}
    </div>
    <div class="copilot-footer">
      <div class="copilot-footer-text">
        ⚡ Powered by <a href="#">Pine Labs</a> × AWS Bedrock
      </div>
    </div>
  `;
  return dialog;
}

// ============= RENDER FUNCTIONS =============
function renderInputForm() {
  return `
    <div class="copilot-form" id="copilot-form">
      <div class="copilot-input-group">
        <label class="copilot-label">What do you need?</label>
        <input
          type="text"
          class="copilot-input"
          id="copilot-intent"
          placeholder="e.g., Diwali puja essentials, breakfast for the week..."
          value="${CopilotState.intent}"
          autofocus
        />
      </div>
      <div class="copilot-input-group">
        <label class="copilot-label">Category</label>
        <div class="copilot-category-toggle" id="copilot-categories">
          <button class="copilot-category-btn ${CopilotState.category === 'all' ? 'active' : ''}" data-cat="all">
            🛒 All
          </button>
          <button class="copilot-category-btn ${CopilotState.category === 'food' ? 'active' : ''}" data-cat="food">
            🍕 Food
          </button>
          <button class="copilot-category-btn ${CopilotState.category === 'items' ? 'active' : ''}" data-cat="items">
            📦 Items
          </button>
        </div>
      </div>
      <div class="copilot-input-group">
        <label class="copilot-label">Budget (₹)</label>
        <input
          type="number"
          class="copilot-input"
          id="copilot-budget"
          placeholder="e.g., 1500"
          value="${CopilotState.budget}"
        />
      </div>
      <button class="copilot-submit-btn" id="copilot-submit">
        ✨ Find the Best Cart
      </button>
    </div>
  `;
}

function renderAgentStep(agent) {
  const icons = { intent: '🧠', cart: '🛒', offer: '💰', payment: '💳' };
  const statusDot = agent.status === 'running' ? 'running' : 'done';
  const statusText = agent.status === 'running' ? 'Thinking...' : 'Done';
  const stepClass = agent.status === 'running' ? 'active' : 'completed';

  return `
    <div class="copilot-agent-step ${stepClass}">
      <div class="copilot-agent-header">
        <div class="copilot-agent-icon ${agent.type}">${icons[agent.type]}</div>
        <span class="copilot-agent-name">${agent.name}</span>
        <span class="copilot-agent-status">
          <span class="dot ${statusDot}"></span>
          ${statusText}
        </span>
      </div>
      <div class="copilot-agent-reasoning-text">
        ${agent.reasoning || '<div class="copilot-typing"><span></span><span></span><span></span></div>'}
      </div>
    </div>
  `;
}

function renderReasoningPanel() {
  return `
    <div class="copilot-reasoning" id="copilot-reasoning">
      ${CopilotState.agentSteps.map(renderAgentStep).join('')}
    </div>
  `;
}

function renderFollowUp(question, options) {
  return `
    <div class="copilot-followup" id="copilot-followup">
      <div class="copilot-followup-question">${question}</div>
      <div class="copilot-followup-options">
        ${options.map(opt => `
          <button class="copilot-option-btn" data-option="${opt}">${opt}</button>
        `).join('')}
      </div>
    </div>
  `;
}

function getCategoryEmoji(category) {
  const emojiMap = {
    'Puja & Worship': '🪔', 'Dairy': '🥛', 'Fruits & Vegetables': '🥗',
    'Snacks': '🍿', 'Beverages': '🥤', 'Cleaning': '🧹',
    'Personal Care': '🧴', 'Breakfast': '🥣', 'Staples': '🌾',
    'Bakery': '🍞', 'Travel Essentials': '🧳', 'Instant Food': '🍜',
    'Dry Fruits & Nuts': '🥜', 'Spices': '🌶️', 'Frozen': '🧊',
    'Baby Care': '👶', 'Pet Care': '🐕', 'Electric & Accessories': '🔌',
  };
  return emojiMap[category] || '📦';
}

function renderCart() {
  const items = CopilotState.cart;
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return `
    <div class="copilot-cart" id="copilot-cart">
      <div class="copilot-cart-title">🛒 Your Smart Cart (${itemCount} items)</div>
      ${items.map((item, i) => `
        <div class="copilot-cart-item" data-index="${i}">
          <div class="copilot-cart-item-img">${getCategoryEmoji(item.category)}</div>
          <div class="copilot-cart-item-info">
            <div class="copilot-cart-item-name">${item.name}</div>
            <div class="copilot-cart-item-detail">${item.weight || ''} · ${item.category}</div>
          </div>
          <div class="copilot-cart-item-actions">
            <button class="copilot-qty-btn" data-action="decrease" data-index="${i}">−</button>
            <span class="copilot-qty-value">${item.quantity}</span>
            <button class="copilot-qty-btn" data-action="increase" data-index="${i}">+</button>
            <button class="copilot-remove-btn" data-action="remove" data-index="${i}">🗑</button>
          </div>
          <div class="copilot-cart-item-price">₹${(item.price * item.quantity).toFixed(0)}</div>
        </div>
      `).join('')}
      <div class="copilot-cart-summary">
        <div class="copilot-cart-row">
          <span>Subtotal (${itemCount} items)</span>
          <span>₹${subtotal.toFixed(0)}</span>
        </div>
        <div class="copilot-cart-row">
          <span>Delivery</span>
          <span style="color: var(--copilot-success)">FREE</span>
        </div>
        ${CopilotState.budget ? `<div class="copilot-cart-row">
          <span>Budget remaining</span>
          <span style="color: var(--copilot-success)">₹${(parseFloat(CopilotState.budget) - subtotal).toFixed(0)}</span>
        </div>` : ''}
        <div class="copilot-cart-row total">
          <span>Total</span>
          <span>₹${subtotal.toFixed(0)}</span>
        </div>
      </div>
      ${CopilotState.savingsTip ? `<div class="copilot-savings-tip">💡 ${CopilotState.savingsTip}</div>` : ''}
      <div class="copilot-cart-actions">
        <button class="copilot-cart-edit-btn" id="copilot-regenerate">🔄 Regenerate</button>
        <button class="copilot-cart-confirm-btn" id="copilot-confirm-cart">Find Best Offers →</button>
      </div>
    </div>
  `;
}

function renderOffers() {
  const offers = CopilotState.offers;

  return `
    <div class="copilot-offers" id="copilot-offers">
      <div class="copilot-offers-title">💰 Best Payment Options</div>
      ${offers.map((offer, i) => `
        <div class="copilot-offer-card ${i === 0 ? 'best' : ''} ${CopilotState.selectedOffer === i ? 'selected' : ''}" data-index="${i}">
          ${i === 0 ? '<div class="copilot-offer-badge">Best Deal</div>' : ''}
          <div class="copilot-offer-top">
            <div class="copilot-offer-bank-logo">${offer.bankLogo || offer.bank?.substring(0, 4)}</div>
            <div>
              <div class="copilot-offer-method">${offer.method}</div>
              <div class="copilot-offer-desc">${offer.description}</div>
            </div>
          </div>
          <div class="copilot-offer-bottom">
            <div class="copilot-offer-price">₹${offer.finalAmount.toFixed(0)}</div>
            ${offer.savings > 0 ? `<div class="copilot-offer-savings">Save ₹${offer.savings.toFixed(0)}</div>` : ''}
          </div>
        </div>
      `).join('')}
    </div>
    <div class="copilot-payment-section">
      <button class="copilot-pay-btn" id="copilot-pay" ${CopilotState.selectedOffer === null ? 'disabled' : ''}>
        🔒 Pay Securely with Pine Labs
      </button>
    </div>
  `;
}

function renderSuccess(orderData) {
  return `
    <div class="copilot-success-state">
      <div class="copilot-success-icon">✅</div>
      <div class="copilot-success-title">Order Created!</div>
      <div class="copilot-success-desc">
        Redirecting to Pine Labs secure checkout...<br/>
        Order ID: ${orderData.orderId || 'PL-' + Date.now()}
      </div>
    </div>
    <button class="copilot-reset-btn" id="copilot-reset">Start New Shopping</button>
  `;
}

// ============= CONTENT UPDATER =============
function updateContent(html, append = false) {
  const content = document.getElementById('copilot-content');
  if (!content) return;
  if (append) {
    content.insertAdjacentHTML('beforeend', html);
  } else {
    content.innerHTML = html;
  }
  content.scrollTop = content.scrollHeight;
}

// ============= API CALLS =============
async function submitIntent() {
  const intent = document.getElementById('copilot-intent')?.value?.trim();
  const budget = document.getElementById('copilot-budget')?.value?.trim();

  if (!intent) return;

  CopilotState.intent = intent;
  CopilotState.budget = budget || '';
  CopilotState.step = 'loading';
  CopilotState.agentSteps = [];

  // Show input form + reasoning panel
  updateContent(renderInputForm());

  // Disable inputs
  const form = document.getElementById('copilot-form');
  if (form) {
    form.querySelectorAll('input, button').forEach(el => el.disabled = true);
    form.style.opacity = '0.5';
  }

  // Start agent reasoning animation
  addAgentStep('intent', 'Intent Agent', 'running', null);
  updateContent(renderReasoningPanel(), true);

  try {
    const response = await fetch(`${COPILOT_API}/intent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        intent: CopilotState.intent,
        category: CopilotState.category,
        budget: CopilotState.budget,
        conversationId: CopilotState.conversationId,
      }),
    });

    const data = await response.json();
    CopilotState.conversationId = data.conversationId;
    CopilotState.scenarioKey = data._scenarioKey || null;

    // Update intent agent as done
    updateAgentStep('intent', 'done', data.intentReasoning || `Parsed intent: "${intent}" → Looking for ${data.parsedIntent?.items_needed?.join(', ') || 'items'}`);

    // Check for follow-up questions
    if (data.followUp) {
      CopilotState.step = 'followup';
      updateContent(renderReasoningPanel());
      updateContent(renderFollowUp(data.followUp.question, data.followUp.options), true);
      bindFollowUpEvents();
      return;
    }

    // Go straight to cart building
    await buildCart(data);
  } catch (err) {
    console.error('Copilot API error:', err);
    updateAgentStep('intent', 'done', '❌ Connection error. Make sure the backend is running on localhost:3001');
    updateContent(renderReasoningPanel());
  }
}

async function handleFollowUp(option) {
  CopilotState.step = 'loading';

  // Remove follow-up UI
  const followUp = document.getElementById('copilot-followup');
  if (followUp) followUp.remove();

  try {
    const response = await fetch(`${COPILOT_API}/refine`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        conversationId: CopilotState.conversationId,
        selectedOption: option,
        intent: CopilotState.intent,
        category: CopilotState.category,
        budget: CopilotState.budget,
        scenarioKey: CopilotState.scenarioKey,
      }),
    });

    const data = await response.json();

    // If more follow-ups needed
    if (data.followUp) {
      updateContent(renderReasoningPanel());
      updateContent(renderFollowUp(data.followUp.question, data.followUp.options), true);
      bindFollowUpEvents();
      return;
    }

    // Build the cart
    await buildCart(data);
  } catch (err) {
    console.error('Copilot refine error:', err);
  }
}

async function buildCart(data) {
  // Cart agent
  addAgentStep('cart', 'Cart Agent', 'running', null);
  updateContent(renderReasoningPanel());

  // Simulate a small delay for visual effect
  await delay(800);

  if (data.cart) {
    CopilotState.cart = data.cart;
    CopilotState.step = 'cart';
    CopilotState.savingsTip = data.savingsTip || null;
    CopilotState.cartMessage = data.cartMessage || null;
    CopilotState.scenarioKey = data._scenarioKey || CopilotState.scenarioKey;
    updateAgentStep('cart', 'done', data.cartReasoning || `Built cart with ${data.cart.length} items within ₹${CopilotState.budget || 'no limit'} budget`);
    updateContent(renderReasoningPanel());
    if (data.cartMessage) {
      updateContent(`<div class="copilot-cart-message">${data.cartMessage}</div>`, true);
    }
    updateContent(renderCart(), true);
    bindCartEvents();
  }
}

async function findOffers() {
  const subtotal = CopilotState.cart.reduce((s, i) => s + i.price * i.quantity, 0);

  // Add offer agent step
  addAgentStep('offer', 'Offer Discovery Agent', 'running', null);
  updateContent(renderReasoningPanel());
  updateContent(renderCart(), true);

  try {
    const response = await fetch(`${COPILOT_API}/offers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount: subtotal,
        conversationId: CopilotState.conversationId,
      }),
    });

    const data = await response.json();
    CopilotState.offers = data.offers || [];
    CopilotState.selectedOffer = 0; // Auto-select best
    CopilotState.step = 'offers';

    updateAgentStep('offer', 'done', data.offerReasoning || `Found ${CopilotState.offers.length} payment options. Best: ${CopilotState.offers[0]?.method} — Save ₹${CopilotState.offers[0]?.savings?.toFixed(0) || '0'}`);

    updateContent(renderReasoningPanel());
    updateContent(renderCart(), true);
    updateContent(renderOffers(), true);
    bindOfferEvents();
  } catch (err) {
    console.error('Copilot offers error:', err);
    updateAgentStep('offer', 'done', '❌ Could not fetch offers. Check backend connection.');
    updateContent(renderReasoningPanel());
    updateContent(renderCart(), true);
  }
}

async function createOrder() {
  if (CopilotState.selectedOffer === null) return;

  const offer = CopilotState.offers[CopilotState.selectedOffer];

  addAgentStep('payment', 'Payment Agent', 'running', null);
  updateContent(renderReasoningPanel());
  updateContent(renderCart(), true);
  updateContent(renderOffers(), true);

  try {
    const response = await fetch(`${COPILOT_API}/order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cart: CopilotState.cart,
        selectedOffer: offer,
        conversationId: CopilotState.conversationId,
      }),
    });

    const data = await response.json();

    updateAgentStep('payment', 'done', data.paymentReasoning || `Order created via Pine Labs Agent Toolkit. Redirect URL ready.`);
    CopilotState.step = 'success';

    updateContent(renderReasoningPanel());
    updateContent(renderSuccess(data), true);
    bindResetEvents();

    // Open Pine Labs checkout in a new tab if we have a URL
    if (data.redirectUrl) {
      setTimeout(() => {
        window.open(data.redirectUrl, '_blank');
      }, 1500);
    }
  } catch (err) {
    console.error('Copilot order error:', err);
    updateAgentStep('payment', 'done', '❌ Order creation failed. Check backend connection.');
    updateContent(renderReasoningPanel());
  }
}

// ============= STATE HELPERS =============
function addAgentStep(type, name, status, reasoning) {
  CopilotState.agentSteps.push({ type, name, status, reasoning });
}

function updateAgentStep(type, status, reasoning) {
  const step = CopilotState.agentSteps.find(s => s.type === type);
  if (step) {
    step.status = status;
    step.reasoning = reasoning;
  }
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ============= EVENT BINDING =============
function bindInputEvents() {
  // Category toggle
  document.getElementById('copilot-categories')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.copilot-category-btn');
    if (!btn) return;
    CopilotState.category = btn.dataset.cat;
    document.querySelectorAll('.copilot-category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });

  // Submit
  document.getElementById('copilot-submit')?.addEventListener('click', submitIntent);

  // Enter key on intent input
  document.getElementById('copilot-intent')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') submitIntent();
  });
}

function bindFollowUpEvents() {
  document.querySelectorAll('.copilot-option-btn').forEach(btn => {
    btn.addEventListener('click', () => handleFollowUp(btn.dataset.option));
  });
}

function bindCartEvents() {
  // Quantity controls
  document.querySelectorAll('.copilot-qty-btn, .copilot-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.dataset.index);
      const action = btn.dataset.action;

      if (action === 'increase') {
        CopilotState.cart[index].quantity++;
      } else if (action === 'decrease') {
        if (CopilotState.cart[index].quantity > 1) {
          CopilotState.cart[index].quantity--;
        }
      } else if (action === 'remove') {
        CopilotState.cart.splice(index, 1);
      }

      // Re-render cart
      const cartEl = document.getElementById('copilot-cart');
      if (cartEl) {
        cartEl.outerHTML = renderCart();
        bindCartEvents();
      }
    });
  });

  // Regenerate
  document.getElementById('copilot-regenerate')?.addEventListener('click', () => {
    CopilotState.agentSteps = [];
    CopilotState.cart = [];
    CopilotState.step = 'input';
    updateContent(renderInputForm());
    bindInputEvents();
  });

  // Confirm cart → find offers
  document.getElementById('copilot-confirm-cart')?.addEventListener('click', findOffers);
}

function bindOfferEvents() {
  document.querySelectorAll('.copilot-offer-card').forEach(card => {
    card.addEventListener('click', () => {
      CopilotState.selectedOffer = parseInt(card.dataset.index);
      // Re-render offers
      document.querySelectorAll('.copilot-offer-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const payBtn = document.getElementById('copilot-pay');
      if (payBtn) payBtn.disabled = false;
    });
  });

  document.getElementById('copilot-pay')?.addEventListener('click', createOrder);
}

function bindResetEvents() {
  document.getElementById('copilot-reset')?.addEventListener('click', () => {
    CopilotState.step = 'input';
    CopilotState.intent = '';
    CopilotState.category = 'all';
    CopilotState.budget = '';
    CopilotState.cart = [];
    CopilotState.offers = [];
    CopilotState.selectedOffer = null;
    CopilotState.conversationId = null;
    CopilotState.scenarioKey = null;
    CopilotState.savingsTip = null;
    CopilotState.cartMessage = null;
    CopilotState.agentSteps = [];
    updateContent(renderInputForm());
    bindInputEvents();
  });
}
