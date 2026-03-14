/**
 * Pine Labs Service — Offer Engine + Agent Toolkit
 * Set USE_MOCK_PINELABS=true in .env for mock mode
 */

const USE_MOCK = process.env.USE_MOCK_PINELABS === 'true';

// ============= OFFER DISCOVERY =============
/**
 * Call Pine Labs Offer Engine to discover available offers for an amount
 * POST /api/affordability/v1/offer/discovery
 */
async function discoverOffers(amount, cardBIN = null) {
  if (USE_MOCK) return mockOfferDiscovery(amount);

  try {
    const token = await getAccessToken();
    const response = await fetch(`${process.env.PINELABS_BASE_URL}/api/affordability/v1/offer/discovery`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        merchant_id: process.env.PINELABS_MERCHANT_ID,
        amount: Math.round(amount * 100), // Amount in paise
        currency: 'INR',
        card_bin: cardBIN,
      }),
    });
    return await response.json();
  } catch (error) {
    console.error('❌ Pine Labs Offer Discovery error:', error.message);
    return mockOfferDiscovery(amount);
  }
}

// ============= ORDER CREATION =============
/**
 * Create an order using Pine Labs Agent Toolkit
 */
async function createOrder(orderData) {
  if (USE_MOCK) return mockCreateOrder(orderData);

  try {
    const token = await getAccessToken();
    const response = await fetch(`${process.env.PINELABS_BASE_URL}/api/v2/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        merchant_id: process.env.PINELABS_MERCHANT_ID,
        amount: Math.round(orderData.amount * 100),
        currency: 'INR',
        description: orderData.description || 'Agentic Commerce Copilot Order',
        callback_url: orderData.callbackUrl || 'http://localhost:3001/webhook/pinelabs',
        line_items: orderData.items?.map(item => ({
          name: item.name,
          quantity: item.quantity,
          unit_price: Math.round(item.price * 100),
          total: Math.round(item.price * item.quantity * 100),
        })),
      }),
    });
    return await response.json();
  } catch (error) {
    console.error('❌ Pine Labs Create Order error:', error.message);
    return mockCreateOrder(orderData);
  }
}

// ============= GET ORDER STATUS =============
async function getOrder(orderId) {
  if (USE_MOCK) return { orderId, status: 'CREATED', message: 'Mock order status' };

  try {
    const token = await getAccessToken();
    const response = await fetch(`${process.env.PINELABS_BASE_URL}/api/v2/orders/${orderId}`, {
      headers: { 'Authorization': `Bearer ${token}` },
    });
    return await response.json();
  } catch (error) {
    console.error('❌ Pine Labs Get Order error:', error.message);
    return { orderId, status: 'ERROR', error: error.message };
  }
}

// ============= AUTH =============
async function getAccessToken() {
  const response = await fetch(`${process.env.PINELABS_BASE_URL}/oauth/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.PINELABS_CLIENT_ID,
      client_secret: process.env.PINELABS_CLIENT_SECRET,
      grant_type: 'client_credentials',
    }),
  });
  const data = await response.json();
  return data.access_token;
}

// ============= MOCK RESPONSES =============
function mockOfferDiscovery(amount) {
  const offers = [];

  // HDFC Bank Offer
  if (amount >= 500) {
    offers.push({
      bank: 'HDFC Bank',
      bankLogo: 'HDFC',
      method: 'HDFC Credit Card',
      type: 'instant_discount',
      description: `10% instant discount (up to ₹${Math.min(Math.round(amount * 0.1), 200)})`,
      discountPercent: 10,
      maxDiscount: 200,
      discount: Math.min(Math.round(amount * 0.1), 200),
      finalAmount: amount - Math.min(Math.round(amount * 0.1), 200),
      savings: Math.min(Math.round(amount * 0.1), 200),
      emiAvailable: true,
      emiOptions: [
        { tenure: 3, monthlyEmi: Math.round((amount - Math.min(amount * 0.1, 200)) / 3), interestRate: 0, processingFee: 99, noCostEmi: true },
        { tenure: 6, monthlyEmi: Math.round((amount - Math.min(amount * 0.1, 200)) / 6), interestRate: 0, processingFee: 149, noCostEmi: true },
      ],
    });
  }

  // ICICI Bank Offer
  offers.push({
    bank: 'ICICI Bank',
    bankLogo: 'ICICI',
    method: 'ICICI Credit Card',
    type: 'cashback',
    description: `5% cashback (up to ₹${Math.min(Math.round(amount * 0.05), 150)})`,
    discountPercent: 5,
    maxDiscount: 150,
    discount: Math.min(Math.round(amount * 0.05), 150),
    finalAmount: amount - Math.min(Math.round(amount * 0.05), 150),
    savings: Math.min(Math.round(amount * 0.05), 150),
    emiAvailable: amount >= 1000,
    emiOptions: amount >= 1000 ? [
      { tenure: 3, monthlyEmi: Math.round(amount / 3), interestRate: 0, processingFee: 0, noCostEmi: true },
      { tenure: 6, monthlyEmi: Math.round(amount / 6), interestRate: 12, processingFee: 199, noCostEmi: false },
    ] : [],
  });

  // SBI Card Offer
  if (amount >= 300) {
    offers.push({
      bank: 'SBI',
      bankLogo: 'SBI',
      method: 'SBI Credit Card',
      type: 'reward_points',
      description: `5x reward points on this transaction`,
      discount: 0,
      finalAmount: amount,
      savings: 0,
      rewardPoints: Math.round(amount / 100) * 5,
      emiAvailable: false,
    });
  }

  // UPI Option (always available)
  offers.push({
    bank: 'UPI',
    bankLogo: 'UPI',
    method: 'UPI Payment',
    type: 'instant',
    description: 'Direct bank payment — fastest checkout',
    discount: 0,
    finalAmount: amount,
    savings: 0,
    emiAvailable: false,
  });

  // Sort by savings (highest first)
  offers.sort((a, b) => b.savings - a.savings);

  return {
    success: true,
    amount,
    offersCount: offers.length,
    offers,
    reasoning: `Found ${offers.length} payment options. Best deal: ${offers[0]?.method} saves ₹${offers[0]?.savings}. Analyzed bank discounts, cashback, EMI options, and reward points.`,
  };
}

function mockCreateOrder(orderData) {
  const orderId = 'PL-' + Date.now();
  return {
    success: true,
    orderId,
    status: 'CREATED',
    amount: orderData.amount,
    redirectUrl: `https://checkout-sandbox.pluralonline.com/pay/${orderId}`,
    message: 'Order created successfully via Pine Labs Agent Toolkit',
    reasoning: `Created order ${orderId} for ₹${orderData.amount} with ${orderData.items?.length || 0} items. Pine Labs hosted checkout URL generated.`,
  };
}

module.exports = { discoverOffers, createOrder, getOrder };
