export const ADVISOR_CONFIG = {
  name: 'Pablo Aquise',
  role: 'Asesoría en Convenios Institucionales',
  fullRole: 'Ejecutivo / Asesor Financiero de Convenios Institucionales',
  whatsappNumber: '51900065121',
  whatsappDisplay: '+51 900 065 121',
};

export const PRIORITY_INSTITUTIONS = [
  'Poder Judicial (PJ)',
  'Ministerio Público (MP)',
  'PNP (FONBIEPOL)',
  'Programa Aurora (MIMP)',
];

export const INSTITUTION_OPTIONS = [
  'Poder Judicial (PJ)',
  'Ministerio Público - Fiscalía de la Nación (MP)',
  'Policía Nacional del Perú (PNP - FONBIEPOL)',
  'Programa Nacional Aurora (MIMP - CEM)',
  'Otra entidad pública / FF.AA. / EsSalud / Educación',
];

export const CONDITION_OPTIONS = [
  'Nombrado / Plazo Indeterminado',
  'Plazo Fijo / CAS',
  'Otro',
];

export const AMOUNT_PRESETS = [
  { label: 'S/ 15,000', value: '15,000' },
  { label: 'S/ 30,000', value: '30,000' },
  { label: 'S/ 50,000', value: '50,000' },
  { label: 'S/ 80,000+', value: '80,000' },
];

export const HERO_STATS = [
  { value: 'Hasta 72 meses', label: 'Plazos amplios según convenio activo' },
  { value: '1 a 2 meses', label: 'Periodo de gracia según perfil' },
  { value: 'S/ 0 costo', label: 'Asesoría y simulación gratuitas' },
];

export const BENEFITS = [
  {
    id: 'planilla',
    icon: 'credit-card',
    title: 'Descuento Directo por Planilla',
    description:
      'Cuotas fijas en soles y tasas preferenciales exclusivas por el convenio de tu institución, descontadas automáticamente en tu boleta de pago.',
    bullets: [
      'Plazos amplios de hasta 72 meses según convenio',
      'Periodo de gracia de 1 a 2 meses según perfil',
    ],
  },
  {
    id: 'ampliacion-compra',
    icon: 'trending-up',
    title: 'Ampliación y Compra de Deuda',
    description:
      'Amplía tu préstamo de convenio actual o unifica tus tarjetas de crédito y préstamos de otros bancos en una sola cuota fija mensual menor.',
    bullets: [
      'Ampliación desde 1 cuota pagada en orden (100% retorno)',
      'Subrogación de deudas para liberar margen en tu boleta',
    ],
  },
  {
    id: 'acompanamiento',
    icon: 'user-check',
    title: 'Cero Comisiones por Gestión',
    description:
      'Acompañamiento personalizado de principio a fin: desde la lectura técnica de tu boleta y simulación hasta el visado y desembolso formal.',
    bullets: [
      'Evaluación preliminar sin compromiso ni cobros',
      'Atención directa con asesor especializado',
    ],
  },
];

export const MINIMUM_REQUIREMENTS = [
  {
    step: '1',
    strong: 'Última boleta de pago legible',
    text: 'en PDF o foto clara (las 3 últimas boletas si percibes ingresos variables).',
  },
  {
    step: '2',
    strong: 'DNI vigente y legible',
    text: 'por ambos lados para validar tu calificación crediticia.',
  },
  {
    step: '3',
    strong: 'Para Compra de Deuda:',
    text: 'Estados de cuenta o cronogramas recientes de las obligaciones a trasladar (cada deuda a comprar debe registrar al menos 4 cuotas pagadas).',
  },
];

export const QUALIFICATION_CONDITIONS = [
  'Pertenecer a una institución pública con convenio activo habilitado para descuento por planilla.',
  'Contar con capacidad de endeudamiento disponible en boleta (visada por RR.HH. / Remesas).',
  'No registrar deudas refinanciadas ni en cobranza judicial en el sistema financiero.',
  'En caso de ampliación: tener al menos 1 cuota descontada puntualmente en tu convenio vigente.',
];

