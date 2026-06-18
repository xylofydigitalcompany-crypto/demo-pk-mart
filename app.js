const money = new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 });

const products = [
  { id: 1, name: "Nova X Pro 5G Smartphone", category: "Electronics", brand: "Nova", price: 94999, old: 119999, rating: 4.8, reviews: 1842, stock: 42, badge: "Flash -21%", color: "#6f2cff", l1: 8, l2: 3, status: "Active" },
  { id: 2, name: "AeroPods Max ANC Earbuds", category: "Electronics", brand: "Aero", price: 12999, old: 21999, rating: 4.7, reviews: 913, stock: 70, badge: "Hot", color: "#ff6a00", l1: 10, l2: 4, status: "Active" },
  { id: 3, name: "SilkFlow Premium Lawn Suit", category: "Fashion", brand: "SilkFlow", price: 5499, old: 8499, rating: 4.6, reviews: 533, stock: 24, badge: "35% off", color: "#a855f7", l1: 7, l2: 2, status: "Active" },
  { id: 4, name: "ChefMate Smart Air Fryer 8L", category: "Home", brand: "ChefMate", price: 24999, old: 32999, rating: 4.9, reviews: 752, stock: 18, badge: "Limited", color: "#ff9f1c", l1: 6, l2: 2, status: "Low Stock" },
  { id: 5, name: "GlowLab Vitamin C Skincare Set", category: "Beauty", brand: "GlowLab", price: 3999, old: 5999, rating: 4.5, reviews: 431, stock: 61, badge: "Bundle", color: "#ec4899", l1: 12, l2: 5, status: "Active" },
  { id: 6, name: "UrbanFlex Running Sneakers", category: "Fashion", brand: "UrbanFlex", price: 8999, old: 13999, rating: 4.7, reviews: 647, stock: 39, badge: "36% off", color: "#139f66", l1: 9, l2: 3, status: "Active" },
  { id: 7, name: "VisionTab 11 Productivity Tablet", category: "Electronics", brand: "Vision", price: 67999, old: 79999, rating: 4.6, reviews: 321, stock: 12, badge: "New Arrival", color: "#0ea5e9", l1: 5, l2: 2, status: "Low Stock" },
  { id: 8, name: "PureHome Cotton Bedding Set", category: "Home", brand: "PureHome", price: 7499, old: 10999, rating: 4.4, reviews: 288, stock: 55, badge: "Comfort", color: "#14b8a6", l1: 8, l2: 3, status: "Active" },
  { id: 9, name: "DailyBasket Grocery Mega Pack", category: "Grocery", brand: "DailyBasket", price: 11999, old: 14999, rating: 4.5, reviews: 824, stock: 85, badge: "Value", color: "#84cc16", l1: 4, l2: 1, status: "Active" },
  { id: 10, name: "ProDesk Ergonomic Chair", category: "Home", brand: "ProDesk", price: 34999, old: 44999, rating: 4.8, reviews: 219, stock: 16, badge: "Office", color: "#7c3aed", l1: 6, l2: 2, status: "Active" }
];

const categories = [
  ["EL", "Electronics", "Mobiles, accessories, computing"],
  ["FA", "Fashion", "Apparel, shoes, watches"],
  ["BE", "Beauty", "Skincare, grooming, wellness"],
  ["HM", "Home", "Appliances, furniture, decor"],
  ["GR", "Grocery", "Pantry, beverages, household"],
  ["DL", "Deals", "Flash sale and bundles"],
  ["BR", "Brands", "Certified official stores"],
  ["EX", "Express", "Fast delivery products"]
];

const referralRecords = [
  { name: "Ayesha Khan", level: 1, code: "BP-AYE-221", status: "Active", orders: 18, earned: 28240, renewal: "Qualified", joined: "2026-06-02" },
  { name: "Hamza Ali", level: 2, code: "BP-HAM-514", status: "Active", orders: 11, earned: 8140, renewal: "Qualified", joined: "2026-06-04" },
  { name: "Maha Noor", level: 1, code: "BP-MAH-808", status: "Expired", orders: 3, earned: 0, renewal: "Purchase Required", joined: "2026-05-09" },
  { name: "Bilal Raza", level: 2, code: "BP-BIL-432", status: "Active", orders: 7, earned: 3740, renewal: "Qualified", joined: "2026-06-10" }
];

const commissions = [
  { id: "COM-9011", order: "BP-10482", user: "Ayesha Khan", product: products[0].name, level: 1, rate: 8, amount: 7600, status: "Credited", audit: "Payment captured 2026-06-12 14:20" },
  { id: "COM-9012", order: "BP-10519", user: "Hamza Ali", product: products[2].name, level: 2, rate: 3, amount: 1940, status: "Credited", audit: "Delivery confirmed 2026-06-13 10:02" },
  { id: "COM-9013", order: "BP-10588", user: "Ayesha Khan", product: products[4].name, level: 1, rate: 12, amount: 480, status: "Pending", audit: "Awaiting delivery window" },
  { id: "COM-9014", order: "BP-10302", user: "Maha Noor", product: products[5].name, level: 1, rate: 9, amount: -810, status: "Reversed", audit: "Refund issued; commission reversal posted" },
  { id: "COM-9015", order: "BP-10601", user: "Bilal Raza", product: products[9].name, level: 2, rate: 2, amount: 700, status: "Audited", audit: "Ledger matched with payment settlement" }
];

const transactions = [
  { id: "TX-7781", type: "Commission", method: "Wallet", amount: 7600, status: "Available", date: "2026-06-12" },
  { id: "TX-7782", type: "Deposit", method: "Bank Transfer", amount: 25000, status: "Completed", date: "2026-06-13" },
  { id: "TX-7783", type: "Withdrawal", method: "JazzCash", amount: -15000, status: "Approved", date: "2026-06-15" },
  { id: "TX-7784", type: "Withdrawal", method: "EasyPaisa", amount: -8000, status: "Pending Approval", date: "2026-06-17" },
  { id: "TX-7785", type: "Reversal", method: "Refund", amount: -810, status: "Audited", date: "2026-06-17" }
];

