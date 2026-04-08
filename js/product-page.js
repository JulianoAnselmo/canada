/* ============================================
   CANADA PEPT — Product Page
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = productId ? PRODUCTS[productId] : null;

  const contentEl = document.getElementById('product-content');
  const notFoundEl = document.getElementById('product-notfound');
  const breadcrumbName = document.getElementById('breadcrumb-name');
  const relatedSection = document.getElementById('related-section');
  const relatedGrid = document.getElementById('related-grid');

  if (!product) {
    contentEl.style.display = 'none';
    notFoundEl.style.display = 'block';
    return;
  }

  // Update page title and meta
  document.title = `${product.name} — Canada Pept`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.content = `${product.name}: ${product.description.substring(0, 150)}...`;

  // Breadcrumb
  breadcrumbName.textContent = product.name;

  // Format price
  function formatPrice(value) {
    return value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  // Build highlights HTML
  const highlightsHTML = product.highlights.map(h =>
    `<li class="product__highlight">
      <svg class="product__highlight-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
      </svg>
      ${h}
    </li>`
  ).join('');

  // Build variants HTML
  const variantsHTML = product.variants.map((v, i) =>
    `<label class="variant ${i === 0 ? 'variant--selected' : ''}" data-index="${i}">
      <input type="radio" name="variant" value="${i}" ${i === 0 ? 'checked' : ''} class="sr-only">
      <div class="variant__mg">
        <span class="variant__mg-value">${v.mg}</span>
        <span class="variant__mg-unit">mg</span>
      </div>
      <div class="variant__price">R$ ${formatPrice(v.price)}</div>
    </label>`
  ).join('');

  // Initial selected
  const firstVariant = product.variants[0];

  // Build WhatsApp URL
  function getWhatsAppURL(variant, qty) {
    const total = variant.price * qty;
    const qtyText = qty > 1 ? `${qty} unidades` : `1 unidade`;
    const msg = encodeURIComponent(
      `Olá! Gostaria de fazer um pedido:\n\n*${product.name}* — ${variant.mg}mg\nQuantidade: ${qtyText}\nValor total: R$ ${formatPrice(total)}\n\nPoderia me ajudar?`
    );
    return `https://wa.me/5511920051510?text=${msg}`;
  }

  // Render product
  contentEl.innerHTML = `
    <div class="product__layout">
      <div class="product__info">
        <span class="card__category">${product.categoryLabel}</span>
        <h1 class="product__name">${product.name}</h1>
        <p class="product__description">${product.description}</p>
        <ul class="product__highlights">
          ${highlightsHTML}
        </ul>
      </div>
      <div class="product__order">
        <div class="product__order-card">
          <h3 class="product__order-title">Selecione a Concentracao</h3>
          <div class="product__variants">
            ${variantsHTML}
          </div>
          <div class="product__quantity">
            <span class="product__quantity-label">Quantidade</span>
            <div class="quantity-selector">
              <button class="quantity-selector__btn" id="qty-minus" type="button">-</button>
              <input class="quantity-selector__input" id="qty-input" type="number" value="1" min="1" max="99" readonly>
              <button class="quantity-selector__btn" id="qty-plus" type="button">+</button>
            </div>
          </div>
          <div class="product__order-summary">
            <div class="product__order-selected">
              <span class="product__order-label">Selecionado</span>
              <span class="product__order-value" id="selected-summary">${product.name} — ${firstVariant.mg}mg</span>
            </div>
            <div class="product__order-selected">
              <span class="product__order-label">Valor unitario</span>
              <span class="product__order-value" id="selected-unit-price">R$ ${formatPrice(firstVariant.price)}</span>
            </div>
            <div class="product__order-total">
              <span class="product__order-label">Total</span>
              <span class="product__order-price" id="selected-price">R$ ${formatPrice(firstVariant.price)}</span>
            </div>
          </div>
          <button class="btn btn--primary btn--lg product__order-btn" id="add-to-cart-btn" type="button">
            <svg class="btn__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.66-7.43H5.12"/></svg>
            Adicionar ao Carrinho
          </button>
          <a href="${getWhatsAppURL(firstVariant, 1)}" class="btn btn--secondary btn--lg product__order-btn" id="whatsapp-btn" target="_blank" rel="noopener" style="margin-top: 0;">
            <svg class="btn__icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            Comprar Direto via WhatsApp
          </a>
          <p class="product__order-note">Adicione ao carrinho para combinar varios produtos em um pedido, ou compre direto pelo WhatsApp.</p>
        </div>
      </div>
    </div>
  `;

  // State
  let selectedVariantIdx = 0;
  let quantity = 1;

  const variants = contentEl.querySelectorAll('.variant');
  const summaryEl = document.getElementById('selected-summary');
  const unitPriceEl = document.getElementById('selected-unit-price');
  const priceEl = document.getElementById('selected-price');
  const whatsappBtn = document.getElementById('whatsapp-btn');
  const qtyInput = document.getElementById('qty-input');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');

  function updateOrder() {
    const variant = product.variants[selectedVariantIdx];
    const total = variant.price * quantity;
    summaryEl.textContent = `${product.name} — ${variant.mg}mg x${quantity}`;
    unitPriceEl.textContent = `R$ ${formatPrice(variant.price)}`;
    priceEl.textContent = `R$ ${formatPrice(total)}`;
    qtyInput.value = quantity;
    whatsappBtn.href = getWhatsAppURL(variant, quantity);
  }

  // Variant selection
  variants.forEach(label => {
    label.addEventListener('click', () => {
      variants.forEach(v => v.classList.remove('variant--selected'));
      label.classList.add('variant--selected');
      selectedVariantIdx = parseInt(label.dataset.index);
      updateOrder();
    });
  });

  // Quantity controls
  qtyMinus.addEventListener('click', () => {
    if (quantity > 1) { quantity--; updateOrder(); }
  });

  qtyPlus.addEventListener('click', () => {
    if (quantity < 99) { quantity++; updateOrder(); }
  });

  // Add to cart com confirmação visual
  const addToCartBtn = document.getElementById('add-to-cart-btn');
  addToCartBtn.addEventListener('click', () => {
    const variant = product.variants[selectedVariantIdx];
    Cart.add(productId, product.name, variant.mg, variant.price, quantity);

    // Feedback visual no botão
    const originalHTML = addToCartBtn.innerHTML;
    addToCartBtn.innerHTML = `
      <svg class="btn__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.75 6 6 9-13.5"/></svg>
      Adicionado!
    `;
    addToCartBtn.style.backgroundColor = '#16a34a';
    addToCartBtn.style.pointerEvents = 'none';

    setTimeout(() => {
      addToCartBtn.innerHTML = originalHTML;
      addToCartBtn.style.backgroundColor = '';
      addToCartBtn.style.pointerEvents = '';
    }, 1500);
  });

  // Related products
  const related = Object.entries(PRODUCTS)
    .filter(([id, p]) => p.category === product.category && id !== productId)
    .slice(0, 3);

  if (related.length > 0) {
    relatedSection.style.display = '';
    relatedGrid.innerHTML = related.map(([id, p]) => `
      <a href="produto.html?id=${id}" class="card card--product" style="text-decoration:none;">
        <span class="card__category">${p.categoryLabel}</span>
        <h3 class="card__title">${p.name}</h3>
        <p class="card__text">${p.description.substring(0, 100)}...</p>
        <div class="card__action">
          <span class="btn btn--outline-primary btn--sm">Comprar</span>
        </div>
      </a>
    `).join('');
  }
});
