/**
 * Lógica interactiva de Seguimiento y Políticas (pages/seguimiento.html).
 */
(function (global) {
  'use strict';

  function initTracking() {
    const Store = global.SAICA_STORE;
    const App = global.SAICA_APP;

    const form = document.getElementById('track-form');
    const codeInput = document.getElementById('track-code');
    const resultCard = document.getElementById('track-result-card');

    const params = new URLSearchParams(window.location.search);
    const initialCode = params.get('code') || 'SAICA-2026-0841';
    if (codeInput) codeInput.value = initialCode;

    function renderOrder(code) {
      if (!resultCard) return;
      const order = Store.orders.find(code);
      if (!order) {
        resultCard.innerHTML = `
          <div role="status" class="flex flex-col gap-gutter-sm text-center py-gutter-md">
            <span class="material-symbols-outlined text-headline-lg text-light-primary mx-auto" aria-hidden="true">package_2</span>
            <h2 class="font-title text-title-lg text-light-on-surface">No encontramos el pedido "${App.escapeHtml(code)}"</h2>
            <p class="font-body text-body-md text-light-on-surface-variant">
              Verifica el código o prueba con los códigos de ejemplo: <button type="button" data-sample-code="SAICA-2026-0841" class="font-mono text-mono-sm text-light-primary underline">SAICA-2026-0841</button> · <button type="button" data-sample-code="SAICA-2026-0915" class="font-mono text-mono-sm text-light-primary underline">SAICA-2026-0915</button>.
            </p>
          </div>`;
        return;
      }

      resultCard.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
          <div class="flex flex-col gap-1">
            <span class="font-mono text-mono-sm text-light-primary" data-design-text-token="mono-sm">Pedido #${App.escapeHtml(order.code)}</span>
            <span class="font-title text-title-md text-light-on-surface">${App.escapeHtml(order.title)}</span>
          </div>
          <span class="px-3 py-1 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-sm">${App.escapeHtml(order.statusLabel)}</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-5 gap-gutter-md">
          ${order.steps
            .map((step, idx) => {
              const stepNum = idx + 1;
              if (stepNum < order.currentStep) {
                return `
                <div class="flex flex-col gap-1 p-gutter-md rounded-sm bg-light-surface-container-low border border-light-tertiary">
                  <span class="font-label text-label-sm text-light-tertiary">${App.escapeHtml(step.title)}</span>
                  <span class="font-body text-body-md text-light-on-surface">${App.escapeHtml(step.detail)}</span>
                </div>`;
              }
              if (stepNum === order.currentStep) {
                return `
                <div class="flex flex-col gap-1 p-gutter-md rounded-sm bg-light-secondary-container border-2 border-light-primary">
                  <span class="font-label text-label-sm text-light-on-secondary-container">${App.escapeHtml(step.title)}</span>
                  <span class="font-body text-body-md text-light-on-secondary-container">${App.escapeHtml(step.detail)}</span>
                </div>`;
              }
              return `
              <div class="flex flex-col gap-1 p-gutter-md rounded-sm bg-light-surface-container-lowest border border-light-outline-variant">
                <span class="font-label text-label-sm text-light-on-surface-variant">${App.escapeHtml(step.title)}</span>
                <span class="font-body text-body-md text-light-on-surface-variant">${App.escapeHtml(step.detail)}</span>
              </div>`;
            })
            .join('')}
        </div>`;
    }

    if (form && codeInput) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        renderOrder(codeInput.value.trim());
      });
    }

    if (resultCard) {
      resultCard.addEventListener('click', (e) => {
        const sampleBtn = e.target.closest('[data-sample-code]');
        if (!sampleBtn) return;
        const c = sampleBtn.getAttribute('data-sample-code');
        if (codeInput) codeInput.value = c;
        renderOrder(c);
      });
    }

    renderOrder(initialCode);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTracking);
  } else {
    initTracking();
  }
})(window);
