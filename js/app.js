/* Dharsh's Cafe - Full frontend app (localStorage) */

const MENU = [
  // Starters
  { id: 1, name: 'Veg Spring Rolls (6 pcs)', price: 180, cat: 'Starters', veg: true, desc: 'Crispy vegetable spring rolls with sweet chilli sauce.', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80' },
  { id: 2, name: 'Paneer Tikka (6 pcs)', price: 260, cat: 'Starters', veg: true, desc: 'Tandoori marinated cottage cheese grilled to perfection.', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80' },
  { id: 3, name: 'Chicken Seekh Kebab (6 pcs)', price: 290, cat: 'Starters', veg: false, desc: 'Minced chicken kebabs with aromatic spices.', img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80' },
  { id: 4, name: 'French Fries (Large)', price: 150, cat: 'Starters', veg: true, desc: 'Golden crispy potato fries, lightly salted.', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80' },
  { id: 5, name: 'Loaded Nachos', price: 220, cat: 'Starters', veg: true, desc: 'Corn chips loaded with cheese, salsa and jalapeños.', img: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&q=80' },
  { id: 6, name: 'Onion Rings', price: 160, cat: 'Starters', veg: true, desc: 'Crispy battered onion rings with dip.', img: 'https://images.unsplash.com/photo-1639024473043-ed7652110770?w=400&q=80' },
  { id: 7, name: 'Chicken Popcorn', price: 240, cat: 'Starters', veg: false, desc: 'Bite-sized crispy fried chicken pieces.', img: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80' },
  { id: 8, name: 'Chilli Paneer Dry', price: 250, cat: 'Starters', veg: true, desc: 'Indo-Chinese style spicy paneer toss.', img: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80' },
  { id: 9, name: 'Honey Chilli Potato', price: 190, cat: 'Starters', veg: true, desc: 'Crispy potato fingers in honey chilli glaze.', img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80' },
  { id: 10, name: 'Garlic Bread (Cheese)', price: 170, cat: 'Starters', veg: true, desc: 'Toasted garlic bread topped with melted cheese.', img: 'https://images.unsplash.com/photo-1573140401552-3fab0b24306f?w=400&q=80' },
  // Main Course
  { id: 11, name: 'Paneer Butter Masala + 2 Roti', price: 280, cat: 'Main Course', veg: true, desc: 'Creamy tomato-based paneer curry with soft rotis.', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80' },
  { id: 12, name: 'Dal Makhani + Jeera Rice', price: 240, cat: 'Main Course', veg: true, desc: 'Slow-cooked black lentils with cumin rice.', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80' },
  { id: 13, name: 'Veg Biryani (Full)', price: 220, cat: 'Main Course', veg: true, desc: 'Fragrant basmati rice with mixed vegetables.', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80' },
  { id: 14, name: 'Chole Bhature (2 pcs)', price: 180, cat: 'Main Course', veg: true, desc: 'Spiced chickpea curry with fluffy fried bread.', img: 'https://images.unsplash.com/photo-1626132647523-406f6f972eb5?w=400&q=80' },
  { id: 15, name: 'Palak Paneer + Naan', price: 270, cat: 'Main Course', veg: true, desc: 'Spinach and cottage cheese curry with butter naan.', img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80' },
  { id: 16, name: 'Veg Thali (Unlimited style)', price: 320, cat: 'Main Course', veg: true, desc: 'Complete thali with dal, sabzi, rice, roti and sweet.', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80' },
  { id: 17, name: 'Mushroom Masala + Rice', price: 250, cat: 'Main Course', veg: true, desc: 'Rich mushroom gravy with steamed rice.', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80' },
  { id: 18, name: 'Kadhai Paneer + 2 Roti', price: 290, cat: 'Main Course', veg: true, desc: 'Paneer with bell peppers in kadhai spices.', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80' },
  { id: 19, name: 'Mix Veg Curry + Paratha', price: 210, cat: 'Main Course', veg: true, desc: 'Seasonal mixed vegetables with flaky paratha.', img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80' },
  { id: 20, name: 'Rajma Chawal Bowl', price: 190, cat: 'Main Course', veg: true, desc: 'Kidney bean curry over steamed rice.', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80' },
  // Burgers & Sandwiches
  { id: 21, name: 'Classic Veg Burger + Fries', price: 180, cat: 'Burgers & Sandwiches', veg: true, desc: 'Vegetable patty burger with crispy fries.', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
  { id: 22, name: 'Chicken Burger + Fries', price: 240, cat: 'Burgers & Sandwiches', veg: false, desc: 'Juicy chicken patty burger with fries.', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80' },
  { id: 23, name: 'Paneer Wrap', price: 200, cat: 'Burgers & Sandwiches', veg: true, desc: 'Grilled paneer in soft tortilla with veggies.', img: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80' },
  { id: 24, name: 'Chicken Shawarma Wrap', price: 230, cat: 'Burgers & Sandwiches', veg: false, desc: 'Middle-Eastern style chicken shawarma wrap.', img: 'https://images.unsplash.com/photo-1529006557810-274b0b6debb0?w=400&q=80' },
  { id: 25, name: 'Club Sandwich (Non-Veg)', price: 260, cat: 'Burgers & Sandwiches', veg: false, desc: 'Triple-decker with chicken, egg and veggies.', img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80' },
  { id: 26, name: 'Grilled Cheese Sandwich', price: 160, cat: 'Burgers & Sandwiches', veg: true, desc: 'Classic grilled sandwich with melted cheese.', img: 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=400&q=80' },
  { id: 27, name: 'Peri Peri Chicken Burger', price: 270, cat: 'Burgers & Sandwiches', veg: false, desc: 'Spicy peri-peri chicken burger.', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80' },
  { id: 28, name: 'Veggie Delight Sub', price: 190, cat: 'Burgers & Sandwiches', veg: true, desc: 'Fresh vegetable sub with house sauce.', img: 'https://images.unsplash.com/photo-1509722747041-616f39b98869?w=400&q=80' },
  // Rice & Noodles
  { id: 29, name: 'Veg Fried Rice', price: 180, cat: 'Rice & Noodles', veg: true, desc: 'Wok-tossed rice with mixed vegetables.', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80' },
  { id: 30, name: 'Chicken Fried Rice', price: 230, cat: 'Rice & Noodles', veg: false, desc: 'Classic chicken fried rice.', img: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80' },
  { id: 31, name: 'White Sauce Pasta (Veg)', price: 240, cat: 'Rice & Noodles', veg: true, desc: 'Creamy white sauce pasta with vegetables.', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80' },
  { id: 32, name: 'Red Sauce Pasta (Chicken)', price: 280, cat: 'Rice & Noodles', veg: false, desc: 'Tangy tomato sauce pasta with chicken.', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80' },
  { id: 33, name: 'Veg Hakka Noodles', price: 190, cat: 'Rice & Noodles', veg: true, desc: 'Indo-Chinese style vegetable noodles.', img: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80' },
  { id: 34, name: 'Chicken Schezwan Noodles', price: 250, cat: 'Rice & Noodles', veg: false, desc: 'Spicy schezwan noodles with chicken.', img: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80' },
];

const BESTSELLER_IDS = [4, 5, 11, 21, 2, 22];
const CATS = ['Starters', 'Main Course', 'Burgers & Sandwiches', 'Rice & Noodles'];
const CAT_ICONS = { 'Starters': '🥗', 'Main Course': '🍛', 'Burgers & Sandwiches': '🍔', 'Rice & Noodles': '🍜' };

// ── Storage helpers ──────────────────────────────────────────────────────────
function getCart() {
  try { return JSON.parse(localStorage.getItem('dc_cart') || '[]'); } catch { return []; }
}
function saveCart(c) {
  localStorage.setItem('dc_cart', JSON.stringify(c));
  updateCartBadge();
}
function getUser() {
  try { return JSON.parse(localStorage.getItem('dc_user') || 'null'); } catch { return null; }
}
function setUser(u) { localStorage.setItem('dc_user', JSON.stringify(u)); }
function getOrders() {
  try { return JSON.parse(localStorage.getItem('dc_orders') || '[]'); } catch { return []; }
}
function saveOrders(o) { localStorage.setItem('dc_orders', JSON.stringify(o)); }
function getReservations() {
  try { return JSON.parse(localStorage.getItem('dc_reservations') || '[]'); } catch { return []; }
}
function saveReservations(r) { localStorage.setItem('dc_reservations', JSON.stringify(r)); }
function getUsers() {
  try { return JSON.parse(localStorage.getItem('dc_users') || '[]'); } catch { return []; }
}
function saveUsers(u) { localStorage.setItem('dc_users', JSON.stringify(u)); }

// Seed default manager
(function seedManager() {
  const users = getUsers();
  if (!users.find(u => u.username === 'manager')) {
    users.push({ username: 'manager', password: 'manager123', name: 'Cafe Manager', role: 'manager', phone: '9876543210' });
    saveUsers(users);
  }
})();

// ── Toast ────────────────────────────────────────────────────────────────────
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.style.display = 'none'; }, 2800);
}

// ── Cart ─────────────────────────────────────────────────────────────────────
function addToCart(id, qty = 1) {
  const item = MENU.find(m => m.id === id);
  if (!item) return;
  const cart = getCart();
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty = Math.min(20, existing.qty + qty);
  else cart.push({ id, qty: Math.min(20, qty) });
  saveCart(cart);
  toast('Added ' + item.name + ' to cart');
}

function updateQty(id, qty) {
  let cart = getCart();
  if (qty < 1) cart = cart.filter(c => c.id !== id);
  else {
    const e = cart.find(c => c.id === id);
    if (e) e.qty = Math.min(20, qty);
  }
  saveCart(cart);
  if (typeof renderCartPage === 'function') renderCartPage();
}

function removeFromCart(id) {
  saveCart(getCart().filter(c => c.id !== id));
  toast('Item removed');
  if (typeof renderCartPage === 'function') renderCartPage();
}

function cartCount() {
  return getCart().reduce((s, c) => s + c.qty, 0);
}

function cartSubtotal() {
  return getCart().reduce((s, c) => {
    const item = MENU.find(m => m.id === c.id);
    return s + (item ? item.price * c.qty : 0);
  }, 0);
}

function updateCartBadge() {
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = cartCount();
  });
}

// ── Validation (International phone – E.164 style) ───────────────────────────
// Accepts +country code, spaces, dashes, parentheses.
// Stored in normalized form: + followed by 8–15 digits (ITU E.164).
// Examples: +919876543210, +14155552671, 9876543210 (treated as local 10-digit)
function normalizePhone(phone) {
  let p = String(phone || '').trim();
  p = p.replace(/[\s\-().]/g, '');
  if (!p) return '';
  // Keep leading + if present
  const hasPlus = p.startsWith('+');
  p = p.replace(/\+/g, '');
  p = p.replace(/\D/g, ''); // digits only
  if (!p) return '';
  // Indian local 10-digit (starts 6–9) → store as +91XXXXXXXXXX
  if (!hasPlus && /^[6-9]\d{9}$/.test(p)) return '+91' + p;
  // Indian with leading 0
  if (!hasPlus && /^0[6-9]\d{9}$/.test(p)) return '+91' + p.slice(1);
  // Already has country code digits
  return '+' + p;
}
function isValidPhone(phone) {
  const raw = String(phone || '').trim();
  if (!raw) return false;
  let p = raw.replace(/[\s\-().]/g, '');
  const hasPlus = p.startsWith('+');
  p = p.replace(/\+/g, '').replace(/\D/g, '');
  if (!p) return false;
  // Local Indian 10-digit
  if (!hasPlus && /^[6-9]\d{9}$/.test(p)) return true;
  if (!hasPlus && /^0[6-9]\d{9}$/.test(p)) return true;
  // International: 8–15 digits total (E.164)
  if (p.length >= 8 && p.length <= 15) return true;
  return false;
}

// ── Auth ─────────────────────────────────────────────────────────────────────
function register(data) {
  const users = getUsers();
  if (users.find(u => u.username === data.username)) {
    toast('Username already taken');
    return false;
  }
  if (!isValidPhone(data.phone)) {
    toast('Invalid phone number. Use international format e.g. +919876543210 or 10-digit mobile.');
    return false;
  }
  const phone = normalizePhone(data.phone);
  users.push({
    username: data.username,
    password: data.password,
    name: data.name,
    phone: phone,
    email: data.email || '',
    role: 'customer'
  });
  saveUsers(users);
  setUser({ username: data.username, name: data.name, role: 'customer', phone: phone });
  toast('Account created!');
  return true;
}

function login(username, password) {
  const users = getUsers();
  const u = users.find(x => x.username === username && x.password === password);
  if (!u) {
    toast('Invalid username or password');
    return false;
  }
  setUser({ username: u.username, name: u.name, role: u.role, phone: u.phone || '' });
  toast('Welcome, ' + u.name + '!');
  return true;
}

function logout() {
  localStorage.removeItem('dc_user');
  toast('Logged out');
  location.href = 'index.html';
}

function requireLogin(redirect) {
  if (!getUser()) {
    toast('Please login first');
    location.href = 'login.html?next=' + encodeURIComponent(redirect || 'index.html');
    return false;
  }
  return true;
}

// ── Orders ───────────────────────────────────────────────────────────────────
function placeOrder(form) {
  const user = getUser();
  if (!user) return false;
  const cart = getCart();
  if (!cart.length) {
    toast('Cart is empty');
    return false;
  }
  if (!form.name || !String(form.name).trim()) {
    toast('Please enter your name.');
    return false;
  }
  if (!isValidPhone(form.phone)) {
    toast('Invalid phone number. Use international format e.g. +919876543210 or 10-digit mobile.');
    return false;
  }
  const subtotal = cartSubtotal();
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const order = {
    id: 'DC' + Date.now().toString(36).toUpperCase(),
    user: user.username,
    name: String(form.name).trim(),
    phone: normalizePhone(form.phone),
    email: form.email || '',
    type: form.type || 'takeaway',
    payment: form.payment || 'cash',
    address: form.address || '',
    notes: form.notes || '',
    items: cart.map(c => {
      const m = MENU.find(x => x.id === c.id);
      return { id: c.id, name: m.name, price: m.price, qty: c.qty, line: m.price * c.qty };
    }),
    subtotal, tax, total,
    status: 'Pending',
    at: new Date().toISOString()
  };
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
  saveCart([]);
  return order;
}

// ── Reservations ─────────────────────────────────────────────────────────────
function bookReservation(form) {
  if (!form.name || !String(form.name).trim()) {
    toast('Please enter your name.');
    return false;
  }
  if (!isValidPhone(form.phone)) {
    toast('Invalid phone number. Use international format e.g. +919876543210 or 10-digit mobile.');
    return false;
  }
  if (!form.date || !form.time) {
    toast('Please select date and time.');
    return false;
  }
  const existing = getReservations().filter(r =>
    r.date === form.date && r.time === form.time && r.status !== 'Cancelled'
  );
  if (existing.length >= 8) {
    toast('This slot is full. Choose another time.');
    return false;
  }
  const user = getUser();
  const res = {
    id: 'R' + Date.now().toString(36).toUpperCase(),
    user: (user && user.username) || '',
    name: String(form.name).trim(),
    phone: normalizePhone(form.phone),
    email: form.email || (user && user.email) || '',
    date: form.date,
    time: form.time,
    guests: form.guests,
    notes: form.notes || '',
    status: 'Pending',
    at: new Date().toISOString()
  };
  const list = getReservations();
  list.unshift(res);
  saveReservations(list);
  toast('Reservation requested!');
  return res;
}

// ── Render helpers ───────────────────────────────────────────────────────────
function foodCardHTML(item) {
  return `
    <div class="food-card">
      <div class="img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80'">
        <span class="badge ${item.veg ? 'veg' : ''}">${item.veg ? 'VEG' : 'NON-VEG'}</span>
      </div>
      <div class="body">
        <h3>${item.name}</h3>
        <p class="desc">${item.desc}</p>
        <div class="price-row">
          <span class="price">₹${item.price}</span>
          <button class="btn-add" onclick="addToCart(${item.id})">+ Add to Cart</button>
        </div>
      </div>
    </div>`;
}

function renderMenuGrid(containerId, filterCat, query) {
  const el = document.getElementById(containerId);
  if (!el) return;
  let items = MENU.slice();
  if (filterCat) items = items.filter(m => m.cat === filterCat);
  if (query) {
    const q = query.toLowerCase();
    items = items.filter(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q));
  }
  el.innerHTML = items.length
    ? items.map(foodCardHTML).join('')
    : '<p style="grid-column:1/-1;text-align:center;color:var(--muted)">No items found.</p>';
}

function renderBestsellers(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const items = MENU.filter(m => BESTSELLER_IDS.includes(m.id));
  el.innerHTML = items.map(foodCardHTML).join('');
}

function updateNavAuth() {
  const user = getUser();
  const slot = document.getElementById('nav-auth');
  if (!slot) return;
  if (user) {
    slot.innerHTML = `
      ${user.role === 'manager' ? '<a href="dashboard.html" class="btn btn-primary">Dashboard</a>' : ''}
      <a href="orders.html" class="btn btn-outline" style="padding:0.4rem 0.75rem">👤 ${user.name.split(' ')[0]}</a>
      <a href="#" class="btn btn-outline" style="padding:0.4rem 0.75rem" onclick="logout();return false">Logout</a>`;
  } else {
    slot.innerHTML = `<a href="login.html" class="btn btn-outline">Login / Register</a>`;
  }
}

// ── Page inits ───────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  updateNavAuth();

  // Home bestsellers
  if (document.getElementById('bestsellers')) renderBestsellers('bestsellers');

  // Menu page
  if (document.getElementById('menu-grid')) {
    const params = new URLSearchParams(location.search);
    let cat = params.get('cat') || '';
    let q = params.get('q') || '';
    const searchInput = document.getElementById('search-q');
    if (searchInput) searchInput.value = q;

    function apply() {
      document.querySelectorAll('.filter-bar .chip').forEach(c => {
        c.classList.toggle('active', (c.dataset.cat || '') === cat);
      });
      renderMenuGrid('menu-grid', cat, q);
    }
    apply();

    document.querySelectorAll('.filter-bar .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        cat = chip.dataset.cat || '';
        apply();
      });
    });
    const form = document.getElementById('search-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        q = (searchInput && searchInput.value || '').trim();
        apply();
      });
    }
  }

  // Cart page
  if (document.getElementById('cart-body')) renderCartPage();

  // Checkout
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    if (!requireLogin('checkout.html')) return;
    const user = getUser();
    if (user) {
      const n = checkoutForm.querySelector('[name=name]');
      const p = checkoutForm.querySelector('[name=phone]');
      if (n) n.value = user.name || '';
      if (p) p.value = user.phone || '';
    }
    renderCheckoutSummary();
    checkoutForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(checkoutForm);
      const order = placeOrder({
        name: fd.get('name'),
        phone: fd.get('phone'),
        email: fd.get('email'),
        type: fd.get('type'),
        payment: fd.get('payment'),
        address: fd.get('address'),
        notes: fd.get('notes')
      });
      if (order) {
        location.href = 'confirmation.html?id=' + encodeURIComponent(order.id);
      }
    });
  }

  // Confirmation
  if (document.getElementById('confirm-box')) {
    const id = new URLSearchParams(location.search).get('id');
    const order = getOrders().find(o => o.id === id);
    const box = document.getElementById('confirm-box');
    if (order) {
      box.innerHTML = `
        <div style="font-size:3rem;margin-bottom:0.5rem">✅</div>
        <h2>Order Confirmed!</h2>
        <p style="color:var(--muted);margin:0.75rem 0">Thank you, ${order.name}.</p>
        <p><strong>Order Number:</strong> ${order.id}</p>
        <p><strong>Status:</strong> ${order.status}</p>
        <p><strong>Total:</strong> ₹${order.total}</p>
        <p><strong>Type:</strong> ${order.type}</p>
        <div style="margin-top:1.5rem">
          <a href="orders.html" class="btn btn-primary">View My Orders</a>
          <a href="menu.html" class="btn btn-dark" style="margin-left:0.5rem">Back to Menu</a>
        </div>`;
    } else {
      box.innerHTML = '<p>Order not found.</p><a href="menu.html" class="btn btn-primary">Menu</a>';
    }
  }

  // My orders
  if (document.getElementById('orders-list')) {
    if (!requireLogin('orders.html')) return;
    const user = getUser();
    const list = getOrders().filter(o => o.user === user.username);
    const el = document.getElementById('orders-list');
    el.innerHTML = list.length ? list.map(o => `
      <div class="card" style="margin-bottom:1rem">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem">
          <div>
            <strong>${o.id}</strong>
            <span style="margin-left:0.6rem;font-size:0.85rem;padding:0.15rem 0.55rem;border-radius:20px;background:var(--cream-dark)">${o.status}</span>
          </div>
          <div style="color:var(--terracotta);font-weight:700">₹${o.total}</div>
        </div>
        <p style="font-size:0.88rem;color:var(--muted);margin-top:0.35rem">
          ${new Date(o.at).toLocaleString()} · ${o.type} · ${o.payment}
        </p>
        <ul style="margin-top:0.45rem;font-size:0.9rem">
          ${o.items.map(i => `<li>${i.qty} × ${i.name} — ₹${i.line}</li>`).join('')}
        </ul>
      </div>`).join('') : '<div class="card" style="text-align:center"><p>No orders yet.</p><a href="menu.html" class="btn btn-primary" style="margin-top:1rem">Order Now</a></div>';
  }

  // Reservation form
  const resForm = document.getElementById('reservation-form');
  if (resForm) {
    const dateInput = resForm.querySelector('[name=date]');
    if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);
    const user = getUser();
    if (user) {
      const n = resForm.querySelector('[name=name]');
      const p = resForm.querySelector('[name=phone]');
      if (n) n.value = user.name || '';
      if (p) p.value = user.phone || '';
    }
    resForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(resForm);
      const ok = bookReservation({
        name: fd.get('name'),
        phone: fd.get('phone'),
        email: fd.get('email'),
        date: fd.get('date'),
        time: fd.get('time'),
        guests: parseInt(fd.get('guests') || '2', 10),
        notes: fd.get('notes')
      });
      if (ok) {
        if (getUser()) location.href = 'my-reservations.html';
        else resForm.reset();
      }
    });
  }

  // My reservations
  if (document.getElementById('res-list')) {
    if (!requireLogin('my-reservations.html')) return;
    const user = getUser();
    const list = getReservations().filter(r => r.user === user.username);
    const el = document.getElementById('res-list');
    el.innerHTML = list.length ? list.map(r => `
      <div class="card" style="margin-bottom:0.85rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem">
        <div>
          <strong>${r.date} at ${r.time}</strong> — ${r.guests} guests
          <span style="margin-left:0.5rem;font-size:0.85rem;padding:0.12rem 0.5rem;border-radius:12px;background:var(--cream-dark)">${r.status}</span>
          <p style="font-size:0.88rem;color:var(--muted);margin-top:0.25rem">${r.name} · ${r.phone}</p>
        </div>
        ${r.status === 'Pending' || r.status === 'Confirmed' ? `
          <button class="btn" style="background:#e74c3c;color:#fff;padding:0.4rem 0.9rem;font-size:0.85rem"
            onclick="cancelRes('${r.id}')">Cancel</button>` : ''}
      </div>`).join('') : '<div class="card" style="text-align:center"><p>No reservations yet.</p><a href="reservation.html" class="btn btn-primary" style="margin-top:1rem">Book a Table</a></div>';
  }

  // Login
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      if (login(fd.get('username'), fd.get('password'))) {
        const next = new URLSearchParams(location.search).get('next') || 'index.html';
        const u = getUser();
        location.href = u.role === 'manager' ? 'dashboard.html' : next;
      }
    });
  }

  // Register
  const regForm = document.getElementById('register-form');
  if (regForm) {
    regForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(regForm);
      if (fd.get('password1') !== fd.get('password2')) {
        toast('Passwords do not match');
        return;
      }
      if (register({
        username: fd.get('username'),
        password: fd.get('password1'),
        name: fd.get('name'),
        phone: fd.get('phone'),
        email: fd.get('email')
      })) {
        location.href = 'index.html';
      }
    });
  }

  // Manager login
  const mgrForm = document.getElementById('manager-login-form');
  if (mgrForm) {
    mgrForm.addEventListener('submit', e => {
      e.preventDefault();
      const fd = new FormData(mgrForm);
      if (login(fd.get('username'), fd.get('password'))) {
        const u = getUser();
        if (u.role !== 'manager') {
          toast('Not a manager account');
          logout();
          return;
        }
        location.href = 'dashboard.html';
      }
    });
  }

  // Dashboard
  if (document.getElementById('dash-stats')) {
    const user = getUser();
    if (!user || user.role !== 'manager') {
      toast('Manager access only');
      location.href = 'manager-login.html';
      return;
    }
    renderDashboard();
  }

  // Contact
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      toast('Message sent! We will get back to you soon.');
      contactForm.reset();
    });
  }
});

function renderCartPage() {
  const body = document.getElementById('cart-body');
  const empty = document.getElementById('cart-empty');
  const summary = document.getElementById('cart-summary');
  if (!body) return;
  const cart = getCart();
  if (!cart.length) {
    body.innerHTML = '';
    if (empty) empty.style.display = 'block';
    if (summary) summary.style.display = 'none';
    return;
  }
  if (empty) empty.style.display = 'none';
  if (summary) summary.style.display = 'flex';
  body.innerHTML = cart.map(c => {
    const m = MENU.find(x => x.id === c.id);
    if (!m) return '';
    return `<tr>
      <td><strong>${m.name}</strong></td>
      <td>₹${m.price}</td>
      <td>
        <div class="qty-control">
          <button onclick="updateQty(${c.id}, ${c.qty - 1})">−</button>
          <span>${c.qty}</span>
          <button onclick="updateQty(${c.id}, ${c.qty + 1})">+</button>
        </div>
      </td>
      <td>₹${m.price * c.qty}</td>
      <td><button class="btn" style="background:#e74c3c;color:#fff;padding:0.3rem 0.65rem;font-size:0.8rem" onclick="removeFromCart(${c.id})">Remove</button></td>
    </tr>`;
  }).join('');
  const sub = cartSubtotal();
  const subEl = document.getElementById('subtotal-val');
  if (subEl) subEl.textContent = '₹' + sub;
}

function renderCheckoutSummary() {
  const el = document.getElementById('checkout-items');
  if (!el) return;
  const cart = getCart();
  if (!cart.length) {
    location.href = 'cart.html';
    return;
  }
  const sub = cartSubtotal();
  const tax = Math.round(sub * 0.05);
  el.innerHTML = cart.map(c => {
    const m = MENU.find(x => x.id === c.id);
    return `<li style="display:flex;justify-content:space-between;padding:0.35rem 0;border-bottom:1px solid #eee">
      <span>${c.qty} × ${m.name}</span><span>₹${m.price * c.qty}</span>
    </li>`;
  }).join('') + `
    <p style="display:flex;justify-content:space-between;margin-top:0.75rem"><span>Subtotal</span><span>₹${sub}</span></p>
    <p style="display:flex;justify-content:space-between"><span>GST (5%)</span><span>₹${tax}</span></p>
    <p style="display:flex;justify-content:space-between;font-weight:700;font-size:1.12rem;margin-top:0.4rem;color:var(--terracotta)">
      <span>Total</span><span>₹${sub + tax}</span>
    </p>`;
  const btn = document.querySelector('#checkout-form button[type=submit]');
  if (btn) btn.textContent = 'Place Order — ₹' + (sub + tax);
}

function cancelRes(id) {
  if (!confirm('Cancel this reservation?')) return;
  const list = getReservations().map(r => r.id === id ? { ...r, status: 'Cancelled' } : r);
  saveReservations(list);
  toast('Reservation cancelled');
  location.reload();
}

function renderDashboard() {
  const orders = getOrders();
  const res = getReservations();
  const today = new Date().toISOString().slice(0, 10);
  const todayOrders = orders.filter(o => o.at.slice(0, 10) === today);
  const revenue = orders.filter(o => o.status === 'Completed').reduce((s, o) => s + o.total, 0);
  const pending = orders.filter(o => o.status === 'Pending').length;
  const completed = orders.filter(o => o.status === 'Completed').length;
  const customers = new Set(orders.map(o => o.user)).size;
  const pendingRes = res.filter(r => r.status === 'Pending').length;

  document.getElementById('dash-stats').innerHTML = `
    <div class="stat-card"><div class="num">${orders.length}</div><div class="label">Total Orders</div></div>
    <div class="stat-card"><div class="num">${todayOrders.length}</div><div class="label">Today's Orders</div></div>
    <div class="stat-card"><div class="num">${pending}</div><div class="label">Pending</div></div>
    <div class="stat-card"><div class="num">${completed}</div><div class="label">Completed</div></div>
    <div class="stat-card"><div class="num">₹${revenue}</div><div class="label">Revenue</div></div>
    <div class="stat-card"><div class="num">${customers}</div><div class="label">Customers</div></div>
    <div class="stat-card"><div class="num">${pendingRes}</div><div class="label">Pending Reservations</div></div>
    <div class="stat-card"><div class="num">${MENU.length}</div><div class="label">Menu Items</div></div>`;

  const recent = document.getElementById('recent-orders');
  if (recent) {
    recent.innerHTML = orders.slice(0, 10).map(o => `
      <div class="card" style="margin-bottom:0.55rem;padding:0.9rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;align-items:center">
        <span><strong>${o.id}</strong> — ${o.name} · 
          <select onchange="updateOrderStatus('${o.id}', this.value)" style="padding:0.25rem;border-radius:6px;border:1px solid #ccc;font-size:0.85rem">
            ${['Pending','Confirmed','Preparing','Ready','Completed','Cancelled'].map(s =>
              `<option ${o.status===s?'selected':''}>${s}</option>`).join('')}
          </select>
        </span>
        <span style="color:var(--terracotta);font-weight:700">₹${o.total}</span>
      </div>`).join('') || '<p style="color:var(--muted)">No orders yet.</p>';
  }

  const resEl = document.getElementById('dash-reservations');
  if (resEl) {
    resEl.innerHTML = res.slice(0, 8).map(r => `
      <div class="card" style="margin-bottom:0.55rem;padding:0.9rem;display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;align-items:center">
        <span><strong>${r.date} ${r.time}</strong> — ${r.name} (${r.guests} guests)</span>
        <select onchange="updateResStatus('${r.id}', this.value)" style="padding:0.25rem;border-radius:6px;border:1px solid #ccc;font-size:0.85rem">
          ${['Pending','Confirmed','Cancelled','Completed'].map(s =>
            `<option ${r.status===s?'selected':''}>${s}</option>`).join('')}
        </select>
      </div>`).join('') || '<p style="color:var(--muted)">No reservations yet.</p>';
  }
}

function updateOrderStatus(id, status) {
  const orders = getOrders().map(o => o.id === id ? { ...o, status } : o);
  saveOrders(orders);
  toast('Order updated to ' + status);
  renderDashboard();
}

function updateResStatus(id, status) {
  const list = getReservations().map(r => r.id === id ? { ...r, status } : r);
  saveReservations(list);
  toast('Reservation updated');
  renderDashboard();
}
