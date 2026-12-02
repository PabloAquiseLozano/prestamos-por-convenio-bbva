import { ADVISOR_CONFIG } from '../data/landingData.js';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${ADVISOR_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildLeadWhatsAppUrl({ nombre, celular, institucion, condicion, monto }) {
  const cleanPhone = celular.replace(/\D/g, '');
  const cleanAmount = Number(monto.replace(/\D/g, '')).toLocaleString('en-US');

  const lines = [
    'Hola Pablo, deseo solicitar una *evaluación preliminar sin compromiso* para un préstamo por convenio institucional:',
    '',
    `• *Nombre:* ${nombre.trim()}`,
    `• *Celular:* ${cleanPhone}`,
    `• *Institución:* ${institucion}`,
    `• *Condición laboral:* ${condicion}`,
    `• *Monto aprox. requerido:* S/ ${cleanAmount}`,
    '',
    'Quedo atento(a) para enviarte mi última boleta de pago y DNI y contarte qué necesito.',
  ];

  return buildWhatsAppUrl(lines.join('\n'));
}
