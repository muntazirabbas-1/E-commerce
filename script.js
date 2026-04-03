
const PRODS = [
    { id: 'iphone-15-pro', name: 'iPhone 15 Pro Max - Natural Titanium', price: 1199, oldPrice: 1299, rating: 4.9, reviews: 1250, sold: 5400, image: 'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=900&q=80', category: 'Mobile Phones', brand: 'Apple', desc: 'The ultimate iPhone experience with titanium design and A17 Pro chip.', verified: true },
    { id: 'samsung-s24-ultra', name: 'Samsung Galaxy S24 Ultra', price: 1299, oldPrice: 1399, rating: 4.8, reviews: 890, sold: 3200, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80', category: 'Mobile Phones', brand: 'Samsung', desc: 'Galaxy AI is here. A new way to connect, create and play.', verified: true },
    { id: 'macbook-pro-m3', name: 'MacBook Pro 14" M3 Chip', price: 1599, oldPrice: 1799, rating: 4.9, reviews: 450, sold: 1200, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80', category: 'Laptops', brand: 'Apple', desc: 'The world\'s most advanced chips for personal computers.', verified: true },
    { id: 'modular-sofa', name: 'Modern Modular Sofa - Cloud Grey', price: 899, oldPrice: 1100, rating: 4.7, reviews: 230, sold: 450, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80', category: 'Home & Living', brand: 'HomeDeco', desc: 'Ultimate comfort meets modern design for your living room.', verified: false },
    { id: 'sony-wh-1000xm5', name: 'Sony WH-1000XM5 Noise Cancelling', price: 349, oldPrice: 399, rating: 4.9, reviews: 3200, sold: 15000, image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=900&q=80', category: 'Audio Gear', brand: 'Sony', desc: 'Industry-leading noise cancellation and premium sound.', verified: true },
    { id: 'canon-eos-r5', name: 'Canon EOS R5 Mirrorless Camera', price: 3899, oldPrice: 4299, rating: 4.8, reviews: 120, sold: 340, image: 'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?auto=format&fit=crop&w=900&q=80', category: 'Cameras', brand: 'Canon', desc: 'Professional-grade mirrorless camera with 8K video support.', verified: true }
];

const CATS = ['all', 'Mobile Phones', 'Laptops', 'Audio Gear', 'Cameras', 'Home & Living', 'Electronics'];
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let saved = JSON.parse(localStorage.getItem('savedForLater') || '[]');
let filters = { category: 'all', brands: [], priceRange: [0, 4000], verifiedOnly: false, sort: 'featured' };

const qs = (s, r = document) => r.querySelector(s);
const qsa = (s, r = document) => Array.from(r.querySelectorAll(s));
const money = (n) => `$${Number(n).toFixed(2)}`;
const urlParam = (k) => new URLSearchParams(window.location.search).get(k);

function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => { el.classList.add('hide'); setTimeout(() => el.remove(), 300); }, 2200);
}

function renderShell() {
    const header = qs('#site-header');
    const footer = qs('#site-footer');
    if (header) header.innerHTML = `
        <header class="site-header">
            <div class="container header-top">
                <a href="index.html" class="logo brand-wordmark"><img src="https://i.postimg.cc/ZK1C7Zyv/logo-symbol.png" alt="Brand Logo"><span>Brand</span></a>
                <button class="menu-toggle" type="button" aria-label="Toggle navigation"><i class="fas fa-bars"></i></button>
                <div class="search-bar">
                    <input class="search-input" type="text" placeholder="Search">
                    <select class="search-category-select">
                        <option value="all">All category</option>
                        ${CATS.filter((c) => c !== 'all').map((c) => `<option value="${c}">${c}</option>`).join('')}
                    </select>
                    <button class="btn-search" type="button">Search</button>
                </div>
                <div class="header-actions">
                    <a href="index.html" class="action-item"><i class="fas fa-user"></i><span>Profile</span></a>
                    <a href="products.html" class="action-item"><i class="fas fa-comment-dots"></i><span>Message</span></a>
                    <a href="products.html" class="action-item"><i class="fas fa-heart"></i><span>Orders</span></a>
                    <a href="cart.html" class="action-item"><i class="fas fa-shopping-cart"></i><span>My cart</span><span class="cart-badge">0</span></a>
                </div>
            </div>
            <nav class="nav-bar">
                <div class="container nav-content">
                    <ul class="nav-links">
                        <li class="all-category"><a href="products.html"><i class="fas fa-bars"></i> All category</a></li>
                        <li><a href="products.html?cat=Mobile%20Phones">Hot offers</a></li>
                        <li><a href="products.html?cat=Home%20%26%20Living">Gift boxes</a></li>
                        <li><a href="products.html?cat=Laptops">Projects</a></li>
                        <li><a href="products.html">Menu item</a></li>
                        <li><a href="products.html">Help <i class="fas fa-chevron-down"></i></a></li>
                    </ul>
                    <div class="nav-right">
                        <div class="currency"><span>English, USD</span><i class="fas fa-chevron-down"></i></div>
                        <div class="ship-to ship-brand"><img src="https://i.postimg.cc/ZK1C7Zyv/logo-symbol.png" alt="Brand Logo"><span>Brand</span><i class="fas fa-chevron-down"></i></div>
                    </div>
                </div>
            </nav>
        </header>`;
    if (footer) footer.innerHTML = `
        <footer>
            <div class="container">
                <div class="footer-top">
                    <div class="footer-brand">
                        <a href="index.html" class="logo brand-wordmark"><img src="https://i.postimg.cc/ZK1C7Zyv/logo-symbol.png" alt="Brand Logo"><span>Brand</span></a>
                        <p>Best information about the company gies here but now lorem ipsum is</p>
                        <div class="social-links">
                            <a href="https://facebook.com" target="_blank" rel="noreferrer"><i class="fab fa-facebook-f"></i></a>
                            <a href="https://twitter.com" target="_blank" rel="noreferrer"><i class="fab fa-twitter"></i></a>
                            <a href="https://linkedin.com" target="_blank" rel="noreferrer"><i class="fab fa-linkedin-in"></i></a>
                            <a href="https://instagram.com" target="_blank" rel="noreferrer"><i class="fab fa-instagram"></i></a>
                            <a href="https://youtube.com" target="_blank" rel="noreferrer"><i class="fab fa-youtube"></i></a>
                        </div>
                    </div>
                    <div class="footer-column"><h4>About</h4><ul><li><a href="index.html">About Us</a></li><li><a href="products.html">Find store</a></li><li><a href="products.html">Categories</a></li><li><a href="products.html">Blogs</a></li></ul></div>
                    <div class="footer-column"><h4>Partnership</h4><ul><li><a href="products.html">About Us</a></li><li><a href="products.html">Find store</a></li><li><a href="products.html">Categories</a></li><li><a href="products.html">Blogs</a></li></ul></div>
                    <div class="footer-column"><h4>Information</h4><ul><li><a href="products.html">Help Center</a></li><li><a href="cart.html">Money Refund</a></li><li><a href="products.html">Shipping</a></li><li><a href="products.html">Contact us</a></li></ul></div>
                    <div class="footer-column"><h4>For users</h4><ul><li><a href="login.html">Login</a></li><li><a href="signup.html">Register</a></li><li><a href="products.html">Settings</a></li><li><a href="cart.html">My Orders</a></li></ul></div>
                    <div class="footer-column app-links"><h4>Get app</h4><a href="#"><img src="https://i.postimg.cc/0rWSn0j8/6.png" alt="App Store"></a><a href="#"><img src="https://i.postimg.cc/YjqgQsps/3.png" alt="Google Play"></a></div>
                </div>
            </div>
            <div class="footer-bottom"><div class="container footer-bottom-content"><p>&copy; 2023 Ecommerce.</p><div class="footer-settings"><img src="https://i.postimg.cc/ZK1C7Zyv/logo-symbol.png" alt="Brand Logo"><span>Brand</span><i class="fas fa-chevron-up"></i></div></div></div>
        </footer>`;
}

function initHeader() {
    const header = qs('.site-header');
    const nav = qs('.nav-bar');
    const toggle = qs('.menu-toggle');
    if (header) window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 10));
    if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('active'));
}

