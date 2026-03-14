/**
 * Demo Scenarios — Curated "golden path" responses for 3 hackathon demo scenarios
 * When the user's intent closely matches one of these, return the exact curated response
 * instead of relying on LLM generation. This ensures perfect, reproducible demos.
 */

const DEMO_SCENARIOS = {
  // ============= SCENARIO 1: DIWALI PUJA =============
  diwali: {
    keywords: ['diwali', 'puja', 'deepavali', 'lakshmi', 'festival'],
    followUp: {
      question: 'What type of Diwali items are you looking for?',
      options: [
        { id: 'puja', label: 'Puja Items', description: 'Diyas, agarbatti, camphor, hawan samagri' },
        { id: 'decorative', label: 'Decorative Items', description: 'LED lights, rangoli, candles, lanterns' },
        { id: 'both', label: 'Both', description: 'Complete Diwali puja + decoration setup' },
      ],
    },
    intentReasoning: 'Detected Diwali/Puja shopping intent. The user needs festive items — asking whether they want puja supplies, decorations, or both to build the most relevant cart.',

    carts: {
      'puja': {
        message: "Here's your Diwali puja essentials cart! Everything you need for a complete puja setup.",
        items: [
          { id: 'puja_006', name: 'Brass Diya Set (Pack of 4)', category: 'Puja & Worship', price: 199, quantity: 1, weight: '4 pcs', reason: 'Essential deepak for Diwali puja and lighting' },
          { id: 'puja_001', name: 'Cycle Pure Agarbatti (Pack of 2)', category: 'Puja & Worship', price: 99, quantity: 1, weight: '2 packs', reason: 'Fragrant incense for daily puja and aarti' },
          { id: 'puja_002', name: 'Mangaldeep Camphor Tablets (50g)', category: 'Puja & Worship', price: 55, quantity: 1, weight: '50g', reason: 'Camphor for aarti — must-have for Diwali puja' },
          { id: 'puja_003', name: 'Cotton Wicks / Batti (Pack of 100)', category: 'Puja & Worship', price: 30, quantity: 1, weight: '100 pcs', reason: 'Wicks for lighting diyas' },
          { id: 'puja_008', name: 'Ghee Diya Oil / Pooja Oil (500ml)', category: 'Puja & Worship', price: 120, quantity: 1, weight: '500ml', reason: 'Oil for lighting diyas throughout Diwali' },
          { id: 'puja_004', name: 'Hawan Samagri (200g)', category: 'Puja & Worship', price: 75, quantity: 1, weight: '200g', reason: 'For Diwali Lakshmi puja hawan ritual' },
          { id: 'puja_005', name: 'Kumkum & Turmeric Combo Pack', category: 'Puja & Worship', price: 40, quantity: 1, weight: '1 set', reason: 'Essential for tilak and puja rituals' },
          { id: 'puja_009', name: 'Roli Chawal Akshat Pack', category: 'Puja & Worship', price: 25, quantity: 1, weight: '1 pack', reason: 'Rice and roli for puja offerings' },
          { id: 'puja_010', name: 'Marigold Garland / Flower Mala (Artificial)', category: 'Puja & Worship', price: 89, quantity: 2, weight: '1 pc', reason: 'Garlands for deity decoration and door' },
          { id: 'puja_007', name: 'Matchbox - Ship Brand (Pack of 10)', category: 'Puja & Worship', price: 35, quantity: 1, weight: '10 pcs', reason: 'To light diyas, agarbatti, and camphor' },
          { id: 'puja_012', name: 'Dhoop Sticks - Zed Black (Pack of 20)', category: 'Puja & Worship', price: 65, quantity: 1, weight: '20 pcs', reason: 'Additional fragrance for puja room' },
          { id: 'deco_007', name: 'Colorful Clay Diyas (Pack of 12)', category: 'Puja & Worship', price: 99, quantity: 1, weight: '12 pcs', reason: 'Traditional painted diyas for doorstep and balcony' },
        ],
        cartReasoning: 'Built a complete Diwali puja cart with 12 items totaling ₹1,020. Includes all essentials: diyas, agarbatti, camphor, wicks, oil, hawan samagri, kumkum, garlands, and matchbox. ₹480 remaining in budget — could add a Puja Thali Set (₹249) or Decorative Tealight Candles (₹149).',
        savingsTip: 'You have ₹480 left! Consider adding a Puja Thali Set (₹249) or Decorative Tealight Candles (₹149) for a complete setup.',
      },
      'decorative': {
        message: "Here's your Diwali decoration cart! Make your home festival-ready.",
        items: [
          { id: 'deco_001', name: 'LED Fairy Lights String (5m)', category: 'Puja & Worship', price: 149, quantity: 2, weight: '5m', reason: 'Warm white lights for balcony and door frame' },
          { id: 'deco_002', name: 'Rangoli Colors (Set of 5)', category: 'Puja & Worship', price: 149, quantity: 1, weight: '5 colors', reason: 'Vibrant rangoli powder for entrance decoration' },
          { id: 'deco_003', name: 'Decorative Toran', category: 'Puja & Worship', price: 199, quantity: 1, weight: '1 pc', reason: 'Mango leaf design door toran for entrance' },
          { id: 'deco_004', name: 'Electric Diya (Pack of 4)', category: 'Puja & Worship', price: 99, quantity: 2, weight: '4 pcs', reason: 'LED diyas for window sills and corners' },
          { id: 'deco_005', name: 'White Candles (Pack of 6)', category: 'Puja & Worship', price: 30, quantity: 2, weight: '6 pcs', reason: 'Candles for ambient lighting' },
          { id: 'deco_006', name: 'Tealight Candles (Pack of 50)', category: 'Puja & Worship', price: 199, quantity: 1, weight: '50 pcs', reason: 'Tealights for rangoli and table decoration' },
          { id: 'deco_007', name: 'Colorful Clay Diyas (Pack of 12)', category: 'Puja & Worship', price: 99, quantity: 1, weight: '12 pcs', reason: 'Traditional painted diyas for doorstep' },
        ],
        cartReasoning: 'Built a Diwali decoration cart with 7 items totaling ₹1,205. Covers lights, rangoli, toran, electric diyas, candles, and clay diyas. ₹295 remaining in budget.',
        savingsTip: 'You have ₹295 left! Perfect for adding a Paper Lantern set or Floating Candles for extra ambiance.',
      },
      'both': {
        message: "Here's your complete Diwali setup — puja essentials + decorations! Full festival-ready package.",
        items: [
          { id: 'puja_006', name: 'Brass Diya Set (Pack of 4)', category: 'Puja & Worship', price: 199, quantity: 1, weight: '4 pcs', reason: 'Essential deepak for Diwali puja' },
          { id: 'puja_001', name: 'Cycle Pure Agarbatti (Pack of 2)', category: 'Puja & Worship', price: 99, quantity: 1, weight: '2 packs', reason: 'Fragrant incense for aarti' },
          { id: 'puja_002', name: 'Mangaldeep Camphor Tablets (50g)', category: 'Puja & Worship', price: 55, quantity: 1, weight: '50g', reason: 'Camphor for aarti' },
          { id: 'puja_003', name: 'Cotton Wicks / Batti (Pack of 100)', category: 'Puja & Worship', price: 30, quantity: 1, weight: '100 pcs', reason: 'Wicks for diyas' },
          { id: 'puja_008', name: 'Ghee Diya Oil (500ml)', category: 'Puja & Worship', price: 120, quantity: 1, weight: '500ml', reason: 'Oil for lighting diyas' },
          { id: 'puja_005', name: 'Kumkum & Turmeric Combo', category: 'Puja & Worship', price: 40, quantity: 1, weight: '1 set', reason: 'Tilak and puja rituals' },
          { id: 'puja_007', name: 'Matchbox (Pack of 10)', category: 'Puja & Worship', price: 35, quantity: 1, weight: '10 pcs', reason: 'For lighting everything' },
          { id: 'deco_001', name: 'LED Fairy Lights (5m)', category: 'Puja & Worship', price: 149, quantity: 1, weight: '5m', reason: 'Door and balcony decoration' },
          { id: 'deco_002', name: 'Rangoli Colors (Set of 5)', category: 'Puja & Worship', price: 149, quantity: 1, weight: '5 colors', reason: 'Entrance rangoli' },
          { id: 'deco_007', name: 'Colorful Clay Diyas (Pack of 12)', category: 'Puja & Worship', price: 99, quantity: 1, weight: '12 pcs', reason: 'Traditional diyas for doorstep' },
          { id: 'deco_004', name: 'Electric Diya (Pack of 4)', category: 'Puja & Worship', price: 99, quantity: 1, weight: '4 pcs', reason: 'LED diyas for windows' },
          { id: 'puja_010', name: 'Marigold Garland (Artificial)', category: 'Puja & Worship', price: 89, quantity: 1, weight: '1 pc', reason: 'Deity and door decoration' },
        ],
        cartReasoning: 'Built a complete Diwali package with 12 items totaling ₹1,163. Includes puja essentials (diyas, agarbatti, camphor, oil, kumkum) + decorations (fairy lights, rangoli, electric diyas, clay diyas, garland). ₹337 remaining.',
        savingsTip: 'You have ₹337 left! Add a Decorative Toran (₹199) and Tealight Candles (₹99) to complete the look.',
      },
    },

    offers: {
      bestOffer: { bank: 'HDFC Bank', method: 'HDFC Credit Card', type: 'instant_discount', description: '10% instant discount', discountPercent: 10, maxDiscount: 200 },
      emiNote: '3-month no-cost EMI available on orders above ₹1000',
    },
  },

  // ============= SCENARIO 2: BREAKFAST =============
  breakfast: {
    keywords: ['breakfast', 'morning', 'cereal', 'eggs', 'milk'],
    followUp: {
      question: 'What breakfast style do you prefer for the week?',
      options: [
        { id: 'south_indian', label: 'South Indian', description: 'Upma, Poha, Idli mix, Coffee' },
        { id: 'continental', label: 'Continental', description: 'Cereal, Toast, Eggs, Jam, Juice' },
        { id: 'mixed', label: 'Mix of Both', description: 'Best of both worlds — variety for the week' },
      ],
    },
    intentReasoning: 'Detected weekly breakfast shopping intent for 2 people. Asking about preference between South Indian, Continental, or mixed breakfast to curate the most relevant items.',

    carts: {
      'south_indian': {
        message: "Here's your South Indian breakfast cart for the week! All traditional favorites covered.",
        items: [
          { id: 'bfast_001', name: 'Amul Taaza Milk (1L)', category: 'Dairy & Breakfast', price: 66, quantity: 3, weight: '1L', reason: '3L for the week — filter coffee and cooking' },
          { id: 'bfast_013', name: 'MTR Upma Mix (200g)', category: 'Instant Food', price: 52, quantity: 2, weight: '200g', reason: '2 packs for 4 servings of upma' },
          { id: 'bfast_014', name: 'MTR Poha Mix (200g)', category: 'Instant Food', price: 52, quantity: 2, weight: '200g', reason: '2 packs for 4 servings of poha' },
          { id: 'bfast_020', name: 'MTR Idli Mix (500g)', category: 'Instant Food', price: 89, quantity: 1, weight: '500g', reason: 'Quick idli for 2-3 mornings' },
          { id: 'bfast_021', name: 'MTR Sambar Powder (100g)', category: 'Staples', price: 45, quantity: 1, weight: '100g', reason: 'For sambar with idli and dosa' },
          { id: 'bfast_022', name: 'Coconut Chutney Powder (100g)', category: 'Staples', price: 55, quantity: 1, weight: '100g', reason: 'Quick chutney for idli/dosa' },
          { id: 'bfast_023', name: 'Filter Coffee Powder (200g)', category: 'Beverages', price: 165, quantity: 1, weight: '200g', reason: 'Authentic South Indian filter coffee' },
          { id: 'bfast_015', name: 'Bananas (6 pcs)', category: 'Fruits & Vegetables', price: 45, quantity: 1, weight: '6 pcs', reason: 'Quick healthy breakfast fruit' },
          { id: 'bfast_016', name: 'Curd / Dahi (400g)', category: 'Dairy & Breakfast', price: 35, quantity: 2, weight: '400g', reason: 'Curd for rice and with meals' },
        ],
        cartReasoning: 'Built a South Indian breakfast cart with 9 items totaling ₹851. Includes upma, poha, idli mixes, filter coffee, sambar powder, chutney powder, milk, bananas, and curd. ₹149 remaining.',
        savingsTip: 'You have ₹149 left! Add Ghee (₹120) for authentic taste or Rava / Semolina for manual upma.',
      },
      'continental': {
        message: "Here's your Continental breakfast cart for the week! Toast, eggs, cereal, and more.",
        items: [
          { id: 'bfast_006', name: 'Eggs - White (Pack of 12)', category: 'Dairy & Breakfast', price: 89, quantity: 1, weight: '12 pcs', reason: '12 eggs for the week — ~2 eggs each, 3 mornings' },
          { id: 'bfast_001', name: 'Amul Taaza Milk (1L)', category: 'Dairy & Breakfast', price: 66, quantity: 3, weight: '1L', reason: '3L for the week — cereal and coffee for 2 people' },
          { id: 'bfast_003', name: 'Britannia Whole Wheat Bread', category: 'Bakery', price: 45, quantity: 2, weight: '400g', reason: '2 loaves for the week — toast and sandwiches' },
          { id: 'bfast_002', name: 'Amul Butter (100g)', category: 'Dairy & Breakfast', price: 56, quantity: 1, weight: '100g', reason: 'Butter for toast and cooking' },
          { id: 'bfast_007', name: "Kellogg's Corn Flakes (475g)", category: 'Dairy & Breakfast', price: 189, quantity: 1, weight: '475g', reason: 'Cereal option for quick mornings' },
          { id: 'bfast_009', name: 'Kissan Mixed Fruit Jam (500g)', category: 'Dairy & Breakfast', price: 135, quantity: 1, weight: '500g', reason: 'Jam for bread — lasts the week' },
          { id: 'bfast_015', name: 'Bananas (6 pcs)', category: 'Fruits & Vegetables', price: 45, quantity: 1, weight: '6 pcs', reason: 'Quick healthy breakfast fruit' },
          { id: 'bfast_024', name: 'Nescafe Classic Coffee (50g)', category: 'Beverages', price: 165, quantity: 1, weight: '50g', reason: 'Instant coffee for the week' },
          { id: 'bfast_025', name: 'Tropicana Orange Juice (1L)', category: 'Beverages', price: 110, quantity: 1, weight: '1L', reason: 'Refreshing morning juice' },
        ],
        cartReasoning: 'Built a Continental breakfast cart with 9 items totaling ₹1,032. Includes eggs, bread, butter, cereal, jam, milk, coffee, juice, and bananas. Slightly over ₹1000 budget — can remove juice to stay within.',
        savingsTip: 'You are ₹32 over budget. Remove the orange juice (₹110) to save, or keep it for a great breakfast experience!',
      },
      'mixed': {
        message: "Here's a week of breakfast for 2 — a mix of South Indian and Continental! Variety to keep mornings interesting.",
        items: [
          { id: 'bfast_006', name: 'Eggs - White (Pack of 12)', category: 'Dairy & Breakfast', price: 89, quantity: 1, weight: '12 pcs', reason: '12 eggs for the week — ~2 eggs each, 3 mornings' },
          { id: 'bfast_001', name: 'Amul Taaza Milk (1L)', category: 'Dairy & Breakfast', price: 66, quantity: 4, weight: '1L', reason: '4L for the week — tea/coffee + cereal for 2 people' },
          { id: 'bfast_003', name: 'Britannia Whole Wheat Bread', category: 'Bakery', price: 45, quantity: 2, weight: '400g', reason: '2 loaves for the week — toast and sandwiches' },
          { id: 'bfast_002', name: 'Amul Butter (100g)', category: 'Dairy & Breakfast', price: 56, quantity: 1, weight: '100g', reason: 'Butter for toast and cooking' },
          { id: 'bfast_015', name: 'Bananas (6 pcs)', category: 'Fruits & Vegetables', price: 45, quantity: 1, weight: '6 pcs', reason: 'Quick healthy breakfast fruit option' },
          { id: 'bfast_011', name: 'Tata Tea Gold (500g)', category: 'Beverages', price: 285, quantity: 1, weight: '500g', reason: 'Tea for the week — enough for 2 people daily' },
          { id: 'bfast_013', name: 'MTR Upma Mix (200g)', category: 'Instant Food', price: 52, quantity: 1, weight: '200g', reason: 'Quick South Indian breakfast — 2 servings' },
          { id: 'bfast_014', name: 'MTR Poha Mix (200g)', category: 'Instant Food', price: 52, quantity: 1, weight: '200g', reason: 'Another quick South Indian option — 2 servings' },
          { id: 'bfast_009', name: 'Kissan Mixed Fruit Jam (500g)', category: 'Dairy & Breakfast', price: 135, quantity: 1, weight: '500g', reason: 'Jam for bread — lasts the week' },
        ],
        cartReasoning: 'Built a mixed breakfast cart with 9 items totaling ₹968. Variety for the week: eggs + bread for 3 mornings, upma + poha for 2 mornings, tea daily, bananas for quick options. Perfectly within ₹1,000 budget with ₹32 remaining.',
        savingsTip: 'Perfectly within budget! For ₹32 more you could add a pack of Parle-G biscuits for tea time.',
      },
    },

    offers: {
      bestOffer: { bank: 'UPI', method: 'UPI Payment', type: 'cashback', description: '₹50 cashback on orders above ₹500', discount: 50, maxDiscount: 50 },
      emiNote: 'Not applicable for this amount',
    },
  },

  // ============= SCENARIO 3: WEEKEND TRIP =============
  trip: {
    keywords: ['trip', 'travel', 'trek', 'weekend', 'outing', 'picnic', 'road trip', 'hills'],
    followUp: {
      question: 'What do you need most for your weekend trip?',
      options: [
        { id: 'snacks', label: 'Snacks & Munchies', description: 'Chips, biscuits, juice, noodles for the road' },
        { id: 'hygiene', label: 'Hygiene & Personal Care', description: 'Toothpaste, wipes, sunscreen, deo' },
        { id: 'complete', label: 'Complete Travel Kit', description: 'Snacks + hygiene + first aid essentials' },
      ],
    },
    intentReasoning: 'Detected weekend trip shopping intent. Need to understand if they want snacks for the road, hygiene products, or a complete travel kit to build the most useful cart.',

    carts: {
      'snacks': {
        message: "Here's your road trip snack pack! Enough munchies to keep everyone happy on the journey.",
        items: [
          { id: 'travel_001', name: 'Bisleri Water Bottle (1L × 6 Pack)', category: 'Beverages', price: 120, quantity: 1, weight: '6L', reason: 'Stay hydrated — essential for any trip' },
          { id: 'travel_002', name: 'Lays Classic Salted Chips (52g × 3)', category: 'Snacks & Munchies', price: 60, quantity: 1, weight: '156g', reason: 'Classic road trip snack' },
          { id: 'travel_015', name: 'Kurkure Masala Munch (90g × 3)', category: 'Snacks & Munchies', price: 60, quantity: 1, weight: '270g', reason: 'Spicy snack variety for the journey' },
          { id: 'travel_003', name: 'Hide & Seek Biscuits (200g × 2)', category: 'Snacks & Munchies', price: 80, quantity: 1, weight: '400g', reason: 'Chocolate biscuits for tea breaks' },
          { id: 'travel_005', name: 'Maggi Instant Noodles (Pack of 6)', category: 'Instant Food', price: 84, quantity: 1, weight: '6 packs', reason: 'Quick meal if no restaurant nearby' },
          { id: 'travel_004', name: 'Real Fruit Juice - Mixed Fruit (1L)', category: 'Beverages', price: 99, quantity: 2, weight: '1L', reason: 'Refreshing drink for the road' },
          { id: 'travel_011', name: 'Trail Mix - Nuts & Berries (200g)', category: 'Dry Fruits & Nuts', price: 249, quantity: 1, weight: '200g', reason: 'Healthy energy snack for hikes or long drives' },
          { id: 'travel_019', name: 'Oreo Biscuits (120g × 2)', category: 'Snacks & Munchies', price: 60, quantity: 1, weight: '240g', reason: 'Cream biscuits everyone loves' },
        ],
        cartReasoning: 'Built a road trip snack cart with 8 items totaling ₹911. Balanced mix of chips, biscuits, noodles, juice, water, and trail mix for the journey. ₹89 remaining.',
        savingsTip: '₹89 remaining — grab some chewing gum or mints for the drive!',
      },
      'hygiene': {
        message: "Here's your travel hygiene kit! Stay fresh and prepared on the go.",
        items: [
          { id: 'travel_006', name: 'Colgate Toothpaste (50g Travel Pack)', category: 'Personal Care', price: 42, quantity: 1, weight: '50g', reason: 'Travel-size hygiene essential' },
          { id: 'travel_020', name: 'Travel Toothbrush', category: 'Personal Care', price: 30, quantity: 1, weight: '1 pc', reason: 'Compact toothbrush for travel' },
          { id: 'travel_010', name: 'Dettol Wet Wipes (25 sheets)', category: 'Personal Care', price: 75, quantity: 2, weight: '25 sheets', reason: 'Clean hands on the go' },
          { id: 'travel_008', name: 'Sunscreen SPF 50 (50ml)', category: 'Personal Care', price: 299, quantity: 1, weight: '50ml', reason: 'Sun protection for outdoor activities' },
          { id: 'travel_007', name: 'Park Avenue Deodorant (150ml)', category: 'Personal Care', price: 175, quantity: 1, weight: '150ml', reason: 'Stay fresh during travel' },
          { id: 'travel_021', name: 'Dove Soap (100g)', category: 'Personal Care', price: 52, quantity: 1, weight: '100g', reason: 'Bath essentials for the stay' },
          { id: 'travel_022', name: 'Shampoo Sachet (Pack of 4)', category: 'Personal Care', price: 20, quantity: 1, weight: '4 sachets', reason: 'Travel-size shampoo sachets' },
          { id: 'travel_023', name: 'Face Tissues (Pack of 100)', category: 'Personal Care', price: 89, quantity: 1, weight: '100 sheets', reason: 'Pocket tissues for the trip' },
          { id: 'travel_009', name: 'Hand Sanitizer (100ml)', category: 'Travel Essentials', price: 49, quantity: 1, weight: '100ml', reason: 'Sanitize when water isn\'t available' },
        ],
        cartReasoning: 'Built a travel hygiene cart with 9 items totaling ₹906. Covers toothpaste, toothbrush, wipes, sunscreen, deo, soap, shampoo, tissues, and sanitizer. ₹94 remaining.',
        savingsTip: '₹94 remaining — consider adding a lip balm or moisturizer for the trip!',
      },
      'complete': {
        message: "Here's your complete weekend trip kit! Snacks, hygiene, and first-aid covered.",
        items: [
          { id: 'travel_001', name: 'Bisleri Water Bottle (1L × 6 Pack)', category: 'Beverages', price: 120, quantity: 1, weight: '6L', reason: 'Stay hydrated — essential for any trip' },
          { id: 'travel_002', name: 'Lays Classic Salted Chips (52g × 3)', category: 'Snacks & Munchies', price: 60, quantity: 1, weight: '156g', reason: 'Classic road trip snack' },
          { id: 'travel_015', name: 'Kurkure Masala Munch (90g × 3)', category: 'Snacks & Munchies', price: 60, quantity: 1, weight: '270g', reason: 'Spicy snack variety for the journey' },
          { id: 'travel_003', name: 'Hide & Seek Biscuits (200g × 2)', category: 'Snacks & Munchies', price: 80, quantity: 1, weight: '400g', reason: 'Chocolate biscuits for tea breaks' },
          { id: 'travel_005', name: 'Maggi Instant Noodles (Pack of 6)', category: 'Instant Food', price: 84, quantity: 1, weight: '6 packs', reason: 'Quick meal option if no restaurant nearby' },
          { id: 'travel_004', name: 'Real Fruit Juice - Mixed Fruit (1L)', category: 'Beverages', price: 99, quantity: 1, weight: '1L', reason: 'Refreshing drink for the road' },
          { id: 'travel_006', name: 'Colgate Toothpaste (50g Travel Pack)', category: 'Personal Care', price: 42, quantity: 1, weight: '50g', reason: 'Travel-size hygiene essential' },
          { id: 'travel_010', name: 'Dettol Wet Wipes (25 sheets)', category: 'Personal Care', price: 75, quantity: 1, weight: '25 sheets', reason: 'Clean hands on the go — very handy' },
          { id: 'travel_018', name: 'Odomos Mosquito Repellent Cream (50g)', category: 'Personal Care', price: 72, quantity: 1, weight: '50g', reason: 'Outdoor protection from mosquitoes' },
          { id: 'travel_016', name: 'Disprin Tablets (Strip of 10)', category: 'Travel Essentials', price: 18, quantity: 1, weight: '10 tabs', reason: 'Just in case — headache/pain relief' },
          { id: 'travel_017', name: 'Band-Aid Adhesive Bandages (Pack of 10)', category: 'Travel Essentials', price: 45, quantity: 1, weight: '10 pcs', reason: 'Basic first aid for cuts and scrapes' },
          { id: 'travel_009', name: 'ORS Electrolyte Powder (Pack of 4)', category: 'Travel Essentials', price: 56, quantity: 1, weight: '4 sachets', reason: 'Electrolyte replenishment for hot weather' },
          { id: 'travel_011', name: 'Trail Mix - Nuts & Berries (200g)', category: 'Dry Fruits & Nuts', price: 249, quantity: 1, weight: '200g', reason: 'Healthy energy snack for hikes or long drives' },
        ],
        cartReasoning: 'Built a complete travel kit with 13 items totaling ₹960. Covers snacks (chips, biscuits, noodles, trail mix), hygiene (toothpaste, wipes, mosquito repellent), first-aid (disprin, band-aids, ORS), and hydration (water, juice). ₹40 remaining.',
        savingsTip: '₹40 remaining — just enough for paper tissues (₹39) if you stretch it slightly!',
      },
    },

    offers: {
      bestOffer: { bank: 'SBI', method: 'SBI Debit Card', type: 'cashback', description: '5% cashback', discountPercent: 5, maxDiscount: 100 },
      emiNote: 'Not applicable for this amount',
    },
  },
};

