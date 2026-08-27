/* Admin Dashboard JavaScript Utilities */

function getAdminBasePath() {
  return '../../';
}

function initAdminSidebar() {
  const sidebar = document.getElementById('admin-sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarClose = document.getElementById('sidebar-close');
  const overlay = document.getElementById('admin-overlay');

  if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.add('open');
      overlay.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  }

  const closeSidebar = () => {
    sidebar.classList.remove('open');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  };

  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);
}

function renderAdminSidebar(activePage) {
  const base = getAdminBasePath();
  const groups = [
    { label:'OVERVIEW', items: [
      { label:'Dashboard', href:'dashboard.html', key:'dashboard', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>' }
    ]},
    { label:'ALUMNI', items: [
      { label:'Semua Alumni', href:'alumni.html', key:'alumni', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/>' },
      { label:'Verifikasi Alumni', href:'alumni-pending.html', key:'alumni-pending', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>' },
      { label:'Pengurus', href:'officials.html', key:'officials', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"/>' }
    ]},
    { label:'CONTENT', items: [
      { label:'Berita', href:'news.html', key:'admin-news', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5"/>' },
      { label:'Gallery', href:'gallery.html', key:'gallery', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"/>' },
      { label:'Cerita Alumni', href:'stories.html', key:'admin-stories', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/>' },
      { label:'Video', href:'videos.html', key:'videos', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"/>' }
    ]},
    { label:'EVENT', items: [
      { label:'Semua Event', href:'events.html', key:'admin-events', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/>' },
      { label:'Peserta Event', href:'event-participants.html', key:'event-participants', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/>' }
    ]},
    { label:'COMMERCE', items: [
      { label:'Produk', href:'products.html', key:'admin-products', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>' },
      { label:'Kategori', href:'categories.html', key:'categories', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M9.568 3H5.25A2.25 2.25 0 0 0 3 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 0 0 5.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 0 0 9.568 3Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M6 6h.008v.008H6V6Z"/>' },
      { label:'Pesanan', href:'orders.html', key:'orders', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/>' }
    ]},
    { label:'SYSTEM', items: [
      { label:'Kartu Alumni', href:'alumni-cards.html', key:'alumni-cards', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"/>' },
      { label:'Pengaturan', href:'settings.html', key:'settings', icon:'<path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>' }
    ]},
  ];

  let navHTML = '';
  groups.forEach(group => {
    if (group.label) {
      navHTML += `<div class="sidebar-nav-group-label mt-4 mb-1">${group.label}</div>`;
    }
    group.items.forEach(item => {
      const isActive = item.key === activePage;
      navHTML += `<a href="${base}pages/admin/${item.href}" class="sidebar-nav-item ${isActive ? 'active' : ''}">
        <svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="${item.icon}"/>
        </svg>
        ${item.label}
      </a>`;
    });
  });

  return `
  <aside id="admin-sidebar" class="admin-sidebar">
    <div class="sidebar-logo">
      <a href="${base}index.html" class="flex items-center gap-3">
        <div class="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center shrink-0">
          <span class="text-white font-extrabold text-sm">M2</span>
        </div>
        <div class="min-w-0">
          <p class="text-sm font-bold text-white leading-tight truncate">IKAMUHA</p>
          <p class="text-[11px] text-slate-400 leading-tight">Admin Dashboard</p>
        </div>
      </a>
      <button id="sidebar-close" class="lg:hidden p-1 rounded-lg hover:bg-slate-800 transition-colors ml-auto shrink-0" aria-label="Tutup sidebar">
        <svg class="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
      </button>
    </div>
    <nav class="sidebar-nav">
      ${navHTML}
    </nav>
    <div class="sidebar-footer">
      <a href="${base}index.html" class="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>
        Lihat Website
      </a>
    </div>
  </aside>`;
}

function renderAdminTopbar(pageTitle, breadcrumbs) {
  const base = getAdminBasePath();
  const bcHTML = breadcrumbs ? breadcrumbs.map(b => {
    if (b.href) return `<a href="${base}pages/admin/${b.href}">${b.label}</a>`;
    return `<span class="text-slate-700 font-medium">${b.label}</span>`;
  }).join('<span class="separator">/</span>') : '';

  const user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  const adminName = user ? user.name : 'Admin IKAMUHA';
  const adminEmail = user ? user.email : 'admin@demo.test';
  const adminInitials = adminName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

  return `
  <header class="admin-topbar">
    <div class="flex items-center gap-4">
      <button id="sidebar-toggle" class="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors" aria-label="Buka sidebar">
        <svg class="w-5 h-5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg>
      </button>
      <div>
        <h1 class="text-lg font-bold text-slate-900">${pageTitle}</h1>
        ${bcHTML ? `<div class="admin-breadcrumb mt-0.5"><a href="${base}pages/admin/dashboard.html">Dashboard</a><span class="separator">/</span>${bcHTML}</div>` : ''}
      </div>
    </div>
    <div class="flex items-center gap-3">
      <div class="relative">
        <button id="notification-btn" class="relative p-2 rounded-lg hover:bg-slate-100 transition-colors" aria-label="Notifikasi">
          <svg class="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"/></svg>
          <span class="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full"></span>
        </button>
      </div>
      <div class="relative">
        <button id="profile-btn" class="flex items-center gap-3 p-1.5 pr-3 rounded-xl hover:bg-slate-100 transition-colors">
          <div class="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-xs font-bold">${adminInitials}</div>
          <span class="hidden sm:block text-sm font-medium text-slate-700">${adminName}</span>
          <svg class="w-4 h-4 text-slate-400 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>
        </button>
        <div id="profile-dropdown" class="admin-dropdown">
          <div class="px-4 py-3 border-b border-slate-100">
            <p class="text-sm font-semibold text-slate-900">${adminName}</p>
            <p class="text-xs text-slate-500">${adminEmail}</p>
          </div>
          <a href="${base}pages/admin/settings.html" class="admin-dropdown-item">
            <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>
            Pengaturan
          </a>
          <button class="admin-dropdown-item w-full text-left" onclick="adminLogout()">
            <svg class="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>
            Keluar
          </button>
        </div>
      </div>
    </div>
  </header>`;
}

function initProfileDropdown() {
  const btn = document.getElementById('profile-btn');
  const dropdown = document.getElementById('profile-dropdown');
  if (btn && dropdown) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      dropdown.classList.toggle('show');
    });
    document.addEventListener('click', () => {
      dropdown.classList.remove('show');
    });
  }
}

function adminLogout() {
  logout();
  showAdminToast('Berhasil keluar dari dashboard.', 'info');
  setTimeout(() => {
    window.location.href = '../../index.html';
  }, 800);
}

/* Toast for admin */
function showAdminToast(message, type = 'success') {
  const container = document.getElementById('admin-toast') || (() => {
    const c = document.createElement('div');
    c.id = 'admin-toast';
    c.className = 'fixed bottom-6 right-6 z-[200] flex flex-col gap-3';
    document.body.appendChild(c);
    return c;
  })();

  const toast = document.createElement('div');
  const colors = type === 'success' ? 'bg-emerald-600' : type === 'error' ? 'bg-rose-600' : type === 'warning' ? 'bg-amber-600' : 'bg-slate-800';
  const icons = {
    success: '<path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/>',
    error: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/>',
    warning: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/>',
    info: '<path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"/>'
  };
  toast.className = `flex items-center gap-3 px-5 py-3 ${colors} text-white text-sm font-medium rounded-xl shadow-lg animate-slide-in`;
  toast.innerHTML = `<svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">${icons[type] || icons.info}</svg><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* Modal */
function showModal(title, bodyHTML, footerHTML, size = '') {
  let overlay = document.getElementById('admin-modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'admin-modal-overlay';
    overlay.className = 'admin-modal-overlay';
    document.body.appendChild(overlay);
  }

  const sizeClass = size === 'lg' ? 'max-w-2xl' : size === 'xl' ? 'max-w-4xl' : 'max-w-lg';
  overlay.innerHTML = `
    <div class="admin-modal ${sizeClass}" onclick="event.stopPropagation()">
      <div class="admin-modal-header">
        <h3 class="text-lg font-bold text-slate-900">${title}</h3>
        <button onclick="hideModal()" class="p-1.5 rounded-lg hover:bg-slate-100 transition-colors" aria-label="Tutup">
          <svg class="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="admin-modal-body">${bodyHTML}</div>
      ${footerHTML ? `<div class="admin-modal-footer">${footerHTML}</div>` : ''}
    </div>`;

  overlay.classList.add('show');
  overlay.onclick = (e) => {
    if (e.target === overlay) hideModal();
  };
  document.body.style.overflow = 'hidden';
}

function hideModal() {
  const overlay = document.getElementById('admin-modal-overlay');
  if (overlay) {
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }
}

/* Confirm dialog */
function showConfirm(title, message, onConfirm, confirmLabel = 'Ya, Lanjutkan', type = 'danger') {
  const btnColor = type === 'danger' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700';
  const bodyHTML = `<p class="text-sm text-slate-600">${message}</p>`;
  const footerHTML = `
    <button onclick="hideModal()" class="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">Batal</button>
    <button onclick="${onConfirm}(); hideModal();" class="px-4 py-2.5 text-sm font-medium text-white ${btnColor} rounded-lg transition-colors">${confirmLabel}</button>`;
  showModal(title, bodyHTML, footerHTML);
}

/* Pagination helper */
function renderAdminPagination(currentPage, totalPages, onPageChange) {
  if (totalPages <= 1) return '';
  let buttons = '';

  buttons += `<button class="admin-pagination-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="${onPageChange}(${currentPage - 1})">Sebelumnya</button>`;

  const maxVisible = 5;
  let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages, start + maxVisible - 1);
  if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);

  if (start > 1) {
    buttons += `<button class="admin-pagination-btn" onclick="${onPageChange}(1)">1</button>`;
    if (start > 2) buttons += `<span class="px-2 text-slate-400">...</span>`;
  }

  for (let i = start; i <= end; i++) {
    buttons += `<button class="admin-pagination-btn ${i === currentPage ? 'active' : ''}" onclick="${onPageChange}(${i})">${i}</button>`;
  }

  if (end < totalPages) {
    if (end < totalPages - 1) buttons += `<span class="px-2 text-slate-400">...</span>`;
    buttons += `<button class="admin-pagination-btn" onclick="${onPageChange}(${totalPages})">${totalPages}</button>`;
  }

  buttons += `<button class="admin-pagination-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="${onPageChange}(${currentPage + 1})">Selanjutnya</button>`;

  return `<div class="admin-pagination"><span class="text-sm text-slate-500">Halaman ${currentPage} dari ${totalPages}</span><div class="flex items-center gap-1">${buttons}</div></div>`;
}

/* Data badge helper */
function statusBadge(status) {
  const labels = {
    verified: 'Terverifikasi', pending: 'Menunggu', rejected: 'Ditolak', active: 'Aktif',
    inactive: 'Non-aktif', draft: 'Draft', published: 'Dipublikasikan', archived: 'Diarsipkan',
    paid: 'Dibayar', failed: 'Gagal', refunded: 'Dikembalikan', new: 'Baru', processing: 'Diproses',
    ready: 'Siap Kirim', shipped: 'Dikirim', completed: 'Selesai', cancelled: 'Dibatalkan',
    available: 'Tersedia', low_stock: 'Stok Menipis', out_of_stock: 'Stok Habis',
    registered: 'Terdaftar', attended: 'Hadir', absent: 'Tidak Hadir',
    upcoming: 'Mendatang', ongoing: 'Berlangsung',
  };
  return `<span class="status-badge ${status}">${labels[status] || status}</span>`;
}

/* Format currency */
function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR',
    minimumFractionDigits: 0, maximumFractionDigits: 0,
  }).format(amount);
}

/* Simple bar chart (CSS-based) */
function renderBarChart(containerId, labels, data, color = 'bg-emerald-500') {
  const container = document.getElementById(containerId);
  if (!container) return;
  const max = Math.max(...data);
  const html = data.map((val, i) => {
    const h = max > 0 ? (val / max) * 100 : 0;
    return `<div class="flex flex-col items-center gap-1 flex-1">
      <div class="w-full flex items-end justify-center" style="height: 120px;">
        <div class="w-full max-w-[32px] ${color} rounded-t transition-all duration-500 chart-bar" style="height: ${h}%;" title="${val}"></div>
      </div>
      <span class="text-[10px] text-slate-500 font-medium">${labels[i]}</span>
    </div>`;
  }).join('');
  container.innerHTML = html;
}

/* Init common admin page */
function initAdminPage(activePage, pageTitle, breadcrumbs) {
  if (typeof requireRole === 'function' && !requireRole('admin')) return;
  document.getElementById('admin-layout').innerHTML = `
    ${renderAdminSidebar(activePage)}
    <div class="lg:ml-64 flex flex-col min-h-screen">
      <div id="admin-overlay" class="admin-overlay"></div>
      ${renderAdminTopbar(pageTitle, breadcrumbs)}
      <main class="admin-main p-4 lg:p-6" id="admin-content"></main>
    </div>`;
  initAdminSidebar();
  initProfileDropdown();
}
