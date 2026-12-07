/**
 * Lógica interactiva de la ficha de producto (pages/producto.html).
 */
(function (global) {
  'use strict';

  function initProductPage() {
    const Data = global.SAICA_DATA;
    const Store = global.SAICA_STORE;
    const App = global.SAICA_APP;

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id') || 'vestido-midi-aurora-rosa';
    const product = Data.products.find((p) => p.id === idParam) || Data.products[0];

    let selectedColor = product.colors[0] ? product.colors[0].name : 'Rosa Empolvado';
    let selectedSize = 'M';
    let zoomed = false;

    // Actualizar metadatos y textos principales del producto
    document.title = `${product.name} — SAICA`;
    const bcCat = document.getElementById('breadcrumb-cat');
    const bcName = document.getElementById('breadcrumb-name');
    if (bcCat) {
      bcCat.textContent = product.cat;
      bcCat.href = Store.resolvePath('pages/catalogo.html?cat=' + encodeURIComponent(product.catSlug));
    }
    if (bcName) bcName.textContent = product.name;

    const skuEl = document.getElementById('product-sku');
    const ratingEl = document.getElementById('product-rating');
    const titleEl = document.getElementById('product-title');
    const priceEl = document.getElementById('product-price');
    const oldPriceEl = document.getElementById('product-old-price');
    const badgeEl = document.getElementById('product-badge');
    const descEl = document.getElementById('product-desc');
    const matEl = document.getElementById('product-materials');
    const waEl = document.getElementById('product-wa-link');
    const favBtn = document.getElementById('fav-toggle-btn');

    if (skuEl) skuEl.textContent = `${product.cat} · Ref. ${product.sku}`;
    if (ratingEl) ratingEl.lastChild.textContent = ` ${product.reviewsLabel}`;
    if (titleEl) titleEl.textContent = product.name;
    if (priceEl) priceEl.textContent = Store.formatCOP(product.price);
    if (oldPriceEl) {
      if (product.oldPrice) {
        oldPriceEl.textContent = Store.formatCOP(product.oldPrice);
        oldPriceEl.classList.remove('hidden');
      } else {
        oldPriceEl.classList.add('hidden');
      }
    }
    if (badgeEl) badgeEl.textContent = product.badgeNote || product.badge;
    if (descEl) descEl.textContent = product.description;
    if (matEl) matEl.textContent = product.materials;
    if (waEl) {
      waEl.href = `https://wa.me/${Data.whatsappNumber}?text=${encodeURIComponent(
        'Hola SAICA, quiero asesoría sobre: ' + product.name
      )}`;
    }
    if (favBtn) {
      favBtn.setAttribute('data-product-id', product.id);
      App.renderFavsUI();
    }

    // Galería de imágenes locales
    const mainImg = document.getElementById('main-product-img');
    const thumbsWrap = document.getElementById('product-thumbs');
    if (mainImg && thumbsWrap && product.gallery.length > 0) {
      mainImg.src = Store.resolvePath(product.gallery[0].src);
      mainImg.alt = product.name;

      thumbsWrap.innerHTML = product.gallery
        .map(
          (g, idx) => `
          <button type="button" data-thumb="${Store.resolvePath(g.src)}" data-alt="${App.escapeHtml(g.alt)}" aria-label="Ver imagen ${idx + 1}: ${App.escapeHtml(g.alt)}" class="thumb-btn aspect-[3/4] rounded-sm overflow-hidden ${
            idx === 0
              ? 'border-2 border-light-primary'
              : 'border border-light-outline-variant hover:border-light-primary'
          } bg-light-surface-container">
            <img src="${Store.resolvePath(g.src)}" alt="${App.escapeHtml(g.alt)}" class="w-full h-full object-cover">
          </button>`
        )
        .join('');

      thumbsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.thumb-btn');
        if (!btn) return;
        mainImg.src = btn.getAttribute('data-thumb');
        mainImg.alt = btn.getAttribute('data-alt') || product.name;
        if (zoomed) toggleZoom();
        thumbsWrap.querySelectorAll('.thumb-btn').forEach((b) => {
          b.classList.remove('border-2', 'border-light-primary');
          b.classList.add('border', 'border-light-outline-variant');
        });
        btn.classList.remove('border', 'border-light-outline-variant');
        btn.classList.add('border-2', 'border-light-primary');
      });
    }

    function toggleZoom() {
      zoomed = !zoomed;
      mainImg.classList.toggle('scale-150', zoomed);
      mainImg.classList.toggle('cursor-zoom-out', zoomed);
      mainImg.classList.toggle('cursor-zoom-in', !zoomed);
      const zoomBtn = document.getElementById('zoom-toggle-btn');
      if (zoomBtn) zoomBtn.setAttribute('aria-pressed', zoomed ? 'true' : 'false');
    }

    if (mainImg) mainImg.addEventListener('click', toggleZoom);
    const zoomToggleBtn = document.getElementById('zoom-toggle-btn');
    if (zoomToggleBtn) zoomToggleBtn.addEventListener('click', toggleZoom);

    // Selector de color
    const colorWrap = document.getElementById('color-options');
    const colorNameEl = document.getElementById('selected-color-name');
    if (colorWrap && colorNameEl) {
      colorNameEl.textContent = selectedColor;
      colorWrap.innerHTML = product.colors
        .map(
          (c, idx) => `
          <button type="button" data-color="${App.escapeHtml(c.name)}" aria-pressed="${idx === 0 ? 'true' : 'false'}" class="color-btn px-4 py-2 rounded-full ${
            idx === 0 ? 'border-2 border-light-primary' : 'border border-light-outline-variant'
          } ${c.chipClass} font-label text-label-sm">
            ${App.escapeHtml(c.name)}
          </button>`
        )
        .join('');

      colorWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('.color-btn');
        if (!btn) return;
        selectedColor = btn.getAttribute('data-color');
        colorNameEl.textContent = selectedColor;
        colorWrap.querySelectorAll('.color-btn').forEach((b) => {
          b.classList.remove('border-2', 'border-light-primary');
          b.classList.add('border', 'border-light-outline-variant');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.remove('border', 'border-light-outline-variant');
        btn.classList.add('border-2', 'border-light-primary');
        btn.setAttribute('aria-pressed', 'true');
      });
    }

    // Selector de talla
    const sizeNameEl = document.getElementById('selected-size-name');
    document.querySelectorAll('.size-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.getAttribute('data-size');
        if (sizeNameEl) sizeNameEl.textContent = selectedSize;
        document.querySelectorAll('.size-btn').forEach((b) => {
          b.classList.remove('border-2', 'border-light-primary', 'text-light-primary');
          b.classList.add('border', 'border-light-outline-variant');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.remove('border', 'border-light-outline-variant');
        btn.classList.add('border-2', 'border-light-primary', 'text-light-primary');
        btn.setAttribute('aria-pressed', 'true');
      });
    });

    // Modal Guía de Tallas
    const sizeModal = document.getElementById('size-modal');
    const openGuide = document.getElementById('open-size-guide');
    const closeGuide = document.getElementById('close-size-guide');
    function closeSizeModal() {
      if (!sizeModal) return;
      sizeModal.classList.add('hidden');
      sizeModal.classList.remove('flex');
    }
    if (openGuide && sizeModal) {
      openGuide.addEventListener('click', () => {
        sizeModal.classList.remove('hidden');
        sizeModal.classList.add('flex');
      });
    }
    if (closeGuide) closeGuide.addEventListener('click', closeSizeModal);
    if (sizeModal) {
      sizeModal.addEventListener('click', (e) => {
        if (e.target === sizeModal) closeSizeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !sizeModal.classList.contains('hidden')) closeSizeModal();
      });
    }

    // Agregar al carrito real
    const addToBagBtn = document.getElementById('add-to-bag-btn');
    if (addToBagBtn) {
      addToBagBtn.addEventListener('click', () => {
        Store.cart.add({
          id: product.id,
          name: product.name,
          price: product.price,
          size: selectedSize,
          color: selectedColor,
          img: product.img,
        });
        const feedback = document.getElementById('added-feedback');
        if (feedback) {
          feedback.textContent = `${product.name} (Talla ${selectedSize}) agregada a tu bolsa SAICA.`;
          feedback.classList.remove('hidden');
        }
      });
    }

    // Productos relacionados dinámicos
    const relatedGrid = document.getElementById('related-products-grid');
    if (relatedGrid) {
      const related = Data.products.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related
        .map(
          (p) => `
          <a href="${Store.resolvePath('pages/producto.html?id=' + encodeURIComponent(p.id))}" class="group rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col">
            <div class="aspect-[3/4] overflow-hidden bg-light-surface-container">
              <img src="${Store.resolvePath(p.img)}" alt="${App.escapeHtml(p.name)}" loading="lazy" width="450" height="600" class="w-full h-full object-cover transition-transform duration-image-hover ease-image-hover group-hover:scale-105">
            </div>
            <div class="p-gutter-md flex flex-col gap-gutter-xs">
              <span class="font-label text-label-sm uppercase text-light-primary">${App.escapeHtml(p.cat)}</span>
              <h3 class="font-title text-title-md text-light-on-surface">${App.escapeHtml(p.name)}</h3>
              <span class="font-title text-title-md text-light-primary tabular-nums">${Store.formatCOP(p.price)}</span>
            </div>
          </a>`
        )
        .join('');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProductPage);
  } else {
    initProductPage();
  }
})(window);