/**
 * Detect if the user's intent matches a demo scenario
 * Returns the scenario key or null
 */
function detectScenario(intent) {
  const msg = intent.toLowerCase();
  for (const [key, scenario] of Object.entries(DEMO_SCENARIOS)) {
    if (scenario.keywords.some(kw => msg.includes(kw))) {
      return key;
    }
  }
  return null;
}

/**
 * Get the follow-up for a detected scenario
 */
function getScenarioFollowUp(scenarioKey) {
  const scenario = DEMO_SCENARIOS[scenarioKey];
  if (!scenario) return null;
  return {
    parsedIntent: {
      occasion: scenarioKey === 'diwali' ? 'Diwali / Puja' : scenarioKey === 'breakfast' ? 'Weekly Breakfast' : 'Weekend Trip',
      items_needed: scenario.followUp.options.map(o => o.label),
      constraints: [],
    },
    needsFollowUp: true,
    followUp: {
      question: scenario.followUp.question,
      options: scenario.followUp.options.map(o => o.label),
      optionsDetailed: scenario.followUp.options,
    },
    reasoning: scenario.intentReasoning,
    _scenarioKey: scenarioKey,
  };
}

/**
 * Get the curated cart for a scenario + selected option
 */
function getScenarioCart(scenarioKey, selectedOption) {
  const scenario = DEMO_SCENARIOS[scenarioKey];
  if (!scenario) return null;

  // Map the selected option label to the cart key
  const optionLabel = (selectedOption || '').toLowerCase();
  let cartKey = null;

  for (const opt of scenario.followUp.options) {
    if (optionLabel.includes(opt.id) || optionLabel.includes(opt.label.toLowerCase())) {
      cartKey = opt.id;
      break;
    }
  }

  // Default to the first option if no match
  if (!cartKey) {
    cartKey = scenario.followUp.options[0].id;
  }

  const cart = scenario.carts[cartKey];
  if (!cart) return null;

  return {
    cart: cart.items,
    cartReasoning: cart.cartReasoning,
    cartMessage: cart.message,
    savingsTip: cart.savingsTip,
    _scenarioKey: scenarioKey,
    _cartKey: cartKey,
  };
}

