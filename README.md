# Agentic Commerce Copilot 🧠

**An AI-powered Chrome Extension that overlays on Blinkit to build smart carts, discover optimal offers, and complete payments — all autonomously using Pine Labs tools.**

Built for the Pine Labs Playground AI Hackathon.

## Architecture

```
User on Blinkit → 🔘 Floating Button → Dialog (Intent/Category/Budget)
        ↓
   🧠 Intent Agent (AWS Bedrock Claude) — parses natural language intent
        ↓
   🛒 Cart Agent — builds optimized cart from 155-product catalog
        ↓
   💰 Offer Agent (Pine Labs Offer Engine) — discovers best payment options
        ↓
   💳 Payment Agent (Pine Labs Agent Toolkit) — creates order → checkout
```

## Quick Start

### 1. Backend
```bash
cd backend
npm install
npm run dev
```

### 2. Chrome Extension
1. Open `chrome://extensions/` in Chrome
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** → select the `extension/` folder
4. Navigate to `blinkit.com` → click the floating ✨ button

## Demo Scenarios
- "Diwali puja essentials under ₹1500"
- "Breakfast items for the week for 2 people"  
- "Going on a weekend trip, need essentials under ₹1000"

## Tech Stack
- **Frontend:** Chrome Extension (Manifest V3, vanilla JS)
- **Backend:** Node.js + Express
- **LLM:** AWS Bedrock (Claude) with mock fallback
- **Payments:** Pine Labs Offer Engine + Agent Toolkit (with mock fallback)
- **Catalog:** Pre-scraped Blinkit products (155 items, 14 categories)

## Pine Labs Integration
- **Offer Engine** → `/api/affordability/v1/offer/discovery`
- **Agent Toolkit** → `createOrder`, `getOrder`, `createRefund`
- Set `USE_MOCK_PINELABS=false` and add real creds in `.env`/`.environment`
- Set `PINE_LABS_CALLBACK_URL` to a publicly reachable endpoint (e.g. `https://your-domain.com/api/order/callback`)

## Team
Pine Labs Playground AI Hackathon 2026
