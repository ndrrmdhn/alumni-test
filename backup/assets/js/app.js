const MOCK_USERS = [
  { email: 'alumni@demo.test', password: 'demo', name: 'Ahmad Fauzi', role: 'alumni', generation: 2018, profession: 'Software Engineer', city: 'Yogyakarta' },
  { email: 'admin@demo.test', password: 'demo', name: 'Administrator', role: 'admin' },
];

function getBasePath() {
  const path = window.location.pathname;
  if (path.includes('/pages/alumni/')) return '../../';
  return path.includes('/pages/') ? '../' : '';
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('smamda_user') || 'null');
  } catch { return null; }
}

function getCurrentRole() {
  const user = getCurrentUser();
  return user ? user.role : null;
}

function isAdmin() { return getCurrentRole() === 'admin'; }
function isAlumni() { return getCurrentRole() === 'alumni'; }
function isLoggedIn() { return getCurrentUser() !== null; }

function loginAs(email, password) {
  const user = MOCK_USERS.find(u => u.email === email && u.password === password);
  if (!user) return null;
  const session = { email: user.email, name: user.name, role: user.role, generation: user.generation, profession: user.profession, city: user.city };
  localStorage.setItem('smamda_user', JSON.stringify(session));
  return session;
}

function registerAs(data) {
  const session = { email: data.email, name: data.fullname, role: 'alumni', generation: data.generation, profession: data.profession, city: data.city };
  localStorage.setItem('smamda_user', JSON.stringify(session));
  return session;
}

function logout() {
  localStorage.removeItem('smamda_user');
}

function redirectByRole() {
  const role = getCurrentRole();
  const base = getBasePath();
  if (role === 'admin') window.location.href = base + 'pages/admin/dashboard.html';
  else if (role === 'alumni') window.location.href = base + 'pages/alumni/dashboard.html';
  else window.location.href = base + 'index.html';
}

function requireRole(role) {
  const current = getCurrentRole();
  if (current !== role) { redirectByRole(); return false; }
  return true;
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileCloseBtn = document.getElementById('mobile-close-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('hidden');
      mobileOverlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
    const closeMenu = () => {
      mobileMenu.classList.add('hidden');
      mobileOverlay.classList.add('hidden');
      document.body.style.overflow = '';
    };
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMenu);
  }

  const mobileAccordionBtns = document.querySelectorAll('.mobile-accordion-btn');
  mobileAccordionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.accordion-icon');
      content.classList.toggle('hidden');
      if (icon) icon.classList.toggle('rotate-180');
    });
  });
}

