/**
 * Admin Dashboard — Main Script
 * © 2026 lautandigital.id — All rights reserved
 * https://lautandigital.id
 */

'use strict';

/* ============================
   DATA
   ============================ */
const ORDERS = [
  { id: '#ORD-7821', customer: 'Budi Santoso',   product: 'Laptop Pro X1',    total: 'Rp 12.500.000', status: 'paid' },
  { id: '#ORD-7820', customer: 'Dewi Rahayu',    product: 'Mouse Wireless',   total: 'Rp 245.000',    status: 'paid' },
  { id: '#ORD-7819', customer: 'Agus Permadi',   product: 'Monitor 4K 27"',   total: 'Rp 5.800.000',  status: 'pending' },
  { id: '#ORD-7818', customer: 'Siti Nurhaliza', product: 'Keyboard Mekanikal',total: 'Rp 1.200.000', status: 'pending' },
  { id: '#ORD-7817', customer: 'Rizki Pratama',  product: 'USB-C Hub 7-in-1', total: 'Rp 380.000',    status: 'cancelled' },
  { id: '#ORD-7816', customer: 'Lina Marlina',   product: 'Webcam HD 1080p',  total: 'Rp 620.000',    status: 'paid' },
  { id: '#ORD-7815', customer: 'Hendra Kusuma',  product: 'SSD NVMe 1TB',     total: 'Rp 1.750.000',  status: 'paid' },
];

const ACTIVITIES = [
  { color: '#6366f1', text: '<strong>Pengguna baru</strong> Budi Santoso mendaftar',       time: '2 menit lalu' },
  { color: '#10b981', text: '<strong>Pesanan #7821</strong> berhasil dibayar',              time: '14 menit lalu' },
  { color: '#f59e0b', text: '<strong>Stok rendah</strong> — Laptop Pro X1 tersisa 3 unit', time: '38 menit lalu' },
  { color: '#ef4444', text: '<strong>Pesanan #7817</strong> dibatalkan oleh pelanggan',    time: '1 jam lalu' },
  { color: '#6366f1', text: '<strong>Artikel baru</strong> diterbitkan oleh Editor',       time: '2 jam lalu' },
  { color: '#10b981', text: '<strong>Backup sistem</strong> berhasil diselesaikan',        time: '5 jam lalu' },
];

const CATEGORIES = [
  { name: 'Elektronik',    pct: 38, color: '#6366f1' },
  { name: 'Aksesoris',     pct: 26, color: '#10b981' },
  { name: 'Komputer',      pct: 20, color: '#f59e0b' },
  { name: 'Jaringan',      pct: 16, color: '#8b5cf6' },
];

const REVENUE_2026 = [48, 72, 61, 84, 95, 78, 110, 102, 88, 120, 135, 118];
const REVENUE_2025 = [35, 55, 49, 62, 74, 61,  80,  76,  68,  92,  98,  87];
const MONTHS       = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'];

/* ============================
   DOM HELPERS
   ============================ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ============================
   NAVIGATION
   ============================ */
function initNav() {
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const page = link.dataset.page;
      if (!page) return;

      $$('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      $$('.page').forEach(p => p.classList.remove('active'));
      const target = $(`#page-${page}`);
      if (target) target.classList.add('active');

      // Close sidebar on mobile
      if (window.innerWidth <= 900) closeSidebar();
    });
  });
}

/* ============================
   SIDEBAR TOGGLE
   ============================ */
function initSidebar() {
  const sidebar   = $('#sidebar');
  const menuBtn   = $('#menuBtn');
  const overlay   = $('#overlay');

  menuBtn.addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      toggleMobileSidebar();
    } else {
      document.body.classList.toggle('sidebar-collapsed');
    }
  });

  overlay.addEventListener('click', closeSidebar);
}

function toggleMobileSidebar() {
  $('#sidebar').classList.toggle('open');
  $('#overlay').classList.toggle('active');
  document.body.style.overflow = $('#sidebar').classList.contains('open') ? 'hidden' : '';
}

function closeSidebar() {
  $('#sidebar').classList.remove('open');
  $('#overlay').classList.remove('active');
  document.body.style.overflow = '';
}

/* ============================
   DARK MODE
   ============================ */
