/**
 * Lógica interactiva de Checkout Colombia (pages/checkout.html).
 */
(function (global) {
  'use strict';

  function initCheckout() {
    const Store = global.SAICA_STORE;
    const App = global.SAICA_APP;

    const itemsContainer = document.getElementById('checkout-items');
    const subtotalEl = document.getElementById('subtotal-val');
    const discountRow = document.getElementById('discount-row');
    const discountValEl = document.getElementById('discount-val');
    const shippingValEl = document.getElementById('shipping-val');
    const totalValEl = document.getElementById('total-val');
    const promoInput = document.getElementById('promo-input');
    const promoMsg = document.getElementById('promo-msg');

    let items = Store.cart.get();
    let baseSubtotal = Store.cart.getSubtotal();
    let promoApplied = false;
    let shipping = 0;

    function renderSummaryItems() {
      if (!itemsContainer) return;
      if (items.length === 0) {
        itemsContainer.innerHTML = `
          <div class="rounded-sm bg-light-surface-container-low border border-light-outline-variant p-gutter-md text-center flex flex-col gap-gutter-sm">
            <p class="font-body text-body-md text-light-on-surface-variant">Tu bolsa está vacía.</p>
            <a href="${Store.resolvePath('pages/catalogo.html')}" class="font-label text-label-lg text-light-primary hover:underline">Explorar colecciones →</a>
          </div>`;
        return;
      }

      itemsContainer.innerHTML = items
        .map(
          (item) => `
          <div class="flex items-center gap-gutter-md">
            <img src="${Store.resolvePath(item.img || 'assets/images/categories/cat-vestidos.jpg')}" alt="${App.escapeHtml(item.name)}" class="w-16 h-20 rounded-sm object-cover border border-light-outline-variant shrink-0">
            <div class="flex-1 min-w-0 flex flex-col">
              <span class="font-title text-title-md text-light-on-surface truncate">${App.escapeHtml(item.name)}</span>
              <span class="font-body text-body-md text-light-on-surface-variant">Talla ${App.escapeHtml(item.size || 'M')}${item.color ? ' · ' + App.escapeHtml(item.color) : ''} · Cant. ${item.qty}</span>
            </div>
            <span class="font-title text-title-md text-light-on-surface tabular-nums">${Store.formatCOP(item.price * item.qty).replace(' COP', '')}</span>
          </div>`
        )
        .join('');
    }

    function updateTotals() {
      const discount = promoApplied ? Math.round(baseSubtotal * 0.1) : 0;
      if (subtotalEl) subtotalEl.textContent = Store.formatCOP(baseSubtotal);
      if (discountRow && discountValEl) {
        if (promoApplied && discount > 0) {
          discountValEl.textContent = '-' + Store.formatCOP(discount);
          discountRow.classList.remove('hidden');
          discountRow.classList.add('flex');
        } else {
          discountRow.classList.add('hidden');
          discountRow.classList.remove('flex');
        }
      }
      if (shippingValEl) {
        shippingValEl.textContent = shipping === 0 ? 'Gratis' : Store.formatCOP(shipping);
        shippingValEl.classList.toggle('text-light-tertiary', shipping === 0);
      }
      if (totalValEl) {
        totalValEl.textContent = Store.formatCOP(Math.max(0, baseSubtotal - discount + shipping));
      }
    }

    document.querySelectorAll('input[name="shipping"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        shipping = Number(e.target.value);
        document.querySelectorAll('.ship-card').forEach((c) => {
          c.classList.remove('border-2', 'border-light-primary', 'bg-light-surface-container-low');
          c.classList.add('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest');
        });
        const active = radio.closest('.ship-card');
        if (active) {
          active.classList.remove('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest');
          active.classList.add('border-2', 'border-light-primary', 'bg-light-surface-container-low');
        }
        updateTotals();
      });
    });

    document.querySelectorAll('input[name="payment"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        document.querySelectorAll('.pay-card').forEach((c) => {
          c.classList.remove('border-2', 'border-light-primary', 'bg-light-surface-container-low');
          c.classList.add('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest');
        });
        const active = radio.closest('.pay-card');
        if (active) {
          active.classList.remove('border', 'border-light-outline-variant', 'bg-light-surface-container-lowest');
          active.classList.add('border-2', 'border-light-primary', 'bg-light-surface-container-low');
        }
      });
    });

    const applyPromoBtn = document.getElementById('apply-promo-btn');
    if (applyPromoBtn && promoInput && promoMsg) {
      applyPromoBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();
        if (code === 'SAICA10') {
          promoApplied = true;
          promoMsg.textContent = 'Código SAICA10 aplicado (-10%)';
          promoMsg.className = 'font-label text-label-sm text-light-tertiary';
          promoMsg.classList.remove('hidden');
          updateTotals();
        } else {
          promoApplied = false;
          promoMsg.textContent = 'Código no válido. Prueba con SAICA10 para un 10% OFF.';
          promoMsg.className = 'font-label text-label-sm text-light-error';
          promoMsg.classList.remove('hidden');
          updateTotals();
        }
      });
    }

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = 'SAICA-2026-' + String(Math.floor(1000 + Math.random() * 9000));
        const firstName = items[0] ? items[0].name : 'Pedido SAICA';
        const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || 'PSE';

        Store.orders.save({
          code,
          title: items.length > 1 ? `${firstName} (+${items.length - 1} más)` : firstName,
          statusLabel: `Confirmado · Pago ${paymentMethod}`,
          currentStep: 1,
          steps: [
            { title: '1. Confirmado (Actual)', detail: 'Pedido registrado en taller' },
            { title: '2. Corte', detail: 'Preparación de molde y tela' },
            { title: '3. Confección', detail: 'Costura artesanal' },
            { title: '4. Acabados', detail: 'Control de calidad' },
            { title: '5. Envío nacional', detail: 'Despacho a domicilio' },
          ],
        });

        Store.cart.clear();
        const trackingUrl = Store.resolvePath('pages/seguimiento.html?code=' + encodeURIComponent(code));
        const homeUrl = Store.resolvePath('index.html');

        checkoutForm.innerHTML = `
          <div role="status" class="lg:col-span-12 rounded-lg bg-light-surface-container-lowest border border-light-tertiary p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span class="material-symbols-outlined text-display-md text-light-tertiary" aria-hidden="true">check_circle</span>
            <h2 class="font-headline text-headline-lg text-light-on-surface">¡Pedido confirmado en SAICA!</h2>
            <p class="font-mono text-mono-sm text-light-primary bg-light-surface-container-low px-4 py-1.5 rounded-full border border-light-outline-variant">Código de seguimiento: #${code}</p>
            <p class="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              Hemos enviado el resumen de tu compra y los datos de seguimiento a tu correo y WhatsApp.
            </p>
            <div class="flex flex-wrap items-center justify-center gap-gutter-md pt-2">
              <a href="${trackingUrl}" class="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">Rastrear mi pedido</a>
              <a href="${homeUrl}" class="px-6 py-3 rounded-full border border-light-primary text-light-primary font-label text-label-lg hover:bg-light-surface-container transition-colors">Volver al inicio</a>
            </div>
          </div>`;
      });
    }

    renderSummaryItems();
    updateTotals();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCheckout);
  } else {
    initCheckout();
  }
})(window);
