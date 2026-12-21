/* RC Rush PK - local admin dashboard (demo only) */
(function () {
  const ADMIN_USER = 'admin';
  const ADMIN_PASS = 'rcrush123';
  const AUTH_KEY = 'rcrush_admin_auth';
  const SETTINGS_KEY = 'rcrush_payment_settings';

  function qs(s, r=document){ return r.querySelector(s); }
  function qsa(s, r=document){ return Array.from(r.querySelectorAll(s)); }
  function getOrders(){ try { return JSON.parse(localStorage.getItem('rcrush_orders') || '[]'); } catch { return []; } }
  function saveOrders(o){ localStorage.setItem('rcrush_orders', JSON.stringify(o)); }
  function fmt(n){ return 'Rs. ' + Number(n||0).toLocaleString('en-PK'); }
  function esc(s){ return String(s||'').replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }

  // Login page
  const loginForm = qs('#adminLoginForm');
  if (loginForm) {
    if (localStorage.getItem(AUTH_KEY) === '1') { location.href = 'dashboard.html'; return; }
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const u = qs('#adminUser').value.trim();
      const p = qs('#adminPass').value;
      if (u === ADMIN_USER && p === ADMIN_PASS) {
        localStorage.setItem(AUTH_KEY, '1');
        location.href = 'dashboard.html';
      } else {
        qs('#adminLoginError').textContent = 'Invalid username or password.';
      }
    });
    return;
  }

  // Dashboard page
  const ordersBody = qs('#ordersBody');
  if (!ordersBody && !qs('#recentOrdersBody')) return;
  if (localStorage.getItem(AUTH_KEY) !== '1') { location.href = 'index.html'; return; }

  const logout = qs('#adminLogout');
  if (logout) logout.addEventListener('click', () => { localStorage.removeItem(AUTH_KEY); location.href = 'index.html'; });

  // Tabs
  qsa('[data-tab]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = link.dataset.tab;
      qsa('[data-tab]').forEach(x=>x.classList.remove('active'));
      link.classList.add('active');
      qsa('.admin-tab').forEach(s => s.style.display = 'none');
      const el = qs('#tab-' + tab);
      if (el) el.style.display = 'block';
    });
  });

  function renderStats() {
    const orders = getOrders();
    const pending = orders.filter(o => String(o.status).includes('Pending') || String(o.status).includes('Awaiting')).length;
    const revenue = orders.filter(o => !String(o.status).includes('Cancelled')).reduce((s,o)=>s+Number(o.total||0),0);
    const set = (id,val)=>{ const el=qs(id); if(el) el.textContent = val; };
    set('#statOrders', orders.length);
    set('#statPending', pending);
    set('#statRevenue', fmt(revenue));
    set('#statProducts', (typeof PRODUCTS!=='undefined'?PRODUCTS.length:0));
  }

  function statusClass(s) {
    s = String(s||'');
    if (s.includes('Awaiting') || s.includes('Pending')) return 'pending';
    if (s.includes('Confirmed') || s.includes('Delivered')) return 'confirmed';
    if (s.includes('Shipped')) return 'shipped';
    return '';
  }

  function renderRecent() {
    const body = qs('#recentOrdersBody'); if (!body) return;
    const orders = getOrders().slice(0,8);
    body.innerHTML = orders.length ? orders.map(o => `
      <tr>
        <td><strong>${esc(o.id)}</strong></td>
        <td>${new Date(o.date).toLocaleString('en-PK')}</td>
        <td>${esc(o.customer?.name||'')}<div style="color:#777;font-size:12px;">${esc(o.customer?.city||'')}</div></td>
        <td>${esc(o.paymentMethod||'')}</td>
        <td>${fmt(o.total)}</td>
        <td><span class="status ${statusClass(o.status)}">${esc(o.status)}</span></td>
      </tr>`).join('') : `<tr><td colspan="6" style="color:#777;padding:20px;">No orders yet. Place a test order from the storefront.</td></tr>`;
  }

  function renderOrders() {
    const body = qs('#ordersBody'); if (!body) return;
    const filter = (qs('#orderStatusFilter')||{}).value || 'all';
    let orders = getOrders();
    if (filter !== 'all') orders = orders.filter(o => o.status === filter);
    body.innerHTML = orders.length ? orders.map(o => `
      <tr>
        <td><strong>${esc(o.id)}</strong><div style="color:#777;font-size:12px;">${new Date(o.date).toLocaleString('en-PK')}</div></td>
        <td>${esc(o.customer?.name||'')}<div style="color:#777;font-size:12px;">${esc(o.customer?.phone||'')}</div><div style="color:#777;font-size:12px;">${esc(o.customer?.city||'')}</div></td>
        <td style="min-width:220px;">${(o.items||[]).map(i=>`${esc(i.name)} x${i.qty}`).join('<br>')}</td>
        <td>${esc(o.paymentMethod||'')}</td>
        <td>${fmt(o.total)}</td>
        <td><span class="status ${statusClass(o.status)}">${esc(o.status)}</span></td>
        <td>
          <select class="input" style="padding:8px;min-width:150px;" onchange="window.__updateOrderStatus('${o.id}', this.value)">
            ${['Pending (COD)','Awaiting Payment','Confirmed','Shipped','Delivered','Cancelled'].map(s=>`<option ${s===o.status?'selected':''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>`).join('') : `<tr><td colspan="7" style="color:#777;padding:20px;">No orders found.</td></tr>`;
  }

  window.__updateOrderStatus = function(id, status) {
    const orders = getOrders();
    const o = orders.find(x=>x.id===id);
    if (!o) return;
    o.status = status;
    saveOrders(orders);
    renderStats(); renderRecent(); renderOrders();
  };

  function renderProducts() {
    const body = qs('#productsBody'); if (!body) return;
    const list = typeof PRODUCTS !== 'undefined' ? PRODUCTS : [];
    body.innerHTML = list.map(p => `
      <tr>
        <td>${esc(p.id)}</td>
        <td><strong>${esc(p.name)}</strong><div style="color:#777;font-size:12px;">${esc(p.scale)} • ${esc(p.drive)}</div></td>
        <td>${esc(p.categoryLabel)}</td>
        <td>${fmt(p.price)}</td>
        <td>${esc(p.stock)}</td>
        <td>★ ${p.rating}</td>
      </tr>`).join('');
  }

  // Payment settings
  function loadSettings() {
    const defaults = { bankName:'HBL (Habib Bank Limited)', accountTitle:'RC Rush Pakistan', accountNumber:'1234-56789012-03', iban:'PK00HABB0001234567890123', waNumber:'+92 300 1234567', codEnabled:'yes' };
    let s = defaults;
    try { s = Object.assign({}, defaults, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')); } catch {}
    const map = {bankName:'#bankName',accountTitle:'#accountTitle',accountNumber:'#accountNumber',iban:'#iban',waNumber:'#waNumber',codEnabled:'#codEnabled'};
    Object.keys(map).forEach(k => { const el = qs(map[k]); if (el) el.value = s[k] || ''; });
  }
  const saveBtn = qs('#savePaymentSettings');
  if (saveBtn) saveBtn.addEventListener('click', () => {
    const s = {
      bankName: qs('#bankName').value.trim(),
      accountTitle: qs('#accountTitle').value.trim(),
      accountNumber: qs('#accountNumber').value.trim(),
      iban: qs('#iban').value.trim(),
      waNumber: qs('#waNumber').value.trim(),
      codEnabled: qs('#codEnabled').value
    };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
    const msg = qs('#settingsSaved'); msg.textContent = 'Saved locally.'; setTimeout(()=>msg.textContent='', 1500);
  });

  const filter = qs('#orderStatusFilter');
  if (filter) filter.addEventListener('change', renderOrders);
  const exportBtn = qs('#exportOrdersBtn');
  if (exportBtn) exportBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(getOrders(), null, 2)], {type:'application/json'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'rc-rush-orders.json'; a.click();
  });
  const clearBtn = qs('#clearOrdersBtn');
  if (clearBtn) clearBtn.addEventListener('click', () => {
    if (!confirm('Clear all local test orders?')) return;
    saveOrders([]); renderStats(); renderRecent(); renderOrders();
  });

  renderStats(); renderRecent(); renderOrders(); renderProducts(); loadSettings();
})();
