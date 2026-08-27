const Cart = {
  KEY: 'smamda_cart',

  getAll() {
    try {
      return JSON.parse(localStorage.getItem(this.KEY)) || [];
    } catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
    window.dispatchEvent(new CustomEvent('cart-updated'));
  },

  add(product, variant, size, qty = 1) {
    const items = this.getAll();
    const key = `${product.id}-${variant}-${size}`;
    const existing = items.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ key, productId: product.id, name: product.name, price: product.price, category: product.category, variant, size, qty, image: product.image });
    }
    this.save(items);
    showToast(`${product.name} ditambahkan ke keranjang`);
  },

  updateQty(key, qty) {
    const items = this.getAll();
    const item = items.find(i => i.key === key);
    if (!item) return;
    if (qty <= 0) {
      this.remove(key);
      return;
    }
    item.qty = qty;
    this.save(items);
  },

  remove(key) {
    const items = this.getAll().filter(i => i.key !== key);
    this.save(items);
    showToast('Produk dihapus dari keranjang');
  },

  clear() {
    localStorage.removeItem(this.KEY);
    this.updateBadge();
    window.dispatchEvent(new CustomEvent('cart-updated'));
  },

  getTotal() {
    return this.getAll().reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  getCount() {
    return this.getAll().reduce((sum, i) => sum + i.qty, 0);
  },

  updateBadge() {
    document.querySelectorAll('[data-cart-count]').forEach(el => {
      const count = this.getCount();
      el.textContent = count;
      el.classList.toggle('hidden', count === 0);
    });
  }
};

function showToast(message, type = 'success') {
  const existing = document.getElementById('toast-container');
  let container = existing;
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed bottom-6 right-6 z-[100] flex flex-col gap-3';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  const colors = type === 'success' ? 'bg-emerald-600' : type === 'error' ? 'bg-rose-600' : 'bg-slate-800';
  toast.className = `flex items-center gap-3 px-5 py-3 ${colors} text-white text-sm font-medium rounded-xl shadow-lg animate-slide-in`;
  const icon = type === 'success'
    ? '<svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>'
    : '<svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/></svg>';
  toast.innerHTML = icon + '<span>' + message + '</span>';
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
