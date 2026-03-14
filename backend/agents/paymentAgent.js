/**
 * Payment Agent — Creates orders and manages payment execution via Pine Labs Agent Toolkit
 */
const { createOrder, getOrder } = require('../services/pinelabs');

/**
 * Execute order creation with the selected offer
 */
async function executePayment({ cart, selectedOffer }) {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const finalAmount = selectedOffer?.finalAmount || subtotal;

  const orderData = {
    amount: finalAmount,
    description: `Agentic Commerce Copilot — ${cart.length} items from Blinkit`,
    items: cart,
    paymentMethod: selectedOffer?.method,
    offer: selectedOffer,
  };

  const result = await createOrder(orderData);

  const reasoning = buildPaymentReasoning(result, selectedOffer, subtotal, finalAmount);

  return {
    ...result,
    paymentReasoning: reasoning,
  };
}

function buildPaymentReasoning(result, selectedOffer, subtotal, finalAmount) {
  const parts = [];

  parts.push(`Used Pine Labs Agent Toolkit to create order.`);

  if (selectedOffer) {
    parts.push(`Payment method: ${selectedOffer.method}.`);
    if (selectedOffer.savings > 0) {
      parts.push(`Applied ${selectedOffer.type || 'offer'}: ₹${subtotal} → ₹${finalAmount} (saved ₹${selectedOffer.savings}).`);
    }
  }

  if (result.success) {
    parts.push(`✅ Order ${result.orderId} created. Redirect URL ready for Pine Labs hosted checkout.`);
  } else {
    parts.push(`❌ Order creation failed: ${result.error || 'Unknown error'}`);
  }

  return parts.join(' ');
}

module.exports = { executePayment };
