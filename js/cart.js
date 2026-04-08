/* ============================================
   CANADA PEPT — Shopping Cart
   ============================================ */

const Cart = {
  STORAGE_KEY: 'canadapept_cart',

  getItems() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_KEY)) || [];
    } catch { return []; }
  },

  save(items) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    this.updateBadge();
  },

  add(productId, name, mg, price, qty) {
    const items = this.getItems();
    const existing = items.find(i => i.productId === productId && i.mg === mg);
    if (existing) {
      existing.qty += qty;
    } else {
      items.push({ productId, name, mg, price, qty });
    }
    this.save(items);
    this.showNotification(name, mg, qty);
  },

  remove(index) {
    const items = this.getItems();
    items.splice(index, 1);
    this.save(items);
  },

  updateQty(index, qty) {
    const items = this.getItems();
    if (qty < 1) {
      items.splice(index, 1);
    } else {
      items[index].qty = qty;
    }
    this.save(items);
  },

  clear() {
    this.save([]);
  },

  getTotal() {
    return this.getItems().reduce((sum, i) => sum + (i.price * i.qty), 0);
  },

  getCount() {
    return this.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  getWhatsAppURL() {
    const items = this.getItems();
    if (items.length === 0) return '#';

    let msg = 'Olá! Gostaria de fazer o seguinte pedido:\n\n';
    items.forEach((item, i) => {
      const subtotal = item.price * item.qty;
      msg += `${i + 1}. *${item.name}* — ${item.mg}mg\n`;
      msg += `   Qtd: ${item.qty} | Subtotal: R$ ${Cart.formatPrice(subtotal)}\n\n`;
    });
    msg += `*Total do pedido: R$ ${Cart.formatPrice(this.getTotal())}*\n\nPoderia me ajudar a finalizar?`;

    return `https://wa.me/5511920051510?text=${encodeURIComponent(msg)}`;
  },

  formatPrice(value) {
    return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  },

  // Badge no header
  updateBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const count = this.getCount();
    badges.forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  // Notificação ao adicionar
  showNotification(name, mg, qty) {
    const existing = document.querySelector('.cart-notification');
    if (existing) existing.remove();

    const el = document.createElement('div');
    el.className = 'cart-notification';
    el.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m4.5 12.75 6 6 9-13.5"/>
      </svg>
      <div>
        <strong>${name} ${mg}mg</strong> (x${qty}) adicionado ao carrinho
      </div>
      <a href="carrinho.html" class="cart-notification__link">Ver carrinho</a>
    `;
    document.body.appendChild(el);

    requestAnimationFrame(() => el.classList.add('cart-notification--visible'));
    setTimeout(() => {
      el.classList.remove('cart-notification--visible');
      setTimeout(() => el.remove(), 300);
    }, 3500);
  }
};

// Atualizar badge ao carregar qualquer página
document.addEventListener('DOMContentLoaded', () => Cart.updateBadge());
