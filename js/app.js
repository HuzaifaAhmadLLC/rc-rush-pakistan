/* RC Rush PK - app logic */
(function () {
  function qs(sel, root=document) { return root.querySelector(sel); }
  function qsa(sel, root=document) { return Array.from(root.querySelectorAll(sel)); }

  // mobile menu
  const toggle = qs('#menuToggle');
  const nav = qs('#navLinks');
  if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('open'));

  // cart count
  if (typeof updateCartCount === 'function') updateCartCount();

  // render best sellers on home
  const bestGrid = qs('#bestSellerGrid');
  if (bestGrid && typeof PRODUCTS !== 'undefined') {
    bestGrid.innerHTML = PRODUCTS.slice(0,4).map(productCard).join('');
    bindAddToCart(bestGrid);
  }

  // shop page
  const shopGrid = qs('#shopGrid');
  if (shopGrid && typeof PRODUCTS !== 'undefined') {
    initShop();
  }

  // product detail
  const productDetail = qs('#productDetail');
  if (productDetail && typeof PRODUCTS !== 'undefined') {
    initProductDetail();
  }

  // cart page
  if (qs('#cartPage')) renderCartPage();

  // checkout page
  if (qs('#checkoutPage')) initCheckout();

  // track order
  if (qs('#trackForm')) initTrackOrder();

  // contact form
  const contactForm = qs('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = qs('#cName').value.trim();
      qs('#contactResult').innerHTML = `<div class="notice" style="background:#eaf8f1;border-color:#bfe6d1;color:#1f6a4a;">Thank you ${escapeHtml(name)}! Your message has been received (local test mode). For quick response, WhatsApp us at +92 300 1234567.</div>`;
      contactForm.reset();
    });
  }

  function productCard(p) {
    const badge = p.badge ? `<span class="product-badge ${p.badgeClass||''}">${escapeHtml(p.badge)}</span>` : '';
    return `
      <div class="product-card">
        <a class="product-media" href="product.html?id=${encodeURIComponent(p.id)}">
          ${badge}
          <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#2b3139,#1a1f25)';this.parentElement.innerHTML += '<div style=\\'position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:54px\\'>🏎️</div>'">
        </a>
        <div class="product-body">
          <div class="product-cat">${escapeHtml(p.categoryLabel)}</div>
          <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.name)}</a></h3>
          <div class="product-meta">
            <span class="meta-pill">${escapeHtml(p.scale)}</span>
            <span class="meta-pill">${escapeHtml(p.drive)}</span>
            <span class="meta-pill">${escapeHtml(p.speed)}</span>
          </div>
          <div class="product-price-row">
            <div><span class="price">${formatPKR(p.price)}</span>${p.oldPrice?`<span class="old-price">${formatPKR(p.oldPrice)}</span>`:''}</div>
            <div class="rating">★ ${p.rating}</div>
          </div>
          <div class="card-actions">
            <button class="btn btn-primary btn-small add-cart-btn" data-id="${p.id}">Add to Cart</button>
            <a class="btn btn-outline btn-small" href="product.html?id=${encodeURIComponent(p.id)}">Details</a>
          </div>
        </div>
      </div>`;
  }

  function bindAddToCart(root=document) {
    qsa('.add-cart-btn', root).forEach(btn => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.id, 1);
        const orig = btn.textContent;
        btn.textContent = 'Added ✓';
        btn.style.background = '#1f8f5f';
        setTimeout(() => { btn.textContent = orig; btn.style.background=''; }, 900);
      });
    });
  }

  function initShop() {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category') || 'all';
    const q = (params.get('q') || '').toLowerCase();
    const sort = params.get('sort') || 'featured';

    // set controls
    const catInputs = qsa('input[name="category"]');
    catInputs.forEach(i => { i.checked = i.value === cat; i.addEventListener('change', () => applyFilters()); });
    const sortSel = qs('#sortSelect');
    if (sortSel) { sortSel.value = sort; sortSel.addEventListener('change', applyFilters); }
    const search = qs('#searchInput');
    if (search) { search.value = q; search.addEventListener('input', debounce(applyFilters, 250)); }
    const minP = qs('#minPrice'), maxP = qs('#maxPrice');
    if (minP) minP.addEventListener('input', debounce(applyFilters, 300));
    if (maxP) maxP.addEventListener('input', debounce(applyFilters, 300));

    renderShop();
    function applyFilters() {
      const c = (qs('input[name="category"]:checked')||{}).value || 'all';
      const s = sortSel ? sortSel.value : 'featured';
      const qq = search ? search.value.trim() : '';
      const min = minP && minP.value ? Number(minP.value) : '';
      const max = maxP && maxP.value ? Number(maxP.value) : '';
      const url = new URL(location.href);
      url.searchParams.set('category', c);
      url.searchParams.set('sort', s);
      if (qq) url.searchParams.set('q', qq); else url.searchParams.delete('q');
      if (min !== '') url.searchParams.set('min', String(min)); else url.searchParams.delete('min');
      if (max !== '') url.searchParams.set('max', String(max)); else url.searchParams.delete('max');
      history.replaceState({}, '', url);
      renderShop();
    }
    function renderShop() {
      const params = new URLSearchParams(location.search);
      const c = params.get('category') || 'all';
      const qq = (params.get('q') || '').toLowerCase();
      const s = params.get('sort') || 'featured';
      const min = params.get('min') ? Number(params.get('min')) : 0;
      const max = params.get('max') ? Number(params.get('max')) : Infinity;
      let list = PRODUCTS.filter(p => (c === 'all' || p.category === c));
      if (qq) list = list.filter(p => (p.name + ' ' + p.categoryLabel + ' ' + p.description).toLowerCase().includes(qq));
      list = list.filter(p => p.price >= min && p.price <= max);
      if (s === 'price-low') list.sort((a,b)=>a.price-b.price);
      if (s === 'price-high') list.sort((a,b)=>b.price-a.price);
      if (s === 'rating') list.sort((a,b)=>b.rating-a.rating);
      if (s === 'newest') list.sort((a,b)=> (b.badge==='New'?1:0) - (a.badge==='New'?1:0));
      const grid = qs('#shopGrid');
      grid.innerHTML = list.length ? list.map(productCard).join('') : `<div class="empty-state" style="grid-column:1/-1"><div class="big">🔎</div><h3>No RC cars found</h3><p>Try changing filters or search term.</p></div>`;
      qs('#shopCount').textContent = `${list.length} product${list.length===1?'':'s'} found`;
      const label = {all:'All RC Cars','off-road':'Off-Road & Crawlers',drift:'Drift & Racing',monster:'Monster Trucks',stunt:'Stunt & 360 Cars'}[c] || 'All RC Cars';
      qs('#shopTitle').textContent = label;
      bindAddToCart(grid);
    }
  }

  function initProductDetail() {
    const id = new URLSearchParams(location.search).get('id') || 'rc-001';
    const p = getProductById(id) || PRODUCTS[0];
    document.title = p.name + ' | RC Rush Pakistan';
    qs('#pdBreadcrumb').textContent = p.name;
    qs('#pdCategory').textContent = p.categoryLabel;
    qs('#pdTitle').textContent = p.name;
    qs('#pdRating').textContent = `★ ${p.rating} (${p.reviews} reviews)`;
    qs('#pdPrice').innerHTML = `${formatPKR(p.price)} ${p.oldPrice?`<span class="old-price" style="font-size:18px">${formatPKR(p.oldPrice)}</span>`:''}`;
    qs('#pdDesc').textContent = p.description;
    qs('#pdStock').textContent = p.stock;
    qs('#pdStock').style.color = p.stock === 'In Stock' ? '#1f8f5f' : '#d97706';
    qs('#pdSpecs').innerHTML = [
      ['Scale', p.scale],['Speed', p.speed],['Drive', p.drive],['Control', p.control],
      ['Battery', p.battery],['Runtime', p.runtime],['Age', p.age],['Category', p.categoryLabel]
    ].map(([k,v])=>`<div class="spec"><span>${k}</span><strong>${escapeHtml(v)}</strong></div>`).join('');
    qs('#pdFeatures').innerHTML = p.features.map(f=>`<li>${escapeHtml(f)}</li>`).join('');
    const main = qs('#pdMainImg');
    main.src = p.images[0]; main.alt = p.name;
    main.onerror = function(){ this.style.display='none'; this.parentElement.innerHTML='<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:90px;background:#ece8e2;border-radius:22px">🏎️</div>'; };
    qs('#pdThumbs').innerHTML = p.images.map((img,i)=>`
      <div class="thumb ${i===0?'active':''}" data-img="${img}">
        <img src="${img}" alt="${escapeHtml(p.name)} ${i+1}" loading="lazy" onerror="this.parentElement.style.display='none'">
      </div>`).join('');
    qsa('.thumb', qs('#pdThumbs')).forEach(t => t.addEventListener('click', () => {
      qsa('.thumb').forEach(x=>x.classList.remove('active')); t.classList.add('active'); main.style.display='block'; main.src = t.dataset.img;
    }));
    const qtyInput = qs('#pdQty');
    qs('#qtyMinus').addEventListener('click', ()=> qtyInput.value = Math.max(1, Number(qtyInput.value||1)-1));
    qs('#qtyPlus').addEventListener('click', ()=> qtyInput.value = Math.min(10, Number(qtyInput.value||1)+1));
    qs('#pdAddCart').addEventListener('click', () => {
      addToCart(p.id, Math.max(1, Number(qtyInput.value||1)));
      qs('#pdAddCart').textContent = 'Added to Cart ✓';
      setTimeout(()=> qs('#pdAddCart').textContent = 'Add to Cart', 900);
    });
    qs('#pdBuyNow').addEventListener('click', () => {
      addToCart(p.id, Math.max(1, Number(qtyInput.value||1)));
      location.href = 'checkout.html';
    });
    // related
    const rel = PRODUCTS.filter(x=>x.category===p.category && x.id!==p.id).slice(0,4);
    const relGrid = qs('#relatedGrid');
    if (relGrid) { relGrid.innerHTML = rel.map(productCard).join(''); bindAddToCart(relGrid); }
  }

  function renderCartPage() {
    const wrap = qs('#cartItems');
    const summary = qs('#cartSummary');
    function render() {
      const cart = getCart();
      if (!cart.length) {
        wrap.innerHTML = `<div class="empty-state"><div class="big">🛒</div><h3>Your cart is empty</h3><p>Add some RC cars and come back.</p><div style="margin-top:16px"><a class="btn btn-primary" href="shop.html">Shop RC Cars</a></div></div>`;
        summary.innerHTML = '';
        return;
      }
      wrap.innerHTML = cart.map(item => {
        const p = getProductById(item.id); if (!p) return '';
        return `<div class="cart-item">
          <img src="${p.images[0]}" alt="${escapeHtml(p.name)}" onerror="this.style.display='none'">
          <div>
            <h4><a href="product.html?id=${p.id}">${escapeHtml(p.name)}</a></h4>
            <p>${escapeHtml(p.categoryLabel)} • ${formatPKR(p.price)}</p>
            <div class="qty" style="margin-top:10px;">
              <button onclick="window.__cartQty('${p.id}', ${item.qty-1})">−</button>
              <input value="${item.qty}" readonly>
              <button onclick="window.__cartQty('${p.id}', ${item.qty+1})">+</button>
            </div>
          </div>
          <div>
            <div class="cart-price">${formatPKR(p.price * item.qty)}</div>
            <button class="remove-btn" onclick="window.__cartRemove('${p.id}')">Remove</button>
          </div>
        </div>`;
      }).join('');
      const subtotal = cartTotal();
      const shipping = subtotal >= 10000 ? 0 : 250;
      const total = subtotal + shipping;
      summary.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><strong>${formatPKR(subtotal)}</strong></div>
        <div class="summary-row"><span>Shipping</span><strong>${shipping===0?'<span style="color:#1f8f5f">FREE</span>':formatPKR(shipping)}</strong></div>
        <div class="summary-row"><span>Payment</span><strong>COD / Bank Transfer</strong></div>
        <div class="summary-row total"><span>Total</span><span>${formatPKR(total)}</span></div>
        <p style="font-size:12px;color:#6a727a;margin:10px 0 16px;">Free shipping on orders over Rs. 10,000. Bank transfer details shown at checkout.</p>
        <a class="btn btn-primary btn-block" href="checkout.html">Proceed to Checkout</a>
        <a class="btn btn-outline btn-block" href="shop.html" style="margin-top:10px;color:#222;border-color:#d8d2ca;">Continue Shopping</a>`;
    }
    window.__cartQty = (id, qty) => { if (qty < 1) return; updateQty(id, qty); render(); };
    window.__cartRemove = (id) => { removeFromCart(id); render(); };
    render();
  }

  function initCheckout() {
    const cart = getCart();
    const summary = qs('#checkoutSummary');
    const placeBtn = qs('#placeOrderBtn');
    if (!cart.length) {
      qs('#checkoutFormWrap').innerHTML = `<div class="empty-state"><div class="big">🛒</div><h3>Your cart is empty</h3><p>Add products before checkout.</p><div style="margin-top:16px"><a class="btn btn-primary" href="shop.html">Shop RC Cars</a></div></div>`;
      summary.innerHTML = '';
      return;
    }
    const subtotal = cartTotal();
    const shipping = subtotal >= 10000 ? 0 : 250;
    const total = subtotal + shipping;
    summary.innerHTML = `
      <h3>Your Order</h3>
      ${cart.map(i=>{ const p=getProductById(i.id); if(!p) return ''; return `<div class="summary-row"><span>${escapeHtml(p.name)} × ${i.qty}</span><strong>${formatPKR(p.price*i.qty)}</strong></div>`; }).join('')}
      <div class="summary-row" style="border-top:1px solid #eee;margin-top:8px;padding-top:12px"><span>Subtotal</span><strong>${formatPKR(subtotal)}</strong></div>
      <div class="summary-row"><span>Shipping</span><strong>${shipping===0?'FREE':formatPKR(shipping)}</strong></div>
      <div class="summary-row total"><span>Total</span><span>${formatPKR(total)}</span></div>`;

    // payment toggle
    const radios = qsa('input[name="payment"]');
    const bankBox = qs('#bankDetails');
    function syncPay() {
      const val = (qs('input[name="payment"]:checked')||{}).value;
      qsa('.payment-option').forEach(o => o.classList.toggle('active', o.querySelector('input').checked));
      bankBox.classList.toggle('show', val === 'bank');
    }
    radios.forEach(r => r.addEventListener('change', syncPay)); syncPay();

    placeBtn.addEventListener('click', () => {
      const name = qs('#fullName').value.trim();
      const phone = qs('#phone').value.trim();
      const city = qs('#city').value.trim();
      const address = qs('#address').value.trim();
      const payment = (qs('input[name="payment"]:checked')||{}).value;
      const err = qs('#checkoutError');
      err.textContent = '';
      if (!name || !phone || !city || !address) { err.textContent = 'Please fill all required delivery fields.'; return; }
      if (!/^((\+92)|0)?3\d{9}$/.test(phone.replace(/[\s-]/g,''))) { err.textContent = 'Please enter a valid Pakistani mobile number (e.g. 03001234567).'; return; }
      const orderId = 'RCPK-' + Date.now().toString().slice(-8);
      const order = {
        id: orderId,
        date: new Date().toISOString(),
        status: payment === 'bank' ? 'Awaiting Payment' : 'Pending (COD)',
        paymentMethod: payment === 'bank' ? 'Bank Transfer' : 'Cash on Delivery',
        customer: { name, phone, city, address, email: qs('#email').value.trim(), note: qs('#note').value.trim() },
        items: cart.map(i => { const p=getProductById(i.id); return { id:i.id, name:p?.name, price:p?.price, qty:i.qty, image:p?.images?.[0] }; }),
        subtotal, shipping, total
      };
      placeOrder(order);
      qs('#checkoutFormWrap').innerHTML = `
        <div class="panel success-box">
          <div class="success-icon">✓</div>
          <h2 style="margin:0 0 8px;font-family:'Bebas Neue',sans-serif;font-size:48px;line-height:.95;">ORDER PLACED!</h2>
          <p style="color:#666d75;margin:0 0 10px;">Thank you, ${escapeHtml(name)}. Your RC car order has been received.</p>
          <div class="order-id">Order ID: ${orderId}</div>
          <div style="margin:18px 0;text-align:left;max-width:520px;margin-left:auto;margin-right:auto;background:#f7f4f0;border:1px solid #e8e2da;border-radius:14px;padding:18px;">
            <p style="margin:0 0 8px;"><strong>Payment method:</strong> ${escapeHtml(order.paymentMethod)}</p>
            <p style="margin:0 0 8px;"><strong>Total:</strong> ${formatPKR(total)}</p>
            ${payment==='bank' ? `<p style="margin:0;color:#8a3a22;"><strong>Next step:</strong> Please transfer the amount to the bank account shown and send screenshot on WhatsApp with your Order ID.</p>` : `<p style="margin:0;color:#1f6a4a;"><strong>Next step:</strong> We will confirm your order by call/WhatsApp. Pay cash when delivered.</p>`}
          </div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
            <a class="btn btn-primary" href="https://wa.me/923001234567?text=${encodeURIComponent('Hi RC Rush PK, I placed order '+orderId+' ('+formatPKR(total)+', '+order.paymentMethod+').')}" target="_blank">Send on WhatsApp</a>
            <a class="btn btn-outline" href="track-order.html?order=${encodeURIComponent(orderId)}" style="color:#222;border-color:#d8d2ca;">Track Order</a>
            <a class="btn btn-outline" href="shop.html" style="color:#222;border-color:#d8d2ca;">Continue Shopping</a>
          </div>
        </div>`;
      summary.innerHTML = `<h3>Order Confirmed</h3><p style="color:#666d75;font-size:14px;">Order ID: <strong>${orderId}</strong></p><p style="color:#666d75;font-size:14px;">We saved this order in local browser storage for testing.</p>`;
      window.scrollTo({top:0,behavior:'smooth'});
    });
  }

  function initTrackOrder() {
    const params = new URLSearchParams(location.search);
    const preset = params.get('order');
    if (preset) qs('#orderIdInput').value = preset;
    qs('#trackForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = qs('#orderIdInput').value.trim();
      const order = getOrders().find(o => o.id.toLowerCase() === id.toLowerCase());
      const box = qs('#trackResult');
      box.classList.add('show');
      if (!order) {
        box.innerHTML = `<strong style="color:#c0392b">Order not found.</strong><p style="margin:8px 0 0;color:#666;font-size:14px;">Check your Order ID (example: RCPK-12345678). This local test version checks orders saved in this browser.</p>`;
        return;
      }
      box.innerHTML = `
        <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
          <div><strong style="font-size:18px;">${escapeHtml(order.id)}</strong><div style="color:#6a727a;font-size:13px;">${new Date(order.date).toLocaleString('en-PK')}</div></div>
          <span class="status ${order.status.includes('Awaiting')?'pending':'confirmed'}">${escapeHtml(order.status)}</span>
        </div>
        <p style="margin:0 0 6px;"><strong>Name:</strong> ${escapeHtml(order.customer.name)}</p>
        <p style="margin:0 0 6px;"><strong>City:</strong> ${escapeHtml(order.customer.city)}</p>
        <p style="margin:0 0 6px;"><strong>Payment:</strong> ${escapeHtml(order.paymentMethod)}</p>
        <p style="margin:0 0 6px;"><strong>Total:</strong> ${formatPKR(order.total)}</p>
        <p style="margin:0;"><strong>Items:</strong> ${order.items.map(i=>escapeHtml(i.name)+' x'+i.qty).join(', ')}</p>`;
    });
    if (preset) qs('#trackForm').dispatchEvent(new Event('submit'));
  }

  function escapeHtml(s) { return String(s||'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
  function debounce(fn, ms){ let t; return (...a)=>{ clearTimeout(t); t=setTimeout(()=>fn(...a), ms); }; }
  window.RCRush = { productCard, bindAddToCart, escapeHtml };
})();
