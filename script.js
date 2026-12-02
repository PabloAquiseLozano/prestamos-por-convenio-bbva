(function () {
  'use strict';

  const WHATSAPP_NUMBER = '51900065121';

  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header subtle shadow on scroll
  const siteHeader = document.getElementById('siteHeader');
  if (siteHeader) {
    window.addEventListener(
      'scroll',
      function () {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
      },
      { passive: true }
    );
  }

  // Hide mobile sticky bar while the lead form is on screen so it doesn't cover inputs
  const mobileStickyBar = document.getElementById('mobileStickyBar');
  const formCard = document.getElementById('precalificacion');
  if (mobileStickyBar && formCard && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          mobileStickyBar.classList.toggle('is-hidden', entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(formCard);
  }

  // Dynamic operation contextual hint (pre-qualifies leads before WhatsApp redirect)
  const operacionSelect = document.getElementById('operacion');
  const operationHint = document.getElementById('operationHint');
  const OPERATION_HINTS = {
    'Préstamo Nuevo por Convenio':
      'Cuotas fijas en soles descontadas automáticamente por planilla, con tasas preferenciales por convenio institucional.',
    'Ampliación de Convenio':
      'Requisito clave: contar con al menos 1 cuota pagada puntualmente (100% de retorno) en tu préstamo por convenio actual.',
    'Compra de Deuda / Unificar tarjetas':
      'Requisito clave: las tarjetas o préstamos de otros bancos a trasladar deben tener al menos 4 cuotas pagadas y estar al día.'
  };

  if (operacionSelect && operationHint) {
    operacionSelect.addEventListener('change', function () {
      const selected = operacionSelect.value;
      if (OPERATION_HINTS[selected]) {
        operationHint.textContent = OPERATION_HINTS[selected];
      }
    });
  }

  // Format phone input cleanly (digits + optional spaces, Peru 9 digits)
  const celularInput = document.getElementById('celular');
  if (celularInput) {
    celularInput.addEventListener('input', function () {
      const digits = celularInput.value.replace(/\D/g, '').slice(0, 9);
      if (digits.length > 6) {
        celularInput.value =
          digits.slice(0, 3) + ' ' + digits.slice(3, 6) + ' ' + digits.slice(6);
      } else if (digits.length > 3) {
        celularInput.value = digits.slice(0, 3) + ' ' + digits.slice(3);
      } else {
        celularInput.value = digits;
      }
      clearFieldError('fieldCelular');
    });
  }

  // Format amount input in Soles with thousands separators & preset chips
  const montoInput = document.getElementById('monto');
  const amountChips = document.querySelectorAll('.amount-chip');

  function formatNumberWithCommas(raw) {
    const digits = raw.replace(/\D/g, '').slice(0, 7);
    if (!digits) return '';
    return Number(digits).toLocaleString('en-US');
  }

  if (montoInput) {
    montoInput.addEventListener('input', function () {
      const formatted = formatNumberWithCommas(montoInput.value);
      montoInput.value = formatted;
      amountChips.forEach(function (chip) {
        chip.classList.toggle('is-active', chip.getAttribute('data-amount') === formatted);
      });
      clearFieldError('fieldMonto');
    });
  }

  amountChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      const preset = chip.getAttribute('data-amount') || '';
      if (montoInput) {
        montoInput.value = preset;
        clearFieldError('fieldMonto');
      }
      amountChips.forEach(function (c) {
        c.classList.remove('is-active');
      });
      chip.classList.add('is-active');
    });
  });

  // Field validation helpers
  function setFieldError(wrapperId, hasError) {
    const el = document.getElementById(wrapperId);
    if (el) {
      el.classList.toggle('has-error', hasError);
    }
  }

  function clearFieldError(wrapperId) {
    setFieldError(wrapperId, false);
  }

  ['nombre', 'condicion', 'institucion', 'operacion'].forEach(function (id) {
    const input = document.getElementById(id);
    if (input) {
      const wrapperId = 'field' + id.charAt(0).toUpperCase() + id.slice(1);
      input.addEventListener('input', function () {
        clearFieldError(wrapperId);
      });
      input.addEventListener('change', function () {
        clearFieldError(wrapperId);
      });
    }
  });

  // Lead Capture Form -> WhatsApp Redirect
  const leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nombre = (document.getElementById('nombre').value || '').trim();
      const celularRaw = (document.getElementById('celular').value || '').replace(/\D/g, '');
      const condicion = document.getElementById('condicion').value;
      const institucion = document.getElementById('institucion').value;
      const operacion = document.getElementById('operacion').value;
      const montoRaw = (document.getElementById('monto').value || '').replace(/\D/g, '');

      let isValid = true;
      let firstInvalidInput = null;

      if (nombre.length < 3) {
        setFieldError('fieldNombre', true);
        isValid = false;
        firstInvalidInput = firstInvalidInput || document.getElementById('nombre');
      }

      if (celularRaw.length !== 9) {
        setFieldError('fieldCelular', true);
        isValid = false;
        firstInvalidInput = firstInvalidInput || document.getElementById('celular');
      }

      if (!condicion) {
        setFieldError('fieldCondicion', true);
        isValid = false;
        firstInvalidInput = firstInvalidInput || document.getElementById('condicion');
      }

      if (!institucion) {
        setFieldError('fieldInstitucion', true);
        isValid = false;
        firstInvalidInput = firstInvalidInput || document.getElementById('institucion');
      }

      if (!operacion) {
        setFieldError('fieldOperacion', true);
        isValid = false;
        firstInvalidInput = firstInvalidInput || document.getElementById('operacion');
      }

      if (!montoRaw || Number(montoRaw) <= 0) {
        setFieldError('fieldMonto', true);
        isValid = false;
        firstInvalidInput = firstInvalidInput || document.getElementById('monto');
      }

      if (!isValid) {
        if (firstInvalidInput) {
          firstInvalidInput.focus();
        }
        return;
      }

      const montoFormateado = 'S/ ' + Number(montoRaw).toLocaleString('en-US');

      const messageLines = [
        'Hola Pablo, deseo solicitar una *evaluación preliminar sin compromiso* por convenio institucional:',
        '',
        '• *Nombre:* ' + nombre,
        '• *Celular:* ' + celularRaw,
        '• *Institución:* ' + institucion,
        '• *Condición laboral:* ' + condicion,
        '• *Operación buscada:* ' + operacion,
        '• *Monto aprox. requerido:* ' + montoFormateado,
        '',
        'Quedo atento(a) para enviarte mi última boleta de pago y DNI.'
      ];

      const whatsappUrl =
        'https://wa.me/' +
        WHATSAPP_NUMBER +
        '?text=' +
        encodeURIComponent(messageLines.join('\n'));

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Accessible FAQ Accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const item = trigger.closest('.faq-item');
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

      // Close other open items for clean mobile reading
      faqTriggers.forEach(function (otherTrigger) {
        if (otherTrigger !== trigger) {
          otherTrigger.setAttribute('aria-expanded', 'false');
          const otherItem = otherTrigger.closest('.faq-item');
          if (otherItem) otherItem.classList.remove('is-open');
          const otherPanelId = otherTrigger.getAttribute('aria-controls');
          const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      const nextState = !isExpanded;
      trigger.setAttribute('aria-expanded', String(nextState));
      if (item) item.classList.toggle('is-open', nextState);
      if (panel) panel.hidden = !nextState;
    });
  });
})();