function doSearch() {
    const params = new URLSearchParams();
    const q = qs('.search-input')?.value.trim();
    const cat = qs('.search-category-select')?.value || 'all';
    if (q) params.set('search', q);
    if (cat !== 'all') params.set('cat', cat);
    window.location.href = `products.html${params.toString() ? `?${params}` : ''}`;
}

function initSearch() {
    const input = qs('.search-input');
    const select = qs('.search-category-select');
    const btn = qs('.btn-search');
    if (!input || !select || !btn) return;
    if (urlParam('search')) input.value = urlParam('search');
    if (urlParam('cat')) select.value = urlParam('cat');
    btn.addEventListener('click', doSearch);
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') doSearch(); });
}

function card(p) {
    return `<div class="card" onclick="openDetail('${p.id}')">${p.oldPrice > p.price ? '<div class="sale-badge">SALE</div>' : ''}<div class="product-img-wrapper"><img src="${p.image}" alt="${p.name}"></div><div class="product-content"><div class="rating"><i class="fas fa-star"></i><span>${p.rating}</span></div><p class="product-name">${p.name}</p><div class="price-row"><div><span class="price">${money(p.price)}</span>${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ''}</div><i class="far fa-heart heart-icon" onclick="togWl(this, event)"></i></div><p class="product-desc" style="display:none;">${p.desc}</p></div><div class="product-actions" style="display:none;"><button class="btn btn-primary" onclick="addByProd('${p.id}', event)">Add to cart</button><button class="btn btn-outline" onclick="saveProductForLater('${p.id}', event)">Wishlist</button></div></div>`;
}

