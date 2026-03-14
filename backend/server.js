/**
 * Agentic Commerce Copilot — Express Backend Server
 */
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

// Prefer a local `.environment` file when present (requested setup format),
// then fall back to regular `.env` variables for compatibility.
dotenv.config({ path: path.join(__dirname, '.environment') });
dotenv.config();

const intentRoute = require('./routes/intent');
const refineRoute = require('./routes/refine');
const offersRoute = require('./routes/offers');
const orderRoute = require('./routes/order');

const app = express();
const PORT = process.env.PORT || 3001;

// ============= MIDDLEWARE =============
app.use(express.json({ limit: '5mb' }));
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Serve extension files statically
app.use('/ext', express.static(path.join(__dirname, '..', 'extension')));

// ============= ROUTES =============
app.use('/api/intent', intentRoute);
app.use('/api/refine', refineRoute);
app.use('/api/offers', offersRoute);
app.use('/api/order', orderRoute);

// ============= TEST PAGE =============
// Standalone test page that simulates the extension overlay
app.get('/test', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Agentic Commerce Copilot — Test</title>
  <link rel="stylesheet" href="/ext/styles.css">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Inter', -apple-system, sans-serif; background: #f8f8f8; }
    .blinkit-mock {
      width: 100%; min-height: 100vh; background: #fff;
      padding: 0;
    }
    .blinkit-header {
      background: #f8cb46; padding: 12px 24px;
      display: flex; align-items: center; gap: 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
      position: sticky; top: 0; z-index: 100;
    }
    .blinkit-logo { font-size: 24px; font-weight: 800; color: #1a1a2e; letter-spacing: -1px; }
    .blinkit-location { font-size: 13px; color: #333; display: flex; align-items: center; gap: 4px; }
    .blinkit-location strong { font-weight: 600; }
    .blinkit-search {
      flex: 1; max-width: 500px; margin: 0 auto;
      padding: 10px 16px; border-radius: 8px;
      border: 1px solid #e0e0e0; background: #fff;
      font-size: 14px; color: #999;
    }
    .blinkit-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
      gap: 16px; padding: 24px; max-width: 1000px;
    }
    .blinkit-card {
      border: 1px solid #eee; border-radius: 12px; padding: 12px;
      background: #fff; text-align: center; transition: box-shadow 0.2s;
    }
    .blinkit-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
    .blinkit-card-img {
      width: 100%; height: 120px; border-radius: 8px;
      background: #f5f5f5; display: flex; align-items: center;
      justify-content: center; font-size: 40px; margin-bottom: 8px;
    }
    .blinkit-card-name { font-size: 13px; font-weight: 500; color: #333; margin-bottom: 4px; line-height: 1.3; }
    .blinkit-card-weight { font-size: 11px; color: #999; margin-bottom: 6px; }
    .blinkit-card-bottom { display: flex; align-items: center; justify-content: space-between; }
    .blinkit-card-price { font-size: 14px; font-weight: 700; color: #1a1a2e; }
    .blinkit-card-mrp { font-size: 11px; color: #999; text-decoration: line-through; }
    .blinkit-add-btn {
      padding: 4px 16px; border-radius: 6px; border: 1px solid #0c831f;
      background: #fff; color: #0c831f; font-size: 12px; font-weight: 600;
      cursor: pointer;
    }
    .blinkit-add-btn:hover { background: #0c831f; color: #fff; }
    .blinkit-cats {
      display: flex; gap: 12px; padding: 16px 24px; overflow-x: auto;
      background: #fff; border-bottom: 1px solid #f0f0f0;
    }
    .blinkit-cat {
      padding: 8px 16px; border-radius: 20px; background: #f5f5f5;
      font-size: 12px; font-weight: 500; color: #555; white-space: nowrap;
      cursor: pointer;
    }
    .blinkit-cat:hover { background: #e8f5e9; color: #0c831f; }
    .blinkit-banner {
      margin: 16px 24px; padding: 20px 28px; border-radius: 12px;
      background: linear-gradient(135deg, #1a1a2e, #16213e);
      color: white; font-size: 15px; line-height: 1.5;
    }
    .blinkit-banner h2 { font-size: 20px; font-weight: 700; margin-bottom: 4px; }
    .blinkit-banner small { color: #a0aec0; font-size: 12px; }
  </style>
</head>
<body>
  <div class="blinkit-mock">
    <div class="blinkit-header">
      <div class="blinkit-logo">blinkit</div>
      <div class="blinkit-location">
        📍 <strong>Koramangala</strong>, Bangalore · Delivery in 10 mins
      </div>
      <div class="blinkit-search">🔍 Search for products...</div>
    </div>
    <div class="blinkit-cats">
      <div class="blinkit-cat">🥛 Dairy & Breakfast</div>
      <div class="blinkit-cat">🥗 Fruits & Vegetables</div>
      <div class="blinkit-cat">🍿 Snacks & Munchies</div>
      <div class="blinkit-cat">🥤 Beverages</div>
      <div class="blinkit-cat">🪔 Puja & Worship</div>
      <div class="blinkit-cat">🧹 Cleaning</div>
      <div class="blinkit-cat">🧴 Personal Care</div>
      <div class="blinkit-cat">🌾 Staples</div>
      <div class="blinkit-cat">🍜 Instant Food</div>
      <div class="blinkit-cat">🥜 Dry Fruits</div>
    </div>
    <div class="blinkit-banner">
      <h2>🧠 Agentic Commerce Copilot</h2>
      Click the floating ✨ button (bottom-right) to start AI-powered shopping!
      <br/><small>Pine Labs Playground AI Hackathon · Demo Mode</small>
    </div>
    <div class="blinkit-grid" id="product-grid"></div>
  </div>

  <script>
    // Load products from catalog and render them
    fetch('/api/catalog')
      .then(r => r.json())
      .then(data => {
        const grid = document.getElementById('product-grid');
        const emojis = {
          'Puja & Worship': '🪔', 'Dairy & Breakfast': '🥛',
          'Fruits & Vegetables': '🥗', 'Snacks & Munchies': '🍿',
          'Beverages': '🥤', 'Cleaning & Household': '🧹',
          'Personal Care': '🧴', 'Staples': '🌾',
          'Instant Food': '🍜', 'Bakery': '🍞',
          'Dry Fruits & Nuts': '🥜', 'Baby Care': '👶',
          'Travel Essentials': '🧳', 'Frozen & Ice Cream': '🧊'
        };
        data.products.slice(0, 40).forEach(p => {
          grid.innerHTML += '<div class="blinkit-card">' +
            '<div class="blinkit-card-img">' + (emojis[p.category] || '📦') + '</div>' +
            '<div class="blinkit-card-name">' + p.name + '</div>' +
            '<div class="blinkit-card-weight">' + p.weight + '</div>' +
            '<div class="blinkit-card-bottom">' +
              '<div><div class="blinkit-card-price">₹' + p.price + '</div>' +
              (p.mrp > p.price ? '<div class="blinkit-card-mrp">₹' + p.mrp + '</div>' : '') +
              '</div>' +
              '<button class="blinkit-add-btn">ADD</button>' +
            '</div></div>';
        });
      });
  </script>

  <!-- Load the extension scripts -->
  <script src="/ext/dialog.js"></script>
  <script src="/ext/content.js"></script>
</body>
</html>`);
});

// Catalog API for test page
app.get('/api/catalog', (req, res) => {
  res.json(require('./data/blinkit-catalog.json'));
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Agentic Commerce Copilot',
    agents: ['IntentAgent', 'CartAgent', 'OfferAgent', 'PaymentAgent'],
    timestamp: new Date().toISOString(),
  });
});

// ============= ERROR HANDLER =============
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.message);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

// ============= START =============
app.listen(PORT, () => {
  console.log(`\n✨ Agentic Commerce Copilot Backend`);
  console.log(`🚀 Running on http://localhost:${PORT}`);
  console.log(`🧠 Agents: Intent → Cart → Offer → Payment`);
  console.log(`📦 Catalog: ${require('./data/blinkit-catalog.json').products.length} products loaded`);
  console.log(`\n📚 Endpoints:`);
  console.log(`  POST /api/intent  — Parse user intent & build cart`);
  console.log(`  POST /api/refine  — Follow-up refinement`);
  console.log(`  POST /api/offers  — Pine Labs offer discovery`);
  console.log(`  POST /api/order   — Create order & get checkout URL`);
  console.log(`  GET  /health      — Health check\n`);
});
