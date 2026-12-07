/**
 * Lógica interactiva de la página de inicio (index.html).
 */
(function (global) {
  'use strict';

  function initHome() {
    const Store = global.SAICA_STORE;
    const App = global.SAICA_APP;

    document.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-product-id') || '';
        const name = btn.getAttribute('data-add-cart');
        const price = Number(btn.getAttribute('data-price'));
        const img = btn.getAttribute('data-img') || '';
        Store.cart.add({ id, name, price, size: 'M', img });
        App.openCartDrawer();
      });
    });

    const nl = document.getElementById('newsletter-form');
    if (nl) {
      nl.addEventListener('submit', (e) => {
        e.preventDefault();
        nl.innerHTML =
          '<p role="status" class="font-label text-label-lg text-light-tertiary">¡Gracias por suscribirte a SAICA! Revisa tu correo para tu código SAICA10.</p>';
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHome);
  } else {
    initHome();
  }
})(window);
