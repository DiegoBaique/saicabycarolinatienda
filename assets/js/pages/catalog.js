/**
 * Lógica interactiva del catálogo y filtros (pages/catalogo.html).
 */
(function (global) {
  'use strict';

  const CAT_SLUG_MAP = {
    all: 'all',
    lenceria: 'Lencería',
    'trajes-de-bano': 'Trajes de baño',
    vestidos: 'Vestidos',
    formal: 'Moda formal',
    casual: 'Moda casual',
  };

  function initCatalog() {
    const Data = global.SAICA_DATA;
    const Store = global.SAICA_STORE;
    const App = global.SAICA_APP;

    const params = new URLSearchParams(window.location.search);
    const catParam = (params.get('cat') || 'all').toLowerCase();
    const queryParam = params.get('q') || '';

    let activeCat = CAT_SLUG_MAP[catParam] || 'all';
    let selectedSizes = new Set();
    let filterInStock = true;
    let filterBespoke = true;
    let searchTerm = queryParam;
    let sortBy = 'featured';

    const grid = document.getElementById('catalog-grid');
    const countEl = document.getElementById('product-count');
    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('sort-select');
    const inStockCheck = document.getElementById('filter-in-stock');
    const bespokeCheck = document.getElementById('filter-bespoke');

    if (searchInput && searchTerm) {
      searchInput.value = searchTerm;
    }

    function syncCategoryTabs() {
      document.querySelectorAll('.cat-tab').forEach((tab) => {
        const isActive = tab.getAttribute('data-cat-tab') === activeCat;
        tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        tab.className = isActive
          ? 'cat-tab px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change'
          : 'cat-tab px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change';
      });
    }

    function syncSizeButtons() {
      document.querySelectorAll('.size-filter').forEach((btn) => {
        const size = btn.getAttribute('data-size-filter');
        const active = selectedSizes.has(size);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        if (size === 'A medida') {
          btn.className = active
            ? 'size-filter px-3 py-1.5 rounded-sm border-2 border-light-primary bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm'
            : 'size-filter px-3 py-1.5 rounded-sm border border-transparent bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:border-light-primary';
        } else {
          btn.className = active
            ? 'size-filter px-3 py-1.5 rounded-sm border-2 border-light-primary bg-light-surface-container font-label text-label-sm text-light-primary'
            : 'size-filter px-3 py-1.5 rounded-sm border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:border-light-primary';
        }
      });
    }

    function render() {
      const term = searchTerm.trim().toLowerCase();
      let list = Data.products.filter((p) => {
        const matchCat = activeCat === 'all' || p.cat === activeCat;
        const matchSearch =
          !term || p.name.toLowerCase().includes(term) || p.cat.toLowerCase().includes(term);
        const matchSize =
          selectedSizes.size === 0 || p.sizes.some((s) => selectedSizes.has(s));
        const matchAvail =
          (filterInStock && p.inStock) || (filterBespoke && p.bespoke);
        return matchCat && matchSearch && matchSize && matchAvail;
      });

      if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
      if (sortBy === 'discount') list.sort((a, b) => b.discount - a.discount);

      countEl.textContent = `Mostrando ${list.length} ${list.length === 1 ? 'prenda' : 'prendas'}`;

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="col-span-full rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span class="material-symbols-outlined text-headline-lg text-light-primary" aria-hidden="true">search_off</span>
            <p class="font-title text-title-md text-light-on-surface">No encontramos prendas con los filtros actuales.</p>
            <button id="empty-reset-btn" type="button" class="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">
              Ver todas las colecciones
            </button>
          </div>`;
        const emptyBtn = document.getElementById('empty-reset-btn');
        if (emptyBtn) {
          emptyBtn.addEventListener('click', resetAll);
        }
        return;
      }

      grid.innerHTML = list
        .map((p) => {
          const detailUrl = Store.resolvePath('pages/producto.html?id=' + encodeURIComponent(p.id));
          const imgUrl = Store.resolvePath(p.img);
          const waUrl = `https://wa.me/${Data.whatsappNumber}?text=${encodeURIComponent(
            'Hola SAICA, quiero consultar disponibilidad de: ' + p.name
          )}`;
          return `
          <article class="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col h-full">
            <div class="relative aspect-[3/4] overflow-hidden bg-light-surface-container">
              <a href="${detailUrl}" class="block w-full h-full">
                <img src="${imgUrl}" alt="${App.escapeHtml(p.name)}" loading="lazy" width="450" height="600" class="w-full h-full object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-105">
              </a>
              ${
                p.discount
                  ? `<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm tabular-nums">-${p.discount}%</span>`
                  : ''
              }
              <button type="button" data-product-id="${p.id}" aria-label="Guardar ${App.escapeHtml(p.name)} en favoritos" class="fav-btn absolute top-3 right-3 w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-on-surface flex items-center justify-center border border-light-outline-variant hover:text-light-primary">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">favorite</span>
              </button>
            </div>
            <div class="p-gutter-md flex flex-col flex-1 gap-gutter-sm">
              <div class="flex items-center justify-between gap-gutter-xs">
                <span class="font-label text-label-sm uppercase text-light-primary">${App.escapeHtml(p.cat)}</span>
                <span class="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  <span class="material-symbols-outlined text-body-md text-light-primary" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">star</span> ${App.escapeHtml(p.rating)}
                </span>
              </div>
              <h3 class="font-title text-title-md text-light-on-surface">
                <a href="${detailUrl}" class="hover:text-light-primary transition-colors">${App.escapeHtml(p.name)}</a>
              </h3>
              <div class="flex items-baseline gap-gutter-sm">
                <span class="font-title text-title-md text-light-primary tabular-nums">${Store.formatCOP(p.price)}</span>
                ${
                  p.oldPrice
                    ? `<span class="font-body text-body-md text-light-on-surface-variant line-through tabular-nums">${Store.formatCOP(p.oldPrice)}</span>`
                    : ''
                }
              </div>
              <div class="mt-auto pt-gutter-sm flex flex-col gap-gutter-xs">
                <button type="button" data-catalog-add="${p.id}" class="w-full py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg text-center hover:bg-light-primary-container transition-colors">
                  Agregar al carrito
                </button>
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-4 rounded-full border border-light-outline-variant text-light-on-surface font-label text-label-sm text-center hover:bg-light-surface-container transition-colors">
                  Comprar por WhatsApp
                </a>
              </div>
            </div>
          </article>`;
        })
        .join('');

      App.renderFavsUI();
    }

    function resetAll() {
      activeCat = 'all';
      selectedSizes.clear();
      filterInStock = true;
      filterBespoke = true;
      searchTerm = '';
      sortBy = 'featured';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      if (inStockCheck) inStockCheck.checked = true;
      if (bespokeCheck) bespokeCheck.checked = true;
      syncCategoryTabs();
      syncSizeButtons();
      render();
    }

    document.querySelectorAll('.cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCat = tab.getAttribute('data-cat-tab');
        syncCategoryTabs();
        render();
      });
    });

    document.querySelectorAll('.size-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        const size = btn.getAttribute('data-size-filter');
        if (selectedSizes.has(size)) selectedSizes.delete(size);
        else selectedSizes.add(size);
        syncSizeButtons();
        render();
      });
    });

    if (inStockCheck) {
      inStockCheck.addEventListener('change', (e) => {
        filterInStock = e.target.checked;
        render();
      });
    }

    if (bespokeCheck) {
      bespokeCheck.addEventListener('change', (e) => {
        filterBespoke = e.target.checked;
        render();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value;
        render();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        render();
      });
    }

    grid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-catalog-add]');
      if (!addBtn) return;
      const prod = Data.products.find((p) => p.id === addBtn.getAttribute('data-catalog-add'));
      if (!prod) return;
      Store.cart.add({ id: prod.id, name: prod.name, price: prod.price, size: 'M', img: prod.img });
      App.openCartDrawer();
    });

    const resetBtn = document.getElementById('reset-filters');
    if (resetBtn) {
      resetBtn.addEventListener('click', resetAll);
    }

    syncCategoryTabs();
    syncSizeButtons();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCatalog);
  } else {
    initCatalog();
  }
})(window);