function renderNavbar(activePage) {
  const base = getBasePath();
  const links = [
    { label:'Beranda', href:'index.html', key:'home' },
    { label:'Tentang', href:'pages/about.html', key:'about' },
    { label:'Alumni', href:'pages/alumni.html', key:'alumni' },
    { label:'Berita', href:'pages/news.html', key:'news' },
    { label:'Event', href:'pages/events.html', key:'events' },
    { label:'Cerita', href:'pages/stories.html', key:'stories' },
    { label:'Merchandise', href:'pages/merchandise.html', key:'merchandise' },
  ];
  const navLinks = links.map(l => {
    const href = base + l.href;
    const active = l.key === activePage;
    return `<a href="${href}" class="px-3 py-2 text-sm font-medium ${active ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'} rounded-lg transition-colors">${l.label}</a>`;
  }).join('');
  const mobileLinks = links.map(l => {
    const href = base + l.href;
    const active = l.key === activePage;
    return `<a href="${href}" class="flex items-center gap-3 px-3 py-2.5 text-sm font-medium ${active ? 'text-emerald-700 bg-emerald-50' : 'text-slate-600 hover:bg-slate-50'} rounded-xl transition-colors">${l.label}</a>`;
  }).join('');
  const cartCount = typeof Cart !== 'undefined' ? Cart.getCount() : 0;
  const user = getCurrentUser();
  const userInitials = user ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) : '';
  const dashboardHref = user ? (user.role === 'admin' ? base + 'pages/admin/dashboard.html' : base + 'pages/alumni/dashboard.html') : '';

  let authHTML = '';
  if (user) {
    authHTML = `
      <div class="relative" id="user-menu-wrap">
        <button id="user-menu-btn" class="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-slate-50 transition-colors">
          <div class="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">${userInitials}</div>
          <span class="text-sm font-medium text-slate-700 hidden xl:block">${user.name}</span>
          <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>
        </button>
        <div id="user-dropdown" class="hidden absolute right-0 mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-lg z-50 py-2">
          <div class="px-4 py-2 border-b border-slate-100">
            <p class="text-sm font-semibold text-slate-900">${user.name}</p>
            <p class="text-xs text-slate-500">${user.email}</p>
          </div>
          <a href="${dashboardHref}" class="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"/></svg>
            Dashboard
          </a>
          <button onclick="logout(); window.location.href='${base}index.html'" class="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 transition-colors">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>
            Keluar
          </button>
        </div>
      </div>`;
  } else {
    authHTML = `
      <a href="${base}pages/login.html" class="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-50 transition-colors">Masuk</a>
      <a href="${base}pages/register.html" class="btn-primary btn-sm">Daftar Alumni</a>`;
  }

  const mobileAuthHTML = user
    ? `<div class="p-4 border-t border-slate-100 space-y-3">
        <div class="flex items-center gap-3 px-4 py-3 bg-slate-50 rounded-xl">
          <div class="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-bold">${userInitials}</div>
          <div><p class="text-sm font-semibold text-slate-900">${user.name}</p><p class="text-xs text-slate-500">${user.role === 'admin' ? 'Administrator' : 'Alumni'}</p></div>
        </div>
        <a href="${dashboardHref}" class="btn-secondary w-full text-center text-sm">Dashboard</a>
        <button onclick="logout(); window.location.href='${base}index.html'" class="btn-secondary w-full text-center text-sm text-rose-600">Keluar</button>
      </div>`
    : `<div class="p-4 border-t border-slate-100 space-y-3">
        <a href="${base}pages/cart.html" class="btn-secondary w-full text-center text-sm">Keranjang <span class="ml-1 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-xs font-bold">${cartCount}</span></a>
        <a href="${base}pages/login.html" class="btn-secondary w-full text-center text-sm">Masuk</a>
        <a href="${base}pages/register.html" class="btn-primary w-full text-center text-sm">Daftar Alumni</a>
      </div>`;

  const html = `
  <nav id="navbar" class="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        <a href="${base}index.html" class="flex items-center gap-3 shrink-0">
          <div class="w-9 h-9 lg:w-10 lg:h-10 bg-emerald-700 rounded-xl flex items-center justify-center">
            <span class="text-white font-extrabold text-sm lg:text-base">M2</span>
          </div>
          <div class="hidden sm:block">
            <p class="text-sm lg:text-base font-bold text-slate-900 leading-tight">Alumni SMAMDA</p>
            <p class="text-[11px] lg:text-xs text-slate-500 leading-tight">SMA Muhammadiyah 2 Yogyakarta</p>
          </div>
        </a>
        <div class="hidden lg:flex items-center gap-1">${navLinks}</div>
        <div class="hidden lg:flex items-center gap-3">
          <a href="${base}pages/cart.html" class="relative p-2.5 rounded-xl hover:bg-slate-50 transition-colors" aria-label="Keranjang">
            <svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"/></svg>
            <span data-cart-count class="absolute -top-0.5 -right-0.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ${cartCount > 0 ? '' : 'hidden'}">${cartCount}</span>
          </a>
          ${authHTML}
        </div>
        <button id="mobile-menu-btn" class="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors" aria-label="Buka menu">
          <svg class="w-6 h-6 text-slate-700" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
        </button>
      </div>
    </div>
    <div id="mobile-overlay" class="hidden fixed inset-0 bg-black/40 z-40 lg:hidden"></div>
    <div id="mobile-menu" class="hidden fixed top-0 left-0 bottom-0 w-80 max-w-[85vw] bg-white z-50 shadow-2xl lg:hidden overflow-y-auto">
      <div class="flex items-center justify-between p-4 border-b border-slate-100">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 bg-emerald-700 rounded-xl flex items-center justify-center"><span class="text-white font-extrabold text-sm">M2</span></div>
          <div><p class="text-sm font-bold text-slate-900 leading-tight">Alumni SMAMDA</p><p class="text-[11px] text-slate-500 leading-tight">SMA Muhammadiyah 2 Yogyakarta</p></div>
        </div>
        <button id="mobile-close-btn" class="p-2 rounded-lg hover:bg-slate-100 transition-colors" aria-label="Tutup menu">
          <svg class="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="p-4 space-y-1">${mobileLinks}</div>
      ${mobileAuthHTML}
    </div>
  </nav>`;
  document.body.insertAdjacentHTML('afterbegin', html);
  initNavbar();

  if (user) {
    const btn = document.getElementById('user-menu-btn');
    const dd = document.getElementById('user-dropdown');
    if (btn && dd) {
      btn.addEventListener('click', (e) => { e.stopPropagation(); dd.classList.toggle('hidden'); });
      document.addEventListener('click', () => dd.classList.add('hidden'));
    }
  }
}