function initTheme() {
  const btn = $('#themeToggle');
  const saved = localStorage.getItem('ld-theme') || 'light';
  applyTheme(saved);

  btn.addEventListener('click', () => {
    const current = document.documentElement.dataset.theme || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('ld-theme', next);
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const btn = $('#themeToggle');
  if (theme === 'dark') {
    btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.title = 'Mode Terang';
  } else {
    btn.innerHTML = `<svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>`;
    btn.title = 'Mode Gelap';
  }
}

/* ============================
   CURRENT DATE
   ============================ */
function renderDate() {
  const el = $('#currentDate');
  if (!el) return;
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  el.textContent = new Date().toLocaleDateString('id-ID', opts);
}

/* ============================
   COUNTER ANIMATION
   ============================ */
function animateCounters() {
  $$('[data-target]').forEach(el => {
    const target  = parseInt(el.dataset.target, 10);
    const prefix  = el.dataset.prefix || '';
    const dur     = 1600;
    const step    = 16;
    const inc     = target / (dur / step);
    let current   = 0;

    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      el.textContent = prefix + Math.floor(current).toLocaleString('id-ID');
      if (current >= target) clearInterval(timer);
    }, step);
  });
}

/* ============================
   ACTIVITY LIST
   ============================ */
function renderActivities() {
  const list = $('#activityList');
  if (!list) return;

  ACTIVITIES.forEach((act, i) => {
    const li = document.createElement('li');
    li.className = 'activity-item';
    li.style.animationDelay = `${i * 80}ms`;
    li.innerHTML = `
      <span class="activity-dot" style="background:${act.color}"></span>
      <div class="activity-text">
        <p>${act.text}</p>
        <span class="activity-time">${act.time}</span>
      </div>`;
    list.appendChild(li);
  });
}

/* ============================
   ORDERS TABLE
   ============================ */
const STATUS_LABEL = { paid: 'Dibayar', pending: 'Menunggu', cancelled: 'Dibatalkan' };

function renderOrders(filter = 'all') {
  const tbody = $('#ordersBody');
  if (!tbody) return;

  const filtered = filter === 'all' ? ORDERS : ORDERS.filter(o => o.status === filter);
  tbody.innerHTML = '';

  filtered.forEach(order => {
    const tr = document.createElement('tr');
    tr.dataset.status = order.status;
    tr.innerHTML = `
      <td><code style="font-size:12px;color:var(--text-secondary)">${order.id}</code></td>
      <td>${order.customer}</td>
      <td>${order.product}</td>
      <td><strong>${order.total}</strong></td>
      <td><span class="status-badge status-badge--${order.status}">${STATUS_LABEL[order.status]}</span></td>
      <td><button class="action-btn">Detail</button></td>`;
    tbody.appendChild(tr);
  });
}

function initOrderFilter() {
  const sel = $('#orderFilter');
  if (!sel) return;
  sel.addEventListener('change', () => renderOrders(sel.value));
}

/* ============================
   REVENUE CHART (canvas)
   ============================ */