/**
 * Get the curated offers for a scenario
 */
function getScenarioOffers(scenarioKey, amount) {
  const scenario = DEMO_SCENARIOS[scenarioKey];
  if (!scenario) return null;

  const offer = scenario.offers.bestOffer;
  const discount = offer.discountPercent
    ? Math.min(Math.round(amount * offer.discountPercent / 100), offer.maxDiscount || 999)
    : (offer.discount || 0);

  const offers = [
    {
      bank: offer.bank,
      bankLogo: offer.bank.split(' ')[0],
      method: offer.method,
      type: offer.type,
      description: offer.description + (discount > 0 ? ` (save ₹${discount})` : ''),
      discount,
      finalAmount: amount - discount,
      savings: discount,
      emiAvailable: amount >= 1000,
      emiOptions: amount >= 1000 ? [
        { tenure: 3, monthlyEmi: Math.round((amount - discount) / 3), interestRate: 0, processingFee: 0, noCostEmi: true },
      ] : [],
    },
  ];

  // Add other options
  if (offer.bank !== 'HDFC Bank') {
    offers.push({
      bank: 'HDFC Bank', bankLogo: 'HDFC', method: 'HDFC Credit Card', type: 'instant_discount',
      description: `10% instant discount (up to ₹${Math.min(Math.round(amount * 0.1), 200)})`,
      discount: Math.min(Math.round(amount * 0.1), 200),
      finalAmount: amount - Math.min(Math.round(amount * 0.1), 200),
      savings: Math.min(Math.round(amount * 0.1), 200),
      emiAvailable: amount >= 1000,
      emiOptions: amount >= 1000 ? [{ tenure: 3, monthlyEmi: Math.round(amount / 3), interestRate: 0, processingFee: 99, noCostEmi: true }] : [],
    });
  }
  if (offer.bank !== 'ICICI Bank') {
    offers.push({
      bank: 'ICICI Bank', bankLogo: 'ICICI', method: 'ICICI Credit Card', type: 'cashback',
      description: `5% cashback (up to ₹${Math.min(Math.round(amount * 0.05), 150)})`,
      discount: Math.min(Math.round(amount * 0.05), 150),
      finalAmount: amount - Math.min(Math.round(amount * 0.05), 150),
      savings: Math.min(Math.round(amount * 0.05), 150),
      emiAvailable: false, emiOptions: [],
    });
  }
  offers.push({
    bank: 'UPI', bankLogo: 'UPI', method: 'UPI Payment', type: 'instant',
    description: 'Direct bank payment — fastest checkout',
    discount: 0, finalAmount: amount, savings: 0, emiAvailable: false, emiOptions: [],
  });

  // Sort by savings
  offers.sort((a, b) => b.savings - a.savings);

  return {
    offers,
    emiNote: scenario.offers.emiNote,
  };
}

module.exports = { detectScenario, getScenarioFollowUp, getScenarioCart, getScenarioOffers, DEMO_SCENARIOS };