function renderGrid(id, list) { const el = qs(`#${id}`); if (el) el.innerHTML = list.map(card).join(''); }
function syncPriceUi() { const [min, max] = filters.priceRange; if (qs('#price-min')) qs('#price-min').value = min; if (qs('#price-max')) qs('#price-max').value = max; if (qs('#price-range-slider')) qs('#price-range-slider').value = max; }
function updateCartIcons() { const total = cart.reduce((s, i) => s + i.quantity, 0); qsa('.cart-badge').forEach((el) => { el.textContent = total; el.style.display = total ? 'inline-block' : 'none'; }); }
function saveState() { localStorage.setItem('cart', JSON.stringify(cart)); localStorage.setItem('savedForLater', JSON.stringify(saved)); updateCartIcons(); }
function addToCart(product) { const found = cart.find((i) => i.id === product.id); if (found) found.quantity += 1; else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }); saveState(); renderCart(); toast('Product added to cart!'); }
function removeFromCart(id) { cart = cart.filter((i) => i.id !== id); saveState(); renderCart(); }
function updateQty(id, qty) { const item = cart.find((i) => i.id === id); if (item) { item.quantity = Number(qty); saveState(); renderCart(); } }
function clearCart() { cart = []; saveState(); renderCart(); toast('Cart cleared.'); }
function saveProductForLater(id, e) { if (e) e.stopPropagation(); const p = PRODS.find((i) => i.id === id); if (p && !saved.some((i) => i.id === id)) { saved.push(p); saveState(); } toast('Saved for later.'); }
function saveCartItemForLater(id) { saveProductForLater(id); removeFromCart(id); }
function togWl(btn, e) { if (e) e.stopPropagation(); btn.classList.toggle('fas'); btn.classList.toggle('far'); btn.style.color = btn.classList.contains('fas') ? '#eb001b' : '#0d6efd'; }
function openDetail(id) { window.location.href = `product-detail.html?id=${id}`; }
function addByProd(id, e) { if (e) e.stopPropagation(); const p = PRODS.find((i) => i.id === id); if (p) addToCart(p); }
function setView(btn, mode) { const box = qs('#product-listing-grid'); if (!box) return; box.classList.toggle('product-list', mode === 'list'); box.classList.toggle('product-grid', mode !== 'list'); qsa('button', btn.parentElement).forEach((b) => b.style.background = 'white'); btn.style.background = '#eee'; }