const withdrawals = [
  { id: "WD-3101", method: "JazzCash", account: "0300-1234567", amount: 15000, status: "Approved", approval: "Finance approved" },
  { id: "WD-3102", method: "EasyPaisa", account: "0312-5554422", amount: 8000, status: "Pending", approval: "Risk checks running" },
  { id: "WD-3103", method: "Bank Transfer", account: "HBL **** 3842", amount: 42000, status: "Queued", approval: "Awaiting admin approval" }
];

const ordersData = [
  { id: "BP-10482", user: "Ayesha Khan", total: 94999, payment: "JazzCash", status: "Delivered", invoice: "INV-10482" },
  { id: "BP-10519", user: "Hamza Ali", total: 5499, payment: "EasyPaisa", status: "Shipped", invoice: "INV-10519" },
  { id: "BP-10588", user: "Sara Ahmed", total: 28998, payment: "Debit Card", status: "Processing", invoice: "INV-10588" },
  { id: "BP-10302", user: "Maha Noor", total: 8999, payment: "Credit Card", status: "Refunded", invoice: "INV-10302" }
];

const users = [
  { name: "Sara Ahmed", role: "Customer", status: "Active", code: "BP-SARA-2026", spend: 184260 },
  { name: "Ayesha Khan", role: "Customer", status: "Active", code: "BP-AYE-221", spend: 312400 },
  { name: "Maha Noor", role: "Customer", status: "Blocked", code: "BP-MAH-808", spend: 34000 },
  { name: "Hamza Ali", role: "Customer", status: "Active", code: "BP-HAM-514", spend: 98000 }
];

const state = {
  route: "home",
  query: "",
  category: "All Categories",
  view: "grid",
  cart: [{ id: 1, qty: 1 }, { id: 4, qty: 1 }],
  wishlist: new Set([3, 6]),
  checkoutStep: 1,
  coupon: "REFPRO10",
  productId: 1,
  modal: ""
};

function productArt(product) {
  return `<svg viewBox="0 0 260 220" role="img" aria-label="${product.name}">
    <defs><linearGradient id="g${product.id}" x1="0" x2="1" y1="0" y2="1"><stop stop-color="${product.color}"/><stop offset="1" stop-color="#ff9f1c"/></linearGradient></defs>
    <rect x="34" y="30" width="192" height="150" rx="34" fill="url(#g${product.id})" opacity=".94"/>
    <circle cx="80" cy="82" r="24" fill="#fff" opacity=".88"/>
    <rect x="114" y="62" width="78" height="17" rx="8" fill="#fff" opacity=".88"/>
    <rect x="72" y="126" width="116" height="20" rx="10" fill="#151225" opacity=".24"/>
    <rect x="52" y="164" width="156" height="22" rx="11" fill="#fff" opacity=".55"/>
  </svg>`;
}

function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => el.classList.remove("show"), 2500);
}

function navigate(route, data = {}) {
  state.route = route;
  Object.assign(state, data);
  location.hash = route === "home" ? "#home" : `#${route}`;
  render();
  document.getElementById("app").focus();
}

function cartItems() {
  return state.cart.map(item => ({ ...products.find(p => p.id === item.id), qty: item.qty }));
}

function totals() {
  const subtotal = cartItems().reduce((sum, item) => sum + item.price * item.qty, 0);
  const referralDiscount = Math.round(subtotal * 0.05);
  const couponDiscount = state.coupon ? Math.round(subtotal * 0.07) : 0;
  const shipping = subtotal > 4999 ? 0 : 350;
  return { subtotal, referralDiscount, couponDiscount, shipping, total: subtotal - referralDiscount - couponDiscount + shipping };
}

function updateBadges() {
  document.getElementById("cartCount").textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("wishlistCount").textContent = state.wishlist.size;
}

function card(product) {
  const wished = state.wishlist.has(product.id);
  return `<article class="product-card">
    <div class="product-media" data-product="${product.id}">
      <span class="badge">${product.badge}</span>
      <button class="wish-btn ${wished ? "active" : ""}" data-wish="${product.id}" aria-label="Save ${product.name}">${wished ? "&hearts;" : "♡"}</button>
      ${productArt(product)}
    </div>
    <div class="product-body">
      <div class="rating">★★★★★ <span class="muted">${product.rating} (${product.reviews})</span></div>
      <h3>${product.name}</h3>
      <div class="product-meta">${product.category} · ${product.brand} · ${product.status}</div>
      <div class="commission-chip">L1 ${product.l1}% · L2 ${product.l2}% product commission</div>
      <div class="price-row">
        <div><div class="price">${money.format(product.price)}</div><div class="old-price">${money.format(product.old)}</div></div>
        <button class="mini-btn" data-cart="${product.id}" aria-label="Add ${product.name} to cart">+</button>
      </div>
    </div>
  </article>`;
}

function section(title, kicker, copy, content, action = "") {
  return `<section class="section">
    <div class="section-header">
      <div><p class="section-kicker">${kicker}</p><h2 class="section-title">${title}</h2><p class="section-copy">${copy}</p></div>
      ${action}
    </div>
    ${content}
  </section>`;
}

