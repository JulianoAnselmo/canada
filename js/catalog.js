/* ============================================
   CANADA PEPT — Catálogo: Filtros, Busca e Ordenação
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const filterContainer = document.querySelector('.filter');
  const productCards = Array.from(document.querySelectorAll('.card--product'));
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');
  const emptyEl = document.getElementById('catalog-empty');
  const grid = productCards[0]?.parentElement;

  if (!filterContainer || productCards.length === 0) return;

  const pills = filterContainer.querySelectorAll('.filter__pill');
  const countEl = document.getElementById('catalog-count');
  let activeCategory = 'all';
  let searchTerm = '';

  function getCardPrice(card) {
    const priceEl = card.querySelector('.card__price');
    if (!priceEl) return 0;
    const text = priceEl.textContent.replace(/[^\d,]/g, '').replace(',', '.');
    return parseFloat(text) || 0;
  }

  function getCardName(card) {
    const titleEl = card.querySelector('.card__title');
    return titleEl ? titleEl.textContent.trim().toLowerCase() : '';
  }

  function applyFilters() {
    let visibleCount = 0;

    productCards.forEach(card => {
      const cardCategory = card.dataset.category;
      const cardName = getCardName(card);
      const cardText = card.textContent.toLowerCase();

      const matchesCategory = activeCategory === 'all' || cardCategory === activeCategory;
      const matchesSearch = searchTerm === '' || cardText.includes(searchTerm);

      if (matchesCategory && matchesSearch) {
        card.style.display = '';
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        requestAnimationFrame(() => {
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        });
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (emptyEl) {
      emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    if (countEl) {
      if (searchTerm || activeCategory !== 'all') {
        countEl.textContent = `${visibleCount} produto${visibleCount !== 1 ? 's' : ''} encontrado${visibleCount !== 1 ? 's' : ''}`;
        countEl.style.display = 'block';
      } else {
        countEl.textContent = `Exibindo todos os ${visibleCount} produtos`;
        countEl.style.display = 'block';
      }
    }
  }

  function applySort(value) {
    if (!grid || value === 'default') return;

    const sorted = [...productCards].sort((a, b) => {
      switch (value) {
        case 'name-asc':
          return getCardName(a).localeCompare(getCardName(b), 'pt-BR');
        case 'name-desc':
          return getCardName(b).localeCompare(getCardName(a), 'pt-BR');
        case 'price-asc':
          return getCardPrice(a) - getCardPrice(b);
        case 'price-desc':
          return getCardPrice(b) - getCardPrice(a);
        default:
          return 0;
      }
    });

    sorted.forEach(card => grid.appendChild(card));
    applyFilters();
  }

  // Filtros por categoria
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('filter__pill--active'));
      pill.classList.add('filter__pill--active');
      activeCategory = pill.dataset.category;
      applyFilters();
    });
  });

  // Busca
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  // Ordenação
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      applySort(sortSelect.value);
    });
  }
});