function getFiltered() {
    let list = [...PRODS];
    const cat = urlParam('cat') || filters.category;
    const q = (urlParam('search') || '').toLowerCase();
    if (cat !== 'all') list = list.filter((p) => p.category === cat);
    if (filters.brands.length) list = list.filter((p) => filters.brands.includes(p.brand));
    if (filters.verifiedOnly) list = list.filter((p) => p.verified);
    list = list.filter((p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
    if (q) list = list.filter((p) => [p.name, p.category, p.brand, p.desc].join(' ').toLowerCase().includes(q));
    if (filters.sort === 'price-low') list.sort((a, b) => a.price - b.price);
    else if (filters.sort === 'price-high') list.sort((a, b) => b.price - a.price);
    else if (filters.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => b.sold - a.sold);
    return list;
}

function filterChip(type, label) { return `<span class="active-filter-chip" onclick="removeFilterChip('${type}','${label.replace(/'/g, "\\'")}')">${label} <i class="fas fa-times" style="margin-left:10px;"></i></span>`; }
function updateProductUi(list) {
    const cat = urlParam('cat') || filters.category;
    if (qs('#results-count')) qs('#results-count').textContent = list.length;
    if (qs('#results-category')) qs('#results-category').textContent = cat === 'all' ? 'All Products' : cat;
    qsa('[data-category]').forEach((li) => li.style.color = li.dataset.category === cat ? 'var(--primary-color)' : 'var(--gray-color)');
    if (qs('#active-filters')) {
        const chips = [];
        if (cat !== 'all') chips.push(filterChip('category', cat));
        filters.brands.forEach((b) => chips.push(filterChip('brand', b)));
        if (filters.verifiedOnly) chips.push(filterChip('verified', 'Verified only'));
        if (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 4000) chips.push(filterChip('price', `$${filters.priceRange[0]} - $${filters.priceRange[1]}`));
        chips.push('<span onclick="clearF()" style="color: var(--primary-color); cursor: pointer; align-self: center;">Clear all filter</span>');
        qs('#active-filters').innerHTML = chips.join('');
    }
}
function applyAllFilters() { const list = getFiltered(); renderGrid('product-listing-grid', list); updateProductUi(list); }
function filterByCat(cat) { filters.category = cat; const url = new URL(window.location.href); if (cat === 'all') url.searchParams.delete('cat'); else url.searchParams.set('cat', cat); history.replaceState({}, '', url); applyAllFilters(); }
function filterByBrand(brand, checked) { filters.brands = checked ? [...new Set([...filters.brands, brand])] : filters.brands.filter((b) => b !== brand); applyAllFilters(); }
function removeFilterChip(type, label) { if (type === 'category') filterByCat('all'); if (type === 'brand') { filters.brands = filters.brands.filter((b) => b !== label); qsa('input[type="checkbox"]').forEach((cb) => { if (cb.parentElement.textContent.includes(label)) cb.checked = false; }); applyAllFilters(); } if (type === 'verified') { filters.verifiedOnly = false; if (qs('#verified-only')) qs('#verified-only').checked = false; applyAllFilters(); } if (type === 'price') { filters.priceRange = [0, 4000]; syncPriceUi(); applyAllFilters(); } }
function clearF() { filters = { category: 'all', brands: [], priceRange: [0, 4000], verifiedOnly: false, sort: 'featured' }; qsa('aside input[type="checkbox"]').forEach((cb) => cb.checked = false); const url = new URL(window.location.href); url.searchParams.delete('cat'); history.replaceState({}, '', url); if (qs('#sort-select')) qs('#sort-select').value = 'featured'; syncPriceUi(); applyAllFilters(); }

function initProducts() {
    if (!window.location.pathname.includes('products.html')) return;
    if (urlParam('cat')) filters.category = urlParam('cat');
    if (qs('#sort-select')) qs('#sort-select').addEventListener('change', (e) => { filters.sort = e.target.value; applyAllFilters(); });
    if (qs('#verified-only')) qs('#verified-only').addEventListener('change', (e) => { filters.verifiedOnly = e.target.checked; applyAllFilters(); });
    if (qs('#price-range-slider')) qs('#price-range-slider').addEventListener('input', (e) => { filters.priceRange[1] = Number(e.target.value); syncPriceUi(); });
    if (qs('#price-apply')) qs('#price-apply').addEventListener('click', () => { const min = Math.max(0, Number(qs('#price-min').value || 0)); const max = Math.max(min, Number(qs('#price-max').value || 4000)); filters.priceRange = [min, max]; syncPriceUi(); applyAllFilters(); });
    if (qs('#filters-toggle') && qs('.filters-sidebar')) qs('#filters-toggle').addEventListener('click', () => qs('.filters-sidebar').classList.toggle('filters-open'));
    applyAllFilters();
}

function initDetail() {
    if (!window.location.pathname.includes('product-detail.html')) return;
    const id = urlParam('id');
    const p = PRODS.find((i) => i.id === id) || { id: 'custom-product', name: urlParam('name') || 'Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle', price: Number(urlParam('price')) || 98, image: urlParam('image') || 'https://i.postimg.cc/G9hYv5cD/1.jpg' };
    if (qs('h1')) qs('h1').textContent = p.name;
    if (qs('#main-product-image')) qs('#main-product-image').src = p.image;
    if (qs('#product-price-1')) qs('#product-price-1').textContent = money(p.price);
    if (qs('#product-price-2')) qs('#product-price-2').textContent = money(p.price * 0.9);
    if (qs('#product-price-3')) qs('#product-price-3').textContent = money(p.price * 0.8);
    if (qs('main nav span')) qs('main nav span').textContent = p.name;
    if (qs('#detail-add-to-cart')) qs('#detail-add-to-cart').addEventListener('click', () => addToCart(p));
    if (qs('#detail-save-button')) qs('#detail-save-button').addEventListener('click', () => saveProductForLater(p.id));
    qsa('.detail-thumb').forEach((thumb) => thumb.addEventListener('click', () => { qsa('.detail-thumb').forEach((t) => { t.classList.remove('active'); t.style.borderColor = 'var(--border-color)'; }); thumb.classList.add('active'); thumb.style.borderColor = 'var(--primary-color)'; qs('#main-product-image').src = thumb.dataset.image || thumb.src; }));
    qsa('.detail-tab').forEach((tab) => tab.addEventListener('click', () => { qsa('.detail-tab').forEach((t) => { t.style.color = 'var(--gray-color)'; t.style.borderBottomColor = 'transparent'; }); qsa('.detail-tab-panel').forEach((pnl) => pnl.style.display = pnl.dataset.panel === tab.dataset.tab ? 'block' : 'none'); tab.style.color = 'var(--primary-color)'; tab.style.borderBottomColor = 'var(--primary-color)'; }));
}

function renderCart() {
    if (!window.location.pathname.includes('cart.html')) return;
    const box = qs('#cart-items-container');
    if (!box) return;
    if (!cart.length) {
        box.innerHTML = `<div style="padding: 40px; text-align: center; color: var(--gray-color);">Your cart is empty. <a href="products.html" style="color: var(--primary-color);">Start shopping</a></div>`;
        if (qs('#cart-item-count')) qs('#cart-item-count').textContent = '0';
        if (qs('#summary-subtotal')) qs('#summary-subtotal').textContent = '$0.00';
        if (qs('#summary-discount')) qs('#summary-discount').textContent = '-$0.00';
        if (qs('#summary-tax')) qs('#summary-tax').textContent = '+$0.00';
        if (qs('#summary-total')) qs('#summary-total').textContent = '$0.00';
        return;
    }
    box.innerHTML = cart.map((item) => `<div class="cart-item-row"><div class="cart-item-img"><img src="${item.image}" alt="${item.name}" style="height:100%;object-fit:contain;"></div><div class="cart-item-details"><div style="display:flex;justify-content:space-between;margin-bottom:10px;flex-wrap:wrap;gap:10px;"><h4 style="font-weight:600;">${item.name}</h4><div style="font-weight:600;">${money(item.price)}</div></div><div style="color: var(--gray-color); font-size: 14px; margin-bottom: 15px;">Size: medium, Color: blue, Material: Plastic<br>Seller: Best factory LLC</div><div style="display:flex;gap:10px;flex-wrap:wrap;"><button class="btn btn-white" style="color:#eb001b;padding:5px 15px;font-size:13px;" onclick="removeFromCart('${item.id}')">Remove</button><button class="btn btn-white" style="color: var(--primary-color); padding:5px 15px;font-size:13px;" onclick="saveCartItemForLater('${item.id}')">Save for later</button></div></div><div class="cart-item-qty"><select style="padding:5px 10px;border:1px solid var(--border-color);border-radius:4px;" onchange="updateQty('${item.id}', this.value)">${[1,2,3,4,5,6,7,8,9,10].map((n) => `<option value="${n}" ${item.quantity === n ? 'selected' : ''}>Qty: ${n}</option>`).join('')}</select></div></div>`).join('');
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0); const discount = subtotal > 500 ? 60 : 0; const tax = subtotal ? 14 : 0;
    if (qs('#cart-item-count')) qs('#cart-item-count').textContent = String(cart.reduce((s, i) => s + i.quantity, 0));
    if (qs('#summary-subtotal')) qs('#summary-subtotal').textContent = money(subtotal);
    if (qs('#summary-discount')) qs('#summary-discount').textContent = `-${money(discount)}`;
    if (qs('#summary-tax')) qs('#summary-tax').textContent = `+${money(tax)}`;
    if (qs('#summary-total')) qs('#summary-total').textContent = money(subtotal - discount + tax);
}

function initCart() {
    if (!window.location.pathname.includes('cart.html')) return;
    renderCart();
    qsa('.saved-move-btn').forEach((btn) => btn.addEventListener('click', () => { const p = PRODS.find((i) => i.id === btn.dataset.productId); if (p) addToCart(p); }));
    if (qs('#coupon-apply')) qs('#coupon-apply').addEventListener('click', () => toast(qs('#coupon-input')?.value.trim() ? `Coupon "${qs('#coupon-input').value.trim()}" applied.` : 'Enter a coupon code first.'));
    if (qs('#checkout-button')) qs('#checkout-button').addEventListener('click', () => toast(cart.length ? 'Checkout started.' : 'Add products before checkout.'));
}

function initGeneral() {
    qsa('.newsletter-form').forEach((form) => form.addEventListener('submit', (e) => { e.preventDefault(); const input = qs('input[type="email"]', form); if (!input?.value.trim()) return toast('Please enter your email.'); form.reset(); toast('Subscribed successfully.'); }));
    qsa('.quote-form').forEach((form) => form.addEventListener('submit', (e) => { e.preventDefault(); toast('Inquiry sent to suppliers.'); form.reset(); }));
    qsa('.promo-card, .service-item, .blue-banner .btn-orange').forEach((el) => el.addEventListener('click', () => toast('DEBUG: Section coming soon.')));
}

document.addEventListener('DOMContentLoaded', () => {
    renderShell();
    initHeader();
    initSearch();
    updateCartIcons();
    initGeneral();
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '') renderGrid('recommended-grid', PRODS);
    initProducts();
    initDetail();
    initCart();
});

window.filterByCat = filterByCat;
window.filterByBrand = filterByBrand;
window.clearF = clearF;
window.removeFilterChip = removeFilterChip;
window.openDetail = openDetail;
window.addByProd = addByProd;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.clearCart = clearCart;
window.setView = setView;
window.togWl = togWl;
window.renderCart = renderCart;
window.saveProductForLater = saveProductForLater;
window.saveCartItemForLater = saveCartItemForLater;