export const PROCESS_STEPS = [
  {
    number: 'PASO 1',
    title: 'Revisión de boleta y DNI',
    description:
      'Envías tu DNI y última boleta de pago por WhatsApp para calcular tu capacidad real de descuento en planilla sin compromiso.',
  },
  {
    number: 'PASO 2',
    title: 'Simulación transparente',
    description:
      'Recibes tu propuesta detallada con el monto calificable, plazo, tasa preferencial por convenio y cuota fija mensual exacta.',
  },
  {
    number: 'PASO 3',
    title: 'Visado y expediente',
    description:
      'Coordinamos la validación institucional de capacidad de pago (remesa) ante tu entidad y la firma formal del expediente.',
  },
  {
    number: 'PASO 4',
    title: 'Desembolso formal',
    description:
      'Se realiza el abono directo a tu cuenta personal o la cancelación directa de las deudas trasladadas a tus otros bancos.',
  },
];

export const SECURITY_PILLARS = [
  {
    icon: 'check',
    title: 'Evaluación 100% Gratuita',
    description:
      'Toda consulta, lectura de boleta y simulación preliminar se realiza sin costo alguno y sin compromiso de contratación.',
  },
  {
    icon: 'ban',
    title: 'Cero Cobros Adelantados',
    description:
      'Jamás solicitamos depósitos previos, pagos por pólizas, comisiones de asesoría ni transferencias para habilitar un trámite.',
  },
  {
    icon: 'lock',
    title: 'Cero Solicitud de Claves',
    description:
      'Nunca te pediremos contraseñas bancarias, tokens digitales, códigos SMS ni claves o códigos CVV de tus tarjetas.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'costo',
    question: '¿Tiene algún costo la evaluación?',
    answer:
      'No. La evaluación preliminar, el cálculo de capacidad de endeudamiento en tu boleta y la simulación de cuotas son 100% gratuitos y sin compromiso. Nunca se realizan cobros por gestión ni pagos por adelantado.',
  },
  {
    id: 'ampliacion',
    question: '¿Puedo ampliar mi préstamo por convenio actual?',
    answer:
      'Sí. Si ya cuentas con un préstamo por convenio vigente, puedes solicitar una evaluación para ampliación siempre que tengas al menos 1 cuota pagada puntualmente con 100% de retorno en planilla y mantengas margen disponible en tu boleta de pago.',
  },
  {
    id: 'deudas',
    question: '¿Qué pasa si tengo deudas en otros bancos o tarjetas de crédito?',
    answer:
      'Puedes evaluar una Compra de Deuda (Subrogación) para unificar préstamos personales y tarjetas de crédito de otras entidades en una sola cuota fija mensual con tasa preferencial de convenio, liberando liquidez en tu boleta. Las deudas a trasladar deben tener al menos 4 cuotas pagadas y no encontrarse refinanciadas ni en cobranza judicial.',
  },
  {
    id: 'pago',
    question: '¿Cómo se pagan las cuotas?',
    answer:
      'El pago se realiza exclusivamente mediante descuento directo por planilla, reflejado de forma automática en tu boleta mensual de haberes. Las cuotas son fijas y en soles durante todo el plazo acordado.',
  },
  {
    id: 'desembolso',
    question: '¿En cuánto tiempo sale el desembolso?',
    answer:
      'Una vez aprobada la evaluación crediticia, el plazo depende de los tiempos de visado de capacidad de pago (remesa) por parte del área de Recursos Humanos / Tesorería de tu institución y la firma del expediente. Durante la asesoría te informamos el cronograma estimado específico de tu unidad ejecutora.',
  },
];

export const SCHEDULES = {
  weekdays: '08:30 a. m. – 07:00 p. m.',
  saturdays: '09:00 a. m. – 02:00 p. m.',
  callWindows: 'refrigerio (12:30 p. m. – 02:00 p. m.) y salida (05:00 p. m. – 07:00 p. m.)',
};

export const LEGAL_DISCLAIMER =
  'Sitio web informativo de asesoría comercial independiente gestionada por Pablo Aquise. Los préstamos nuevos, ampliaciones y compras de deuda por convenio están sujetos a evaluación crediticia, validación de capacidad de pago en planilla y aprobación de la entidad financiera y la unidad ejecutora correspondiente.';