function renderFooter() {
  const base = getBasePath();
  const html = `
  <footer class="bg-slate-900 text-slate-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="py-12 lg:py-16 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
        <div class="col-span-2 md:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center"><span class="text-white font-extrabold text-sm">M2</span></div>
            <div><p class="text-sm font-bold text-white leading-tight">Alumni SMAMDA</p><p class="text-xs text-slate-400 leading-tight">SMA Muhammadiyah 2 Yogyakarta</p></div>
          </div>
          <p class="text-sm text-slate-400 leading-relaxed mt-4">Platform resmi komunitas alumni SMA Muhammadiyah 2 Yogyakarta untuk terhubung, berbagi, dan berkontribusi.</p>
          <div class="flex items-center gap-3 mt-6">
            <a href="#" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors" aria-label="Facebook"><svg class="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
            <a href="#" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors" aria-label="Instagram"><svg class="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
            <a href="#" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors" aria-label="YouTube"><svg class="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
            <a href="#" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors" aria-label="WhatsApp"><svg class="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
          </div>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-white mb-4">Platform</h3>
          <ul class="space-y-2.5">
            <li><a href="${base}pages/about.html" class="text-sm text-slate-400 hover:text-white transition-colors">Tentang Kami</a></li>
            <li><a href="${base}pages/alumni.html" class="text-sm text-slate-400 hover:text-white transition-colors">Direktori Alumni</a></li>
            <li><a href="${base}pages/news.html" class="text-sm text-slate-400 hover:text-white transition-colors">Berita & Artikel</a></li>
            <li><a href="${base}pages/events.html" class="text-sm text-slate-400 hover:text-white transition-colors">Event & Reuni</a></li>
            <li><a href="${base}pages/stories.html" class="text-sm text-slate-400 hover:text-white transition-colors">Cerita Alumni</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-white mb-4">Merchandise</h3>
          <ul class="space-y-2.5">
            <li><a href="${base}pages/merchandise.html" class="text-sm text-slate-400 hover:text-white transition-colors">Katalog Produk</a></li>
            <li><a href="${base}pages/cart.html" class="text-sm text-slate-400 hover:text-white transition-colors">Keranjang</a></li>
            <li><a href="#" class="text-sm text-slate-400 hover:text-white transition-colors">Kebijakan Pengembalian</a></li>
            <li><a href="#" class="text-sm text-slate-400 hover:text-white transition-colors">Panduan Pembelian</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-semibold text-white mb-4">Dukungan</h3>
          <ul class="space-y-2.5">
            <li><a href="#" class="text-sm text-slate-400 hover:text-white transition-colors">Pusat Bantuan</a></li>
            <li><a href="#" class="text-sm text-slate-400 hover:text-white transition-colors">Hubungi Kami</a></li>
            <li><a href="#" class="text-sm text-slate-400 hover:text-white transition-colors">Syarat & Ketentuan</a></li>
            <li><a href="#" class="text-sm text-slate-400 hover:text-white transition-colors">Kebijakan Privasi</a></li>
          </ul>
        </div>
      </div>
      <div class="py-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-slate-500">&copy; 2026 Alumni SMAMDA. Semua hak dilindungi.</p>
        <div class="flex items-center gap-4">
          <a href="#" class="text-xs text-slate-500 hover:text-slate-300 transition-colors">Kebijakan Privasi</a>
          <a href="#" class="text-xs text-slate-500 hover:text-slate-300 transition-colors">Syarat Penggunaan</a>
        </div>
      </div>
    </div>
  </footer>`;
  document.body.insertAdjacentHTML('beforeend', html);
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR',
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(amount);
}

function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-up');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );
  document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
}

function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-counter]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = el.dataset.counter;
          const numericTarget = parseInt(target.replace(/[^0-9]/g, ''));
          const suffix = target.replace(/[0-9,]/g, '');
          const duration = 2000;
          const startTime = performance.now();
          function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * numericTarget);
            el.textContent = current.toLocaleString('id-ID') + suffix;
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = target;
          }
          requestAnimationFrame(update);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((counter) => observer.observe(counter));
}

function getPlaceholderSVG(type, className) {
  const colors = { alumni:'emerald', event:'sky', news:'slate', product:'slate', story:'violet' };
  const c = colors[type] || 'slate';
  return `<div class="w-full h-full bg-gradient-to-br from-${c}-100 to-${c}-200 flex items-center justify-center"><svg class="w-16 h-16 text-${c}-300" fill="none" viewBox="0 0 24 24" stroke-width="0.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M3 3h12m-.75 4.5H21m-3.75 3H21m-3.75 3H21"/></svg></div>`;
}

function renderBreadcrumbs(items) {
  const base = getBasePath();
  return `<nav class="flex items-center gap-2 text-sm text-slate-500 mb-6" aria-label="Breadcrumb">
    <a href="${base}index.html" class="hover:text-emerald-600 transition-colors">Beranda</a>
    ${items.map(item => `<span class="text-slate-300">/</span>${item.href ? `<a href="${base}${item.href}" class="hover:text-emerald-600 transition-colors">${item.label}</a>` : `<span class="text-slate-700 font-medium">${item.label}</span>`}`).join('')}
  </nav>`;
}