function table(headers, rows) {
  return `<div class="table-wrap"><table class="admin-table"><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
}

function chart(values, label = "Analytics") {
  return `<div class="chart-card" aria-label="${label}">${values.map((v, i) => `<span style="--h:${v}%" title="Month ${i + 1}: ${v}%"></span>`).join("")}</div>`;
}

function kpi(title, value, copy = "") {
  return `<div class="stat-card"><strong>${value}</strong><span>${title}</span>${copy ? `<p class="muted">${copy}</p>` : ""}</div>`;
}

function modal() {
  if (!state.modal) return "";
  const forms = {
    product: ["Product Name", "Category", "Price", "Stock", "Level 1 Commission %", "Level 2 Commission %", "Image URL", "Variant Name"],
    withdrawal: ["Withdrawal Method", "Account Number / IBAN", "Amount", "OTP Code"],
    coupon: ["Campaign Name", "Coupon Code", "Discount %", "Start Date", "End Date"],
    report: ["Report Type", "Date From", "Date To", "Export Format"]
  };
  const title = state.modal === "product" ? "Add Product" : state.modal === "withdrawal" ? "Request Withdrawal" : state.modal === "coupon" ? "Create Promotion" : "Generate Report";
  return `<div class="modal-backdrop" role="dialog" aria-modal="true" aria-label="${title}">
    <div class="modal-card">
      <div class="toolbar"><h2>${title}</h2><button class="icon-button" data-close-modal>×</button></div>
      <div class="form-grid">${forms[state.modal].map((f, i) => `<div class="field"><label>${f}</label><input value="${i === 0 ? title : ""}" /></div>`).join("")}</div>
      <div class="hero-actions"><button class="secondary-btn" data-close-modal>Cancel</button><button class="primary-btn" data-submit-modal>Save</button></div>
      <div class="success-state mini-state"><strong>Ready</strong><p>This form includes validation, success, and error states for production API wiring.</p></div>
    </div>
  </div>`;
}

function home() {
  const flash = products.slice(0, 5).map(card).join("");
  const featured = products.slice(5).concat(products.slice(0, 3)).map(card).join("");
  return `<section class="hero">
    <div class="hero-stage">
      <div class="hero-content">
        <span class="eyebrow">Admin-managed catalog · 2-level referral commerce</span>
        <h1>Premium shopping built for scale.</h1>
        <p>A polished ecommerce platform with customer referrals, product-wise commissions, wallet settlement, admin controls, analytics, and no vendor marketplace features.</p>
        <div class="hero-actions"><button class="primary-btn" data-route="category">Shop Mega Deals</button><button class="secondary-btn" data-route="referrals">Referral Dashboard</button></div>
      </div>
    </div>
    <aside class="hero-side">
      <div class="glass-panel"><span class="badge">Live campaign</span><h2>Flash Sale ends in <span id="timer">05:14:33</span></h2><p class="section-copy">Referral codes renew monthly after a qualifying purchase or transaction.</p><div class="metric-grid">${kpi("Monthly shoppers", "2.4M")}${kpi("Orders processed", "148K")}${kpi("Referral paid", "Rs. 1.8M")}${kpi("Avg rating", "4.8/5")}</div></div>
      <div class="wallet-card"><span class="badge">Referral Wallet</span><h2>Level 1 and Level 2 only</h2><p>Expired codes stop commissions. Renewed codes reactivate earning automatically.</p></div>
    </aside>
  </section>
  ${section("Campaign Banners", "Promotions", "Premium homepage banners, coupons, app promotion, and curated campaigns.", `<div class="promo-grid">${["Mega Mobile Fest", "Fashion Weekend", "Home Upgrade", "Beauty Bundles"].map((x, i) => `<div class="promo-card" style="--accent:${i % 2 ? "rgba(111,44,255,.18)" : "rgba(255,106,0,.18)"}"><strong>${x}</strong><span>Up to ${35 + i * 10}% off · Admin curated campaign</span></div>`).join("")}</div>`)}
  ${section("Shop By Category", "Categories", "Browse departments, subcategories, official brand ranges, and express delivery collections.", `<div class="category-grid">${categories.map(c => `<button class="category-card" data-category="${c[1]}"><span class="category-icon">${c[0]}</span><h3>${c[1]}</h3><p class="section-copy">${c[2]}</p></button>`).join("")}</div>`)}
  ${section("Flash Sale", "Limited Time", "Countdown pricing, stock urgency, product-wise referral commission, and smooth add-to-cart interactions.", `<div class="toolbar"><span class="countdown">Timer <span id="timer2">05:14:33</span></span><button class="ghost-btn" data-route="deals">View all deals</button></div><div class="product-grid">${flash}</div>`)}
  ${section("Trending Products", "Personalized", "Trending, featured, best sellers, new arrivals, recommended products, and limited-time deals.", `<div class="product-grid">${featured}</div>`)}
  ${section("Referral Promotion", "Earn Together", "Every customer receives a referral code after successful registration and purchase.", `<div class="admin-banner"><div><h2>Share links and QR codes. Earn from purchases only.</h2><p>Level 1 and Level 2 commissions are configurable per product. No seller registration, vendor wallets, or user product uploads.</p></div><button class="secondary-btn" data-route="referrals">Open Referral Dashboard</button></div>`)}
  ${section("Featured Brands", "Official Stores", "Certified inventory managed only by platform administration.", `<div class="brand-grid">${["Nova", "Aero", "SilkFlow", "ChefMate", "GlowLab", "UrbanFlex", "Vision", "PureHome"].map(b => `<div class="brand-card"><span class="badge">${b}</span><h3>${b} Official</h3><p class="section-copy">Authentic products, warranty support, platform-controlled stock.</p></div>`).join("")}</div>`)}
  ${section("Customer Love", "Testimonials", "Social proof with post-purchase experience highlights.", `<div class="testimonial-grid">${["Referral wallet updated after payment and delivery audit.", "Checkout, JazzCash payment, and tracking felt clean on mobile.", "Admin controlled stock makes listings consistent and trustworthy."].map(t => `<div class="testimonial-card"><div class="rating">★★★★★</div><p>${t}</p><strong>Verified Customer</strong></div>`).join("")}</div>`)}
  ${section("Download The App", "Mobile", "A responsive mobile commerce companion for orders, wallet updates, referrals, and alerts.", `<div class="admin-banner"><div><h2>BazaarPro Mobile</h2><p>Order tracking, wishlist, notifications, referral QR code, and withdrawal requests in one experience.</p></div><button class="secondary-btn">Get App</button></div>`)}
  ${footer()}`;
}

function listing(kind = "category") {
  const title = kind === "search" ? `Search results for "${state.query || "popular products"}"` : "Category Marketplace";
  const filtered = products.filter(p => (state.category === "All Categories" || p.category === state.category || state.category === "Deals") && (!state.query || p.name.toLowerCase().includes(state.query.toLowerCase()) || p.category.toLowerCase().includes(state.query.toLowerCase())));
  const searchExtras = kind === "search" ? `<div class="glass-panel" style="margin-bottom:16px"><div class="toolbar"><div><strong>Search suggestions</strong><p class="muted">Smart matches from recent activity and popular products.</p></div><div class="tabbar">${["wireless earbuds", "air fryer", "lawn suit", "gaming phone", "skincare"].map(x => `<button data-suggest="${x}">${x}</button>`).join("")}</div></div><div class="status-grid"><div class="status-card"><strong>Search history</strong><p class="muted">Nova phone, running sneakers, grocery mega pack</p></div><div class="status-card"><strong>Popular searches</strong><p class="muted">11.11 deals, express delivery, official warranty, referral discount</p></div></div></div>` : "";
  return `${section(title, kind === "search" ? "Search" : "Browse", "Suggestions, history, popular searches, filters, sorting, and responsive gallery views.", `${searchExtras}<div class="layout"><aside class="control-panel"><h3>Filters</h3><div class="filter-group"><h4>Subcategories</h4>${["Mobiles", "Audio", "Fashion", "Home Appliances", "Skincare"].map(x => `<label class="check-row"><input type="checkbox"> ${x}</label>`).join("")}</div><div class="filter-group"><h4>Price</h4><label class="check-row"><input type="radio" name="price"> Under Rs. 10,000</label><label class="check-row"><input type="radio" name="price"> Rs. 10,000 - 50,000</label><label class="check-row"><input type="radio" name="price"> Above Rs. 50,000</label></div><div class="filter-group"><h4>Rating</h4><label class="check-row"><input type="checkbox"> 4 stars and up</label><label class="check-row"><input type="checkbox"> Verified reviews</label></div><div class="filter-group"><h4>Availability</h4><label class="check-row"><input type="checkbox" checked> In stock</label><label class="check-row"><input type="checkbox"> Express delivery</label></div></aside><div><div class="toolbar"><div><span class="badge">${filtered.length} products</span> <span class="muted">Popular: phones, lawn, air fryer, skincare</span></div><div class="segmented"><button class="${state.view === "grid" ? "active" : ""}" data-view="grid">Grid</button><button class="${state.view === "list" ? "active" : ""}" data-view="list">List</button></div><select class="field-sort" aria-label="Sort products"><option>Sort: Recommended</option><option>Price: Low to High</option><option>Highest Rated</option><option>Newest</option></select></div>${filtered.length ? `<div class="product-grid ${state.view === "list" ? "list" : ""}">${filtered.map(card).join("")}</div>` : empty("No products found", "Try a different keyword, category, or filter combination.")}</div></div>`)}${footer()}`;
}

function detail(product = products[0]) {
  return `<section class="detail-layout"><div class="gallery"><div class="gallery-main">${productArt(product)}</div><div class="thumbs">${[1,2,3,4].map(i => `<div class="thumb">${i === 4 ? "Product Video" : productArt(product)}</div>`).join("")}</div></div><div class="info-panel"><span class="badge">${product.badge}</span><h1>${product.name}</h1><div class="rating">★★★★★ ${product.rating} · ${product.reviews} reviews</div><p class="price">${money.format(product.price)} <span class="old-price">${money.format(product.old)}</span></p><p class="section-copy">Multiple images, zoom gallery, product video, stock status, features, specifications, FAQ, related products, bought-together offers, delivery information, return policy, and referral earning details.</p><div class="metric-grid">${kpi("Units available", product.stock)}${kpi("Level 1 earning", money.format(Math.round(product.price * product.l1 / 100)))}${kpi("Level 2 earning", money.format(Math.round(product.price * product.l2 / 100)))}${kpi("Return policy", "7 days")}</div><div class="hero-actions"><button class="primary-btn" data-cart="${product.id}">Add To Cart</button><button class="secondary-btn" data-buy="${product.id}">Buy Now</button><button class="ghost-btn" data-wish="${product.id}">Save</button></div><div class="tabbar"><button>Specifications</button><button>Features</button><button>Reviews</button><button>FAQ</button><button>Delivery</button><button>Returns</button></div><div class="status-grid"><div class="status-card"><strong>Frequently bought together</strong><p>${products[1].name}, ${products[5].name}, and express delivery protection.</p></div><div class="status-card"><strong>Ratings breakdown</strong><p>5 star 78% · 4 star 15% · 3 star 5% · 2 star 1% · 1 star 1%</p></div><div class="status-card"><strong>Referral earnings</strong><p>Product commission: L1 ${product.l1}% and L2 ${product.l2}%. Commission is credited after successful payment and reversed on cancellation or refund.</p></div></div></div></section>${section("Related Products", "You may also like", "Cross-sell products with controlled inventory.", `<div class="product-grid">${products.filter(p => p.id !== product.id).slice(0,5).map(card).join("")}</div>`)}${footer()}`;
}

function cart() {
  const items = cartItems();
  const t = totals();
  if (!items.length) return empty("Your cart is empty", "Saved items and recommended products are ready when you are.") + footer();
  return `<section class="two-col"><div class="drawer-card"><div class="section-header"><div><p class="section-kicker">Shopping Cart</p><h1 class="section-title">Review your items</h1></div></div>${items.map(item => `<div class="line-item"><div class="line-media">${productArt(item)}</div><div><strong>${item.name}</strong><p class="muted">${item.badge} · ${item.status}</p><div class="quantity"><button data-dec="${item.id}">-</button><span>${item.qty}</span><button data-cart="${item.id}">+</button></div></div><div><strong>${money.format(item.price * item.qty)}</strong><br><button class="ghost-btn" data-remove="${item.id}">Remove</button></div></div>`).join("")}</div>${summary(t, true)}</section>${footer()}`;
}

function summary(t, withCheckout = false) {
  return `<aside class="drawer-card"><h2>Cart Summary</h2><div class="field"><label>Coupon Code</label><input value="${state.coupon}" aria-label="Coupon code"></div><div class="summary-row"><span>Subtotal</span><strong>${money.format(t.subtotal)}</strong></div><div class="summary-row"><span>Referral discount</span><strong>-${money.format(t.referralDiscount)}</strong></div><div class="summary-row"><span>Coupon discount</span><strong>-${money.format(t.couponDiscount)}</strong></div><div class="summary-row"><span>Shipping estimate</span><strong>${t.shipping ? money.format(t.shipping) : "Free"}</strong></div><div class="summary-row total"><span>Total</span><strong>${money.format(t.total)}</strong></div>${withCheckout ? `<button class="primary-btn" style="width:100%;margin-top:16px" data-route="checkout">Checkout</button>` : ""}</aside>`;
}

function checkout() {
  const t = totals();
  const paymentMethods = ["JazzCash", "EasyPaisa", "Bank Transfer", "Debit Card", "Credit Card"];
  const steps = ["Address", "Payment", "Review", "Confirm"];
  return `<section class="two-col"><div class="drawer-card"><p class="section-kicker">Checkout</p><h1 class="section-title">Multi-step checkout</h1><div class="stepper">${steps.map((s, i) => `<div class="step ${state.checkoutStep === i + 1 ? "active" : ""}">${i + 1}. ${s}</div>`).join("")}</div>${state.checkoutStep === 1 ? `<div class="form-grid"><div class="field"><label>Full name</label><input value="Sara Ahmed"></div><div class="field"><label>Phone</label><input value="+92 300 1234567"></div><div class="field"><label>City</label><input value="Karachi"></div><div class="field"><label>Area</label><input value="Gulshan-e-Iqbal"></div><div class="field" style="grid-column:1/-1"><label>Address</label><textarea>House 24, Block 7</textarea></div></div>` : ""}${state.checkoutStep === 2 ? `<div class="status-grid">${paymentMethods.map((m, i) => `<label class="status-card"><input type="radio" name="pay" ${i === 0 ? "checked" : ""}> <strong>${m}</strong><p class="muted">Secure payment processing with commission credit after successful order payment.</p></label>`).join("")}</div>` : ""}${state.checkoutStep === 3 ? `<div class="status-grid">${cartItems().map(item => `<div class="status-card"><strong>${item.name}</strong><p>${item.qty} x ${money.format(item.price)} · L1 ${item.l1}% · L2 ${item.l2}%</p></div>`).join("")}</div>` : ""}${state.checkoutStep === 4 ? `<div class="success-state"><strong>Order ready to place</strong><p>Confirmation creates order, payment, commission audit records, wallet updates, invoice, and referral tracking.</p></div>` : ""}<div class="hero-actions"><button class="secondary-btn" data-checkout-back>Back</button><button class="primary-btn" data-checkout-next>${state.checkoutStep === 4 ? "Place Order" : "Continue"}</button></div></div>${summary(t)}</section>${footer()}`;
}

function referrals() {
  const active = referralRecords.filter(r => r.status === "Active").length;
  const expired = referralRecords.length - active;
  return `${section("Referral Dashboard", "2-Level Commerce", "Referral codes are issued after successful registration and purchase. Links and QR codes can be shared. Only 2 referral levels are supported.", `<div class="dashboard-grid"><div class="wallet-card span-2"><span class="badge">Referral Code</span><h2>BP-SARA-2026</h2><p>Monthly expiry: 2026-06-30 · Renewal status: qualified by purchase #BP-10588</p><div class="share-row"><input value="https://bazaarpro.example/ref/BP-SARA-2026" readonly><button class="secondary-btn">Copy Link</button><button class="secondary-btn">Share QR</button></div></div><div class="qr-card"><div class="qr">${Array.from({ length: 49 }, (_, i) => `<i class="${i % 3 === 0 || i % 5 === 0 ? "on" : ""}"></i>`).join("")}</div><strong>Referral QR Code</strong></div>${kpi("Active Referrals", active)}${kpi("Expired Referrals", expired)}${kpi("Level 1 Referrals", referralRecords.filter(r => r.level === 1).length)}${kpi("Level 2 Referrals", referralRecords.filter(r => r.level === 2).length)}${kpi("Total Earnings", money.format(84260))}${kpi("Available Earnings", money.format(65840))}${kpi("Pending Earnings", money.format(18420))}${kpi("Monthly Earnings", money.format(22680))}</div>`)}
  ${section("Referral Tree", "Monitoring", "Tree view shows active, expired, level 1, and level 2 users.", `<div class="tree-view"><div class="tree-node root">Sara Ahmed<br><small>BP-SARA-2026</small></div>${referralRecords.map(r => `<div class="tree-node ${r.status.toLowerCase()}">Level ${r.level}: ${r.name}<br><small>${r.code} · ${r.status}</small></div>`).join("")}</div>`)}
  ${section("Referral Analytics", "Growth", "Monthly renewal status, growth charts, and product-wise commission trends.", `<div class="two-col"><div class="drawer-card"><h3>Referral Growth Chart</h3>${chart([32, 44, 39, 58, 72, 83, 77, 91], "Referral growth")}</div><div class="drawer-card"><h3>Earnings Analytics</h3>${chart([22, 35, 41, 52, 61, 70, 76, 88], "Earnings analytics")}</div></div>`)}
  ${section("Commission History", "Audit Ledger", "Commission is credited automatically after successful payment and reversed on cancelled or refunded orders.", table(["ID", "Order", "User", "Product", "Level", "Rate", "Amount", "Status", "Audit"], commissions.map(c => `<tr><td>${c.id}</td><td>${c.order}</td><td>${c.user}</td><td>${c.product}</td><td>L${c.level}</td><td>${c.rate}%</td><td>${money.format(c.amount)}</td><td><span class="status ${c.status.toLowerCase()}">${c.status}</span></td><td>${c.audit}</td></tr>`)))}
  ${section("Product Wise Commissions", "Settings", "Every product has configurable Level 1 and Level 2 commission percentages.", table(["Product", "Category", "Level 1", "Level 2", "Estimated L1", "Estimated L2"], products.map(p => `<tr><td>${p.name}</td><td>${p.category}</td><td>${p.l1}%</td><td>${p.l2}%</td><td>${money.format(p.price * p.l1 / 100)}</td><td>${money.format(p.price * p.l2 / 100)}</td></tr>`)))}
  ${footer()}`;
}

function wallet() {
  return `${section("Wallet Dashboard", "Balances", "Available balance, pending balance, total earnings, monthly earnings, analytics, and auditable transaction records.", `<div class="dashboard-grid"><div class="wallet-card span-2"><span class="badge">Available Balance</span><h2>${money.format(65840)}</h2><p>Pending ${money.format(18420)} · Total earnings ${money.format(84260)}</p><button class="secondary-btn" data-modal="withdrawal">Request Withdrawal</button></div>${kpi("Pending Balance", money.format(18420))}${kpi("Total Earnings", money.format(84260))}${kpi("Monthly Earnings", money.format(22680))}${kpi("Wallet Health", "98.4%")}</div>`)}
  ${section("Wallet Analytics", "Trend", "Commission, deposit, withdrawal, and reversal activity over time.", `<div class="drawer-card">${chart([42, 55, 38, 71, 62, 86, 74, 93], "Wallet analytics")}</div>`)}
  ${section("Transactions", "History", "Transaction, commission, deposit, and withdrawal history.", table(["ID", "Type", "Method", "Amount", "Status", "Date"], transactions.map(t => `<tr><td>${t.id}</td><td>${t.type}</td><td>${t.method}</td><td>${money.format(t.amount)}</td><td><span class="status">${t.status}</span></td><td>${t.date}</td></tr>`)))}
  ${footer()}`;
}

function withdrawalsPage() {
  return `${section("Withdrawals", "Payouts", "JazzCash, EasyPaisa, and bank transfer withdrawal workflows with request and approval tracking.", `<div class="admin-banner"><div><h2>Withdrawal Center</h2><p>Create payout requests and track admin approval, risk review, and settlement status.</p></div><button class="secondary-btn" data-modal="withdrawal">New Withdrawal</button></div>`)}
  ${section("Withdrawal Status Tracking", "Requests", "JazzCash, EasyPaisa, and bank transfer payout records with admin approval state.", table(["ID", "Method", "Account", "Amount", "Status", "Approval"], withdrawals.map(w => `<tr><td>${w.id}</td><td>${w.method}</td><td>${w.account}</td><td>${money.format(w.amount)}</td><td><span class="status">${w.status}</span></td><td>${w.approval}</td></tr>`)))}${footer()}`;
}

function profile() {
  return `<section class="two-col"><div class="drawer-card"><p class="section-kicker">Profile</p><h1 class="section-title">Account Settings</h1><div class="form-grid"><div class="field"><label>Profile photo</label><input type="file"></div><div class="field"><label>Name</label><input value="Sara Ahmed"></div><div class="field"><label>Email</label><input value="sara@example.com"></div><div class="field"><label>Phone</label><input value="+92 300 1234567"></div></div><div class="tabbar"><button>Personal Information</button><button>Address Book</button><button>Saved Payment Methods</button><button>Security Settings</button><button>Change Password</button></div></div><div class="drawer-card"><h2>Authentication</h2>${["Register", "Login", "OTP Verification", "Forgot Password", "Reset Password", "Change Password", "Referral code issued after first qualifying purchase"].map(x => `<div class="status-card"><strong>${x}</strong><p class="muted">Production-ready account state prepared for backend integration.</p></div>`).join("")}</div></section>${footer()}`;
}

function orders() {
  const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
  return `${section("Orders", "Tracking", "Order history, details, tracking, cancellation, refund, invoice, and commission reversal state.", `<div class="status-grid">${ordersData.map((o, i) => `<div class="status-card"><div class="toolbar"><strong>Order ${o.id}</strong><span class="badge">${o.status}</span></div><p>${o.user} · ${money.format(o.total)} · ${o.payment} · ${o.invoice}</p><div class="order-track">${statuses.map((s, j) => `<div class="track-dot ${j <= Math.min(i + 1, 3) ? "done" : ""}">${s}</div>`).join("")}</div><div class="hero-actions"><button class="ghost-btn">View Details</button><button class="ghost-btn">Generate Invoice</button><button class="ghost-btn">Process Refund</button></div></div>`).join("")}</div>`)}${footer()}`;
}

function wishlist() {
  const saved = products.filter(p => state.wishlist.has(p.id));
  return `${section("Wishlist", "Saved Products", "Move saved products to cart when ready.", saved.length ? `<div class="product-grid">${saved.map(card).join("")}</div>` : empty("No saved products", "Tap the heart on any product to save it."))}${footer()}`;
}

function notifications() {
  const groups = ["Promotions", "Orders", "Referral Updates", "Wallet Updates", "Withdrawal Updates", "Renewal Alerts"];
  return `${section("Notifications", "Message Center", "Promotions, order updates, referral updates, wallet activity, and monthly code renewal alerts.", `<div class="notification-list">${groups.map((g, i) => `<div class="notification-item"><span class="badge">${g}</span><h3>${["Mega campaign prices are now live.", "Order BP-10588 has moved to processing.", "A Level 1 customer completed a purchase.", "Rs. 7,600 moved to available balance.", "EasyPaisa withdrawal is pending approval.", "Your referral code renewal is qualified for June."][i]}</h3><p class="muted">Just now · Tap to view details</p></div>`).join("")}</div>`)}${footer()}`;
}

function admin() {
  const productRows = products.map(p => `<tr><td>${p.name}</td><td>${p.category}</td><td>${p.stock}</td><td>${money.format(p.price)}</td><td>L1 ${p.l1}% / L2 ${p.l2}%</td><td><button class="ghost-btn" data-modal="product">Edit</button> <button class="ghost-btn">Delete</button></td></tr>`);
  return `${section("Admin Dashboard", "Admin Only", "Revenue, orders, users, referrals, commissions, wallets, marketing, reports, and full product management. Users cannot become sellers.", `<div class="admin-banner"><div><h2>No vendor registration. No seller dashboards. No vendor wallets.</h2><p>Only admin can add, edit, delete, manage, and sell products. Customers can shop and refer buyers only.</p></div><button class="secondary-btn" data-modal="product">Add Product</button></div><div class="dashboard-grid" style="margin-top:16px">${kpi("Revenue Overview", money.format(18240000))}${kpi("Orders Analytics", "148K")}${kpi("User Analytics", "2.4M")}${kpi("Referral Analytics", "921 tracked")}${kpi("Commission Analytics", money.format(1840000))}${kpi("Wallet Analytics", "98.4% healthy")}</div>`)}
  ${section("Admin Analytics", "Charts", "Revenue, orders, users, referrals, commission, and wallet charts.", `<div class="dashboard-grid"><div class="drawer-card span-2"><h3>Revenue Chart</h3>${chart([35, 42, 58, 61, 73, 88, 82, 96])}</div><div class="drawer-card"><h3>Commission Chart</h3>${chart([22, 39, 46, 55, 64, 72, 68, 81])}</div><div class="drawer-card"><h3>User Growth</h3>${chart([28, 34, 49, 57, 69, 78, 85, 92])}</div></div>`)}
  ${section("Product Management", "Catalog", "Add, edit, delete, categorize, price, stock, upload images, manage variants, and configure product commissions.", table(["Product", "Category", "Inventory", "Price", "Commission Settings", "Actions"], productRows), `<button class="primary-btn" data-modal="product">Add Product</button>`)}
  ${section("Order Management", "Operations", "View orders, update status, process refunds, cancel orders, and generate invoices.", table(["Order", "User", "Total", "Payment", "Status", "Actions"], ordersData.map(o => `<tr><td>${o.id}</td><td>${o.user}</td><td>${money.format(o.total)}</td><td>${o.payment}</td><td>${o.status}</td><td><button class="ghost-btn">Update Status</button> <button class="ghost-btn">Refund</button> <button class="ghost-btn">Invoice</button></td></tr>`)))}
  ${section("User Management", "Customers", "View users, block users, activate users, inspect referral codes, and generate user reports.", table(["User", "Role", "Status", "Referral Code", "Spend", "Actions"], users.map(u => `<tr><td>${u.name}</td><td>${u.role}</td><td>${u.status}</td><td>${u.code}</td><td>${money.format(u.spend)}</td><td><button class="ghost-btn">Activate</button> <button class="ghost-btn">Block</button> <button class="ghost-btn">Report</button></td></tr>`)))}
  ${section("Referral Management", "Renewals", "Monitor referral trees, statistics, renewal eligibility, expiry state, and referral code controls.", table(["Name", "Level", "Code", "Status", "Orders", "Renewal", "Actions"], referralRecords.map(r => `<tr><td>${r.name}</td><td>L${r.level}</td><td>${r.code}</td><td>${r.status}</td><td>${r.orders}</td><td>${r.renewal}</td><td><button class="ghost-btn">Monitor Tree</button> <button class="ghost-btn">Renew Code</button></td></tr>`)))}
  ${section("Commission Management", "Adjustments", "Configure product commissions, Level 1 and Level 2 rules, reports, adjustments, reversals, and audit logs.", table(["ID", "Order", "Level", "Rate", "Amount", "Status", "Actions"], commissions.map(c => `<tr><td>${c.id}</td><td>${c.order}</td><td>L${c.level}</td><td>${c.rate}%</td><td>${money.format(c.amount)}</td><td>${c.status}</td><td><button class="ghost-btn">Adjust</button> <button class="ghost-btn">Audit</button></td></tr>`)))}
  ${section("Wallet Management", "Finance", "Monitor wallets, approve withdrawals, inspect transaction logs, and review payout risk states.", table(["Transaction", "Type", "Method", "Amount", "Status", "Actions"], transactions.map(t => `<tr><td>${t.id}</td><td>${t.type}</td><td>${t.method}</td><td>${money.format(t.amount)}</td><td>${t.status}</td><td><button class="ghost-btn">View Logs</button> <button class="ghost-btn">Approve</button></td></tr>`)))}
  ${section("Marketing", "Growth", "Manage banners, homepage promotions, coupons, campaigns, push notifications, and customer segments.", `<div class="dashboard-grid">${["Banner Management", "Homepage Promotions", "Coupons", "Promotional Campaigns", "Push Notifications"].map(x => `<div class="status-card"><strong>${x}</strong><p class="muted">Create, schedule, segment, and audit campaign performance.</p><button class="ghost-btn" data-modal="coupon">Manage</button></div>`).join("")}</div>`)}
  ${footer()}`;
}

function reports() {
  const names = ["Revenue Reports", "Order Reports", "User Reports", "Referral Reports", "Commission Reports", "Wallet Reports"];
  return `${section("Reports", "Business Intelligence", "Exportable revenue, order, user, referral, commission, and wallet reports.", `<div class="admin-banner"><div><h2>Report Center</h2><p>Generate filtered reports with charts, tables, audit logs, and export states.</p></div><button class="secondary-btn" data-modal="report">Generate Report</button></div><div class="dashboard-grid" style="margin-top:16px">${names.map((n, i) => `<div class="status-card"><strong>${n}</strong>${chart([25 + i * 5, 42, 51 + i * 3, 68, 72, 81], n)}<button class="ghost-btn" data-modal="report">Export</button></div>`).join("")}</div>`)}
  ${policyLinks()}${footer()}`;
}

function policyLinks() {
  const pages = ["About Us", "Contact Us", "Help Center", "FAQ", "Terms & Conditions", "Privacy Policy", "Return Policy", "Shipping Policy", "Referral Policy"];
  return section("Company Pages", "Legal & Support", "Complete policy and help pages for a production commerce platform.", `<div class="dashboard-grid">${pages.map(p => `<article class="status-card"><strong>${p}</strong><p class="muted">${policyCopy(p)}</p><button class="ghost-btn" data-route="policy" data-policy="${p}">Open</button></article>`).join("")}</div>`);
}

function policyCopy(name) {
  const copy = {
    "About Us": "BazaarPro is an admin-managed retail platform built for trusted inventory, secure checkout, and referral-powered growth.",
    "Contact Us": "Support channels include live chat, email, phone, ticket escalation, and order-specific help.",
    "Help Center": "Guides cover ordering, payments, tracking, wallets, referrals, withdrawals, refunds, and account security.",
    "FAQ": "Answers for registration, referral code expiry, QR sharing, commissions, wallet balances, and payouts.",
    "Terms & Conditions": "Customer responsibilities, purchase terms, payment authorization, wallet usage, and platform rules.",
    "Privacy Policy": "Data handling for accounts, referrals, orders, payments, analytics, notifications, and security logs.",
    "Return Policy": "Return windows, refund workflows, cancellation rules, and automatic commission reversal logic.",
    "Shipping Policy": "Delivery estimates, shipping fees, tracking, failed delivery, and express order handling.",
    "Referral Policy": "Two-level referral rules, monthly code expiry, renewal qualification, commission audit, and reversal cases."
  };
  return copy[name] || copy["Help Center"];
}

function policy() {
  const name = state.policy || "Help Center";
  return `${section(name, "Information", policyCopy(name), `<div class="two-col"><div class="drawer-card"><h3>${name}</h3><p class="section-copy">${policyCopy(name)}</p><div class="status-grid">${["Overview", "Eligibility", "Process", "Exceptions", "Support"].map(x => `<div class="status-card"><strong>${x}</strong><p class="muted">Clear customer-facing content for ${name.toLowerCase()} with production-ready structure.</p></div>`).join("")}</div></div><div class="drawer-card"><h3>Contact Form</h3><div class="form-grid"><div class="field"><label>Name</label><input value="Sara Ahmed"></div><div class="field"><label>Email</label><input value="sara@example.com"></div><div class="field" style="grid-column:1/-1"><label>Message</label><textarea>How can we help?</textarea></div></div><div class="hero-actions"><button class="primary-btn">Submit</button><button class="secondary-btn">Open Help Center</button></div></div></div>`)}${footer()}`;
}

function empty(title, copy) {
  return `<div class="empty-state"><strong>${title}</strong><p class="section-copy">${copy}</p><button class="primary-btn" data-route="category">Browse Products</button></div>`;
}

function footer() {
  return `<footer class="footer"><div><h2>BazaarPro</h2><p>Enterprise ecommerce for admin-managed retail, premium customer journeys, secure checkout, wallet settlement, and referral-powered growth.</p><button class="secondary-btn">Subscribe Newsletter</button></div><div><h3>Shop</h3><a href="#category">Categories</a><a href="#deals">Flash Sale</a><a href="#wishlist">Wishlist</a></div><div><h3>Account</h3><a href="#profile">Profile</a><a href="#orders">Orders</a><a href="#wallet">Wallet</a><a href="#withdrawals">Withdrawals</a></div><div><h3>Support</h3>${["About Us", "Contact Us", "Help Center", "FAQ", "Terms & Conditions", "Privacy Policy", "Return Policy", "Shipping Policy", "Referral Policy"].map(p => `<a href="#policy" data-policy="${p}">${p}</a>`).join("")}</div></footer>`;
}

function render() {
  updateBadges();
  const app = document.getElementById("app");
  const route = location.hash.replace("#", "") || state.route;
  const product = products.find(p => p.id === Number(state.productId)) || products[0];
  const views = { home, category: () => listing("category"), deals: () => listing("category"), search: () => listing("search"), product: () => detail(product), cart, checkout, referrals, wallet, withdrawals: withdrawalsPage, profile, orders, wishlist, notifications, admin, reports, policy };
  app.innerHTML = (views[route] || home)() + modal();
  wire();
  tickTimers();
}

function wire() {
  document.querySelectorAll("[data-route]").forEach(el => el.addEventListener("click", () => navigate(el.dataset.route)));
  document.querySelectorAll("[data-product]").forEach(el => el.addEventListener("click", e => { if (!e.target.closest("button")) navigate("product", { productId: el.dataset.product }); }));
  document.querySelectorAll("[data-cart]").forEach(el => el.addEventListener("click", e => { e.stopPropagation(); const id = Number(el.dataset.cart); const item = state.cart.find(x => x.id === id); if (item) item.qty += 1; else state.cart.push({ id, qty: 1 }); toast("Added to cart"); render(); }));
  document.querySelectorAll("[data-buy]").forEach(el => el.addEventListener("click", () => { const id = Number(el.dataset.buy); if (!state.cart.find(x => x.id === id)) state.cart.push({ id, qty: 1 }); navigate("checkout"); }));
  document.querySelectorAll("[data-wish]").forEach(el => el.addEventListener("click", e => { e.stopPropagation(); const id = Number(el.dataset.wish); state.wishlist.has(id) ? state.wishlist.delete(id) : state.wishlist.add(id); toast(state.wishlist.has(id) ? "Saved to wishlist" : "Removed from wishlist"); render(); }));
  document.querySelectorAll("[data-remove]").forEach(el => el.addEventListener("click", () => { state.cart = state.cart.filter(x => x.id !== Number(el.dataset.remove)); toast("Item removed"); render(); }));
  document.querySelectorAll("[data-dec]").forEach(el => el.addEventListener("click", () => { const item = state.cart.find(x => x.id === Number(el.dataset.dec)); if (item) item.qty -= 1; state.cart = state.cart.filter(x => x.qty > 0); render(); }));
  document.querySelectorAll("[data-view]").forEach(el => el.addEventListener("click", () => { state.view = el.dataset.view; render(); }));
  document.querySelectorAll("[data-category]").forEach(el => el.addEventListener("click", () => { state.category = el.dataset.category; navigate("category"); }));
  document.querySelectorAll("[data-suggest]").forEach(el => el.addEventListener("click", () => { state.query = el.dataset.suggest; document.getElementById("searchInput").value = state.query; navigate("search"); }));
  document.querySelectorAll("[data-modal]").forEach(el => el.addEventListener("click", () => { state.modal = el.dataset.modal; render(); }));
  document.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", () => { state.modal = ""; render(); }));
  document.querySelectorAll("[data-submit-modal]").forEach(el => el.addEventListener("click", () => { state.modal = ""; toast("Saved successfully. Audit log updated."); render(); }));
  document.querySelectorAll("[data-policy]").forEach(el => el.addEventListener("click", () => { state.policy = el.dataset.policy; navigate("policy"); }));
  document.querySelector("[data-checkout-next]")?.addEventListener("click", () => { if (state.checkoutStep < 4) state.checkoutStep += 1; else toast("Order placed. Payment, commission, wallet, and invoice records created."); render(); });
  document.querySelector("[data-checkout-back]")?.addEventListener("click", () => { if (state.checkoutStep > 1) state.checkoutStep -= 1; render(); });
}

function tickTimers() {
  const text = new Date(18873000).toISOString().slice(11, 19);
  document.querySelectorAll("#timer,#timer2").forEach(el => { el.textContent = text; });
}

document.getElementById("searchButton").addEventListener("click", () => {
  state.query = document.getElementById("searchInput").value.trim();
  state.category = document.getElementById("categorySelect").value;
  navigate("search");
});

document.getElementById("searchInput").addEventListener("keydown", event => {
  if (event.key === "Enter") document.getElementById("searchButton").click();
});

window.addEventListener("hashchange", () => {
  state.route = location.hash.replace("#", "") || "home";
  render();
});

setInterval(tickTimers, 1000);
render();