function drawRevenueChart() {
  const canvas = $('#revenueChart');
  if (!canvas) return;

  const ctx   = canvas.getContext('2d');
  const W     = canvas.parentElement.clientWidth  || 600;
  const H     = canvas.parentElement.clientHeight || 240;
  canvas.width  = W;
  canvas.height = H;

  const pad   = { top: 20, right: 20, bottom: 36, left: 52 };
  const chartW = W - pad.left - pad.right;
  const chartH = H - pad.top  - pad.bottom;

  const isDark   = document.documentElement.dataset.theme === 'dark';
  const gridColor = isDark ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)';
  const textColor = isDark ? '#64748b' : '#94a3b8';

  const maxVal = Math.max(...REVENUE_2026, ...REVENUE_2025) * 1.15;
  const xStep  = chartW / (MONTHS.length - 1);

  const toY = v => pad.top + chartH - (v / maxVal) * chartH;
  const toX = i => pad.left + i * xStep;

  ctx.clearRect(0, 0, W, H);

  // Grid lines
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  for (let t = 0; t <= 4; t++) {
    const y = pad.top + (chartH / 4) * t;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + chartW, y); ctx.stroke();
    ctx.fillStyle = textColor;
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';
    const label = Math.round(maxVal - (maxVal / 4) * t);
    ctx.fillText(label + 'jt', pad.left - 8, y + 4);
  }

  // X labels
  ctx.textAlign = 'center';
  MONTHS.forEach((m, i) => {
    ctx.fillStyle = textColor;
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText(m, toX(i), H - 8);
  });

  // Draw area + line
  const drawSeries = (data, color, alpha) => {
    // Area fill
    ctx.beginPath();
    data.forEach((v, i) => { i === 0 ? ctx.moveTo(toX(i), toY(v)) : ctx.lineTo(toX(i), toY(v)); });
    ctx.lineTo(toX(data.length - 1), pad.top + chartH);
    ctx.lineTo(toX(0), pad.top + chartH);
    ctx.closePath();
    ctx.fillStyle = `rgba(${hexToRgb(color)},${alpha})`;
    ctx.fill();

    // Line
    ctx.beginPath();
    data.forEach((v, i) => { i === 0 ? ctx.moveTo(toX(i), toY(v)) : ctx.lineTo(toX(i), toY(v)); });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Dots
    data.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(toX(i), toY(v), 4, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = isDark ? '#1e293b' : '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  };

  drawSeries(REVENUE_2025, '#e2e8f0', 0.2);
  drawSeries(REVENUE_2026, '#6366f1', 0.15);
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}

/* ============================
   DONUT CHART (canvas)
   ============================ */
function drawDonutChart() {
  const canvas = $('#donutChart');
  const legend = $('#donutLegend');
  if (!canvas || !legend) return;

  const W = canvas.parentElement.clientWidth || 260;
  const H = canvas.parentElement.clientHeight || 180;
  canvas.width  = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  const cx  = W / 2;
  const cy  = H / 2;
  const R   = Math.min(cx, cy) * 0.82;
  const r   = R * 0.58;

  const total  = CATEGORIES.reduce((s, c) => s + c.pct, 0);
  let startAng = -Math.PI / 2;

  ctx.clearRect(0, 0, W, H);

  CATEGORIES.forEach(cat => {
    const sweep = (cat.pct / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, R, startAng, startAng + sweep);
    ctx.closePath();
    ctx.fillStyle = cat.color;
    ctx.fill();
    startAng += sweep;
  });

  // Hole
  const isDark = document.documentElement.dataset.theme === 'dark';
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = isDark ? '#1e293b' : '#fff';
  ctx.fill();

  // Center label
  ctx.textAlign = 'center';
  ctx.fillStyle = isDark ? '#f1f5f9' : '#0f172a';
  ctx.font = 'bold 18px Inter, sans-serif';
  ctx.fillText(total + '%', cx, cy + 2);
  ctx.font = '11px Inter, sans-serif';
  ctx.fillStyle = isDark ? '#64748b' : '#94a3b8';
  ctx.fillText('Terjual', cx, cy + 18);

  // Legend
  legend.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="donut-swatch" style="background:${cat.color}"></span>
      <span class="donut-name">${cat.name}</span>
      <span class="donut-pct">${cat.pct}%</span>`;
    legend.appendChild(li);
  });
}

/* ============================
   SEARCH
   ============================ */
function initSearch() {
  const input = $('#searchInput');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.toLowerCase().trim();
    $$('#ordersBody tr').forEach(tr => {
      const text = tr.textContent.toLowerCase();
      tr.style.display = q === '' || text.includes(q) ? '' : 'none';
    });
  });
}

/* ============================
   NOTIFICATION BUTTON
   ============================ */
function initNotifBtn() {
  const btn = $('#notifBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    btn.querySelector('.notif-dot')?.remove();
  });
}

/* ============================
   RESIZE HANDLER
   ============================ */
let resizeTimer;
function onResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    drawRevenueChart();
    drawDonutChart();
  }, 120);
}

/* ============================
   REDRAW ON THEME CHANGE
   ============================ */
const themeObserver = new MutationObserver(() => {
  drawRevenueChart();
  drawDonutChart();
});

/* ============================
   INIT
   ============================ */
document.addEventListener('DOMContentLoaded', () => {
  renderDate();
  initNav();
  initSidebar();
  initTheme();
  renderActivities();
  renderOrders();
  initOrderFilter();
  initSearch();
  initNotifBtn();
  animateCounters();

  // Charts drawn after paint so container sizes are correct
  requestAnimationFrame(() => {
    drawRevenueChart();
    drawDonutChart();
  });

  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });

  window.addEventListener('resize', onResize);
});
