export function formatPhoneInput(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 9);
  if (digits.length > 6) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  if (digits.length > 3) {
    return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  }
  return digits;
}

export function formatAmountInput(raw) {
  const digits = raw.replace(/\D/g, '').slice(0, 7);
  if (!digits) return '';
  return Number(digits).toLocaleString('en-US');
}

export function validateField(name, value) {
  const trimmed = (value || '').trim();

  switch (name) {
    case 'nombre': {
      if (!trimmed) return 'Ingresa tu nombre completo.';
      if (trimmed.length < 3) return 'El nombre debe tener al menos 3 caracteres.';
      if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'.-]+$/.test(trimmed)) {
        return 'El nombre solo debe contener letras y espacios.';
      }
      if (trimmed.split(/\s+/).filter(Boolean).length < 2) {
        return 'Ingresa al menos tu nombre y apellido.';
      }
      return '';
    }

    case 'celular': {
      const digits = trimmed.replace(/\D/g, '');
      if (!digits) return 'Ingresa tu número de celular / WhatsApp.';
      if (!/^9\d{8}$/.test(digits)) {
        return 'Ingresa un celular peruano válido de 9 dígitos (debe iniciar con 9).';
      }
      if (/^(\d)\1{8}$/.test(digits)) {
        return 'Ingresa un número de celular real.';
      }
      return '';
    }

    case 'condicion': {
      if (!trimmed) return 'Selecciona tu condición laboral.';
      return '';
    }

    case 'institucion': {
      if (!trimmed) return 'Selecciona la institución donde laboras.';
      return '';
    }

    case 'monto': {
      const digits = trimmed.replace(/\D/g, '');
      if (!digits) return 'Ingresa el monto aproximado requerido.';
      const amount = Number(digits);
      if (amount < 1000) {
        return 'El monto mínimo referencial es de S/ 1,000.';
      }
      if (amount > 500000) {
        return 'Ingresa un monto referencial menor o igual a S/ 500,000.';
      }
      return '';
    }

    default:
      return '';
  }
}

export function validateLeadForm(values) {
  const fields = ['nombre', 'celular', 'condicion', 'institucion', 'monto'];
  const errors = {};

  for (const field of fields) {
    const error = validateField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return errors;
}
