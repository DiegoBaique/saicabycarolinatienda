/**
 * Lógica interactiva de Moda a Medida (pages/moda-a-medida.html).
 */
(function (global) {
  'use strict';

  function initBespoke() {
    const Data = global.SAICA_DATA;
    const App = global.SAICA_APP;

    const fileInput = document.getElementById('bespoke-ref-file');
    const fileLabel = document.getElementById('bespoke-file-label');
    if (fileInput && fileLabel) {
      fileInput.addEventListener('change', () => {
        const file = fileInput.files && fileInput.files[0];
        fileLabel.textContent = file ? `Adjunto: ${file.name}` : 'Adjuntar foto de referencia';
      });
    }

    const form = document.getElementById('bespoke-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('bespoke-name')?.value || '').trim();
        const phone = (document.getElementById('bespoke-phone')?.value || '').trim();
        const garment = document.getElementById('bespoke-garment')?.value || 'Prenda';
        const occasion = (document.getElementById('bespoke-occasion')?.value || '').trim();
        const measures = (document.getElementById('bespoke-measures')?.value || '').trim();
        const color = (document.getElementById('bespoke-color')?.value || '').trim();
        const notes = (document.getElementById('bespoke-notes')?.value || '').trim();

        const waMsg = [
          `Hola SAICA, soy ${name}. Quiero solicitar una prenda a medida:`,
          `- Tipo: ${garment}`,
          occasion ? `- Ocasión: ${occasion}` : '',
          measures ? `- Medidas/Talla: ${measures}` : '',
          color ? `- Color: ${color}` : '',
          notes ? `- Idea: ${notes}` : '',
          phone ? `- Mi WhatsApp: ${phone}` : '',
        ]
          .filter(Boolean)
          .join('\n');

        const waUrl = `https://wa.me/${Data.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;

        form.innerHTML = `
          <div role="status" class="sm:col-span-2 rounded-md bg-light-surface-container-low border border-light-tertiary p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
            <span class="material-symbols-outlined text-headline-lg text-light-tertiary" aria-hidden="true">check_circle</span>
            <h3 class="font-headline text-headline-md text-light-on-surface">¡Solicitud recibida, ${App.escapeHtml(name)}!</h3>
            <p class="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Carolina y el equipo de SAICA te escribirán pronto por WhatsApp al número registrado (${App.escapeHtml(phone)}).
            </p>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="mt-2 inline-flex items-center gap-gutter-sm px-6 py-3 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:bg-light-tertiary-container transition-colors">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
              <span>Enviar resumen directo por WhatsApp</span>
            </a>
          </div>`;
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBespoke);
  } else {
    initBespoke();
  }
})(window);
