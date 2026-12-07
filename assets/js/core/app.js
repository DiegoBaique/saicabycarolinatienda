/**
 * Controlador global de interfaz SAICA:
 * - Sincronización de bolsa/carrito y drawer lateral en todas las páginas
 * - Drawer de favoritos sincronizado con localStorage
 * - Menú móvil accesible y buscador global en encabezado
 */
(function (global) {
  'use strict';

  const Store = global.SAICA_STORE;
  const Data = global.SAICA_DATA;

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function ensureCartDrawer() {
    let drawer = document.getElementById('cart-drawer');
    if (drawer) return drawer;

    const checkoutUrl = Store.resolvePath('pages/checkout.html');
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div id="cart-drawer" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <div id="cart-backdrop" class="absolute inset-0 bg-light-scrim/40"></div>
        <aside class="absolute right-0 top-0 bottom-0 w-full max-w-md bg-light-surface-container-lowest border-l border-light-outline-variant flex flex-col">
          <div class="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
            <h2 id="cart-drawer-title" class="font-headline text-headline-md text-light-on-surface" data-design-text-token="headline-md">Tu bolsa SAICA</h2>
            <button id="cart-close-btn" type="button" aria-label="Cerrar bolsa" class="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
            </button>
          </div>
          <div id="cart-items" class="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md"></div>
          <div class="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm">
            <div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span data-design-text-token="body-md">Subtotal</span>
              <span id="cart-subtotal" class="tabular-nums font-title text-title-md text-light-on-surface" data-design-text-token="title-md">$0 COP</span>
            </div>
            <div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span data-design-text-token="body-md">Envío nacional</span>
              <span class="tabular-nums font-label text-label-lg text-light-tertiary" data-design-text-token="label-lg">Gratis</span>
            </div>
            <a href="${checkoutUrl}" class="mt-gutter-sm w-full py-3 px-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg text-center hover:bg-light-primary-container transition-colors">
              <span data-design-text-token="label-lg">Finalizar compra (PSE / Nequi / Daviplata)</span>
            </a>
          </div>
        </aside>
      </div>
    `;
    document.body.appendChild(wrapper.firstElementChild);
    return document.getElementById('cart-drawer');
  }

  function ensureFavoritesDrawer() {
    let drawer = document.getElementById('favs-drawer');
    if (drawer) return drawer;

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div id="favs-drawer" class="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-labelledby="favs-drawer-title">
        <div id="favs-backdrop" class="absolute inset-0 bg-light-scrim/40"></div>
        <aside class="absolute right-0 top-0 bottom-0 w-full max-w-md bg-light-surface-container-lowest border-l border-light-outline-variant flex flex-col">
          <div class="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
            <h2 id="favs-drawer-title" class="font-headline text-headline-md text-light-on-surface">Tus favoritos SAICA</h2>
            <button id="favs-close-btn" type="button" aria-label="Cerrar favoritos" class="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
            </button>
          </div>
          <div id="favs-items" class="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md"></div>
          <div class="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low">
            <a href="${Store.resolvePath('pages/catalogo.html')}" class="block w-full py-3 px-6 rounded-full border border-light-primary text-light-primary font-label text-label-lg text-center hover:bg-light-surface-container transition-colors">
              Explorar catálogo completo
            </a>
          </div>
        </aside>
      </div>
    `;
    document.body.appendChild(wrapper.firstElementChild);
    return document.getElementById('favs-drawer');
  }

  function ensureMobileNavDrawer() {
    let drawer = document.getElementById('mobile-nav-drawer');
    if (drawer) return drawer;

    const current = window.location.pathname.toLowerCase();
    const links = [
      { label: 'Inicio', href: Store.resolvePath('index.html'), active: current.endsWith('/') || current.endsWith('/index.html') },
      { label: 'Colecciones', href: Store.resolvePath('pages/catalogo.html'), active: current.includes('catalogo.html') },
      { label: 'Moda a medida', href: Store.resolvePath('pages/moda-a-medida.html'), active: current.includes('moda-a-medida.html') },
      { label: 'Nuestra historia', href: Store.resolvePath('index.html#nuestra-historia'), active: false },
      { label: 'Pedidos y Políticas', href: Store.resolvePath('pages/seguimiento.html'), active: current.includes('seguimiento.html') },
      { label: 'Contacto', href: Store.resolvePath('index.html#contacto'), active: false },
    ];

    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div id="mobile-nav-drawer" class="fixed inset-0 z-50 hidden lg:hidden" role="dialog" aria-modal="true" aria-label="Menú de navegación">
        <div id="mobile-nav-backdrop" class="absolute inset-0 bg-light-scrim/40"></div>
        <aside class="absolute left-0 top-0 bottom-0 w-full max-w-xs bg-light-surface-container-lowest border-r border-light-outline-variant flex flex-col">
          <div class="p-gutter-lg border-b border-light-outline-variant flex items-center justify-between">
            <span class="font-headline text-headline-md text-light-on-surface">Menú SAICA</span>
            <button id="mobile-nav-close" type="button" aria-label="Cerrar menú" class="w-9 h-9 rounded-full border border-light-outline-variant flex items-center justify-center text-light-on-surface hover:bg-light-surface-container">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
            </button>
          </div>
          <div class="p-gutter-lg flex flex-col gap-gutter-md flex-1 overflow-y-auto">
            <form id="mobile-search-form" class="relative">
              <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">search</span>
              <input id="mobile-search-input" type="search" placeholder="Buscar vestidos, lencería..." aria-label="Buscar prendas" class="w-full rounded-full bg-light-surface-container-low border border-light-outline-variant pl-10 pr-gutter-md py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary">
            </form>
            <nav class="flex flex-col gap-gutter-xs" aria-label="Navegación móvil">
              ${links
                .map(
                  (l) => `
                <a href="${l.href}" class="px-gutter-md py-2.5 rounded-md font-label text-label-lg transition-colors ${
                    l.active
                      ? 'bg-light-surface-container text-light-primary'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }">${l.label}</a>`
                )
                .join('')}
            </nav>
            <div class="mt-auto pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <a href="${Store.resolvePath('pages/checkout.html')}" class="w-full py-2.5 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg text-center">Ir a mi bolsa y pagar</a>
              <a href="https://wa.me/${Data.whatsappNumber}" target="_blank" rel="noopener" class="w-full py-2.5 px-4 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg text-center">Asesoría por WhatsApp</a>
            </div>
          </div>
        </aside>
      </div>
    `;
    document.body.appendChild(wrapper.firstElementChild);
    return document.getElementById('mobile-nav-drawer');
  }

  function renderCartUI() {
    const items = Store.cart.get();
    const count = Store.cart.getCount();
    const subtotal = Store.cart.getSubtotal();

    const badgeEl = document.getElementById('cart-count-badge');
    if (badgeEl) badgeEl.textContent = String(count);

    const headerLabel = document.getElementById('header-cart-label');
    if (headerLabel) headerLabel.textContent = `Bolsa (${count})`;

    const itemsEl = document.getElementById('cart-items');
    const subtotalEl = document.getElementById('cart-subtotal');
    if (subtotalEl) subtotalEl.textContent = Store.formatCOP(subtotal);

    if (itemsEl) {
      itemsEl.innerHTML =
        items.length === 0
          ? '<p class="font-body text-body-md text-light-on-surface-variant">Tu bolsa está vacía. Explora nuestras colecciones.</p>'
          : items
              .map(
                (item, idx) => `
              <div class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm">
                <div class="flex flex-col gap-1">
                  <span class="font-title text-title-md text-light-on-surface">${escapeHtml(item.name)}</span>
                  <span class="font-body text-body-md text-light-on-surface-variant">Talla ${escapeHtml(item.size || 'M')}${item.color ? ' · ' + escapeHtml(item.color) : ''} · ${Store.formatCOP(item.price)}</span>
                </div>
                <div class="flex items-center gap-gutter-xs">
                  <button type="button" data-dec="${idx}" aria-label="Disminuir cantidad de ${escapeHtml(item.name)}" class="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary">-</button>
                  <span class="font-mono text-mono-sm px-1 tabular-nums">${item.qty}</span>
                  <button type="button" data-inc="${idx}" aria-label="Aumentar cantidad de ${escapeHtml(item.name)}" class="w-7 h-7 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary">+</button>
                </div>
              </div>`
              )
              .join('');
    }
  }

  function renderFavsUI() {
    const favIds = Store.favorites.get();
    document.querySelectorAll('.fav-btn[data-product-id]').forEach((btn) => {
      const id = btn.getAttribute('data-product-id');
      const active = favIds.includes(id);
      const icon = btn.querySelector('.material-symbols-outlined');
      if (icon) icon.style.fontVariationSettings = active ? "'FILL' 1" : "'FILL' 0";
      btn.classList.toggle('text-light-primary', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const container = document.getElementById('favs-items');
    if (!container) return;

    if (favIds.length === 0) {
      container.innerHTML =
        '<p class="font-body text-body-md text-light-on-surface-variant">Aún no has guardado prendas en favoritos. Toca el corazón en cualquier prenda para guardarla aquí.</p>';
      return;
    }

    const favProducts = favIds
      .map((id) => Data.products.find((p) => p.id === id))
      .filter(Boolean);

    container.innerHTML = favProducts
      .map(
        (p) => `
      <div class="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex items-center gap-gutter-md">
        <img src="${Store.resolvePath(p.img)}" alt="${escapeHtml(p.name)}" class="w-16 h-20 rounded-sm object-cover border border-light-outline-variant shrink-0">
        <div class="flex-1 min-w-0 flex flex-col gap-1">
          <a href="${Store.resolvePath('pages/producto.html?id=' + encodeURIComponent(p.id))}" class="font-title text-title-md text-light-on-surface hover:text-light-primary truncate">${escapeHtml(p.name)}</a>
          <span class="font-label text-label-sm text-light-primary tabular-nums">${Store.formatCOP(p.price)}</span>
          <div class="flex items-center gap-gutter-xs pt-1">
            <button type="button" data-fav-add-cart="${p.id}" class="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container">Agregar</button>
            <button type="button" data-fav-remove="${p.id}" class="px-3 py-1 rounded-full border border-light-outline-variant text-light-on-surface-variant font-label text-label-sm hover:text-light-primary">Quitar</button>
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  function openCartDrawer() {
    const drawer = ensureCartDrawer();
    renderCartUI();
    drawer.classList.remove('hidden');
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.add('hidden');
  }

  function openFavsDrawer() {
    const drawer = ensureFavoritesDrawer();
    renderFavsUI();
    drawer.classList.remove('hidden');
  }

  function closeFavsDrawer() {
    const drawer = document.getElementById('favs-drawer');
    if (drawer) drawer.classList.add('hidden');
  }

  function initShell() {
    const cartDrawer = ensureCartDrawer();
    const favsDrawer = ensureFavoritesDrawer();
    const mobileDrawer = ensureMobileNavDrawer();

    // Botón abrir/cerrar carrito
    const cartOpenBtn = document.getElementById('cart-open-btn');
    if (cartOpenBtn) {
      cartOpenBtn.addEventListener('click', openCartDrawer);
    }

    cartDrawer.addEventListener('click', (e) => {
      if (e.target.id === 'cart-backdrop' || e.target.closest('#cart-close-btn')) {
        closeCartDrawer();
        return;
      }
      const incBtn = e.target.closest('[data-inc]');
      const decBtn = e.target.closest('[data-dec]');
      if (incBtn) Store.cart.updateQty(Number(incBtn.getAttribute('data-inc')), 1);
      if (decBtn) Store.cart.updateQty(Number(decBtn.getAttribute('data-dec')), -1);
    });

    // Botón abrir/cerrar favoritos
    const favOpenBtn = document.getElementById('header-favs-btn');
    if (favOpenBtn) {
      favOpenBtn.addEventListener('click', openFavsDrawer);
    }

    favsDrawer.addEventListener('click', (e) => {
      if (e.target.id === 'favs-backdrop' || e.target.closest('#favs-close-btn')) {
        closeFavsDrawer();
        return;
      }
      const addBtn = e.target.closest('[data-fav-add-cart]');
      if (addBtn) {
        const prod = Data.products.find((p) => p.id === addBtn.getAttribute('data-fav-add-cart'));
        if (prod) {
          Store.cart.add({ id: prod.id, name: prod.name, price: prod.price, size: 'M', img: prod.img });
          closeFavsDrawer();
          openCartDrawer();
        }
        return;
      }
      const remBtn = e.target.closest('[data-fav-remove]');
      if (remBtn) {
        Store.favorites.toggle(remBtn.getAttribute('data-fav-remove'));
      }
    });

    // Delegación global de botones de favoritos en tarjetas
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.fav-btn');
      if (!btn) return;
      const pid = btn.getAttribute('data-product-id');
      if (pid) {
        Store.favorites.toggle(pid);
      } else {
        const icon = btn.querySelector('.material-symbols-outlined');
        const filled = icon && icon.style.fontVariationSettings.includes('1');
        if (icon) icon.style.fontVariationSettings = filled ? "'FILL' 0" : "'FILL' 1";
        btn.classList.toggle('text-light-primary', !filled);
      }
    });

    // Menú móvil
    const mobileOpenBtn = document.getElementById('mobile-menu-btn');
    if (mobileOpenBtn) {
      mobileOpenBtn.addEventListener('click', () => mobileDrawer.classList.remove('hidden'));
    }
    mobileDrawer.addEventListener('click', (e) => {
      if (e.target.id === 'mobile-nav-backdrop' || e.target.closest('#mobile-nav-close') || e.target.closest('a')) {
        mobileDrawer.classList.add('hidden');
      }
    });

    const mobileSearchForm = document.getElementById('mobile-search-form');
    if (mobileSearchForm) {
      mobileSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const q = document.getElementById('mobile-search-input').value.trim();
        window.location.href = Store.resolvePath('pages/catalogo.html' + (q ? '?q=' + encodeURIComponent(q) : ''));
      });
    }

    // Buscador global de escritorio (cuando no es el input en vivo del catálogo)
    const headerSearch = document.getElementById('header-search-input');
    if (headerSearch) {
      headerSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const q = headerSearch.value.trim();
          window.location.href = Store.resolvePath('pages/catalogo.html' + (q ? '?q=' + encodeURIComponent(q) : ''));
        }
      });
    }

    // Cerrar drawers con Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        closeFavsDrawer();
        mobileDrawer.classList.add('hidden');
      }
    });

    global.addEventListener('saica:cart-updated', renderCartUI);
    global.addEventListener('saica:favs-updated', renderFavsUI);

    renderCartUI();
    renderFavsUI();
  }

  global.SAICA_APP = {
    openCartDrawer,
    closeCartDrawer,
    openFavsDrawer,
    renderCartUI,
    renderFavsUI,
    escapeHtml,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShell);
  } else {
    initShell();
  }
})(window);
