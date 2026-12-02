import { useRef, useState } from 'react';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import { AMOUNT_PRESETS, CONDITION_OPTIONS, INSTITUTION_OPTIONS } from '../data/landingData';
import { formatAmountInput, formatPhoneInput, validateField, validateLeadForm } from '../utils/validation';
import { buildLeadWhatsAppUrl } from '../utils/whatsapp';

const INITIAL_VALUES = {
  nombre: '',
  celular: '',
  condicion: '',
  institucion: '',
  monto: '',
};

export function LeadForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const fieldRefs = {
    nombre: useRef(null),
    celular: useRef(null),
    condicion: useRef(null),
    institucion: useRef(null),
    monto: useRef(null),
  };

  const handleChange = (field, rawValue) => {
    let nextValue = rawValue;
    if (field === 'celular') nextValue = formatPhoneInput(rawValue);
    if (field === 'monto') nextValue = formatAmountInput(rawValue);

    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (touched[field] || errors[field]) {
      const nextError = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextError = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: nextError }));
  };

  const handlePresetAmount = (presetValue) => {
    setValues((prev) => ({ ...prev, monto: presetValue }));
    setTouched((prev) => ({ ...prev, monto: true }));
    setErrors((prev) => ({ ...prev, monto: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateLeadForm(values);

    setTouched({
      nombre: true,
      celular: true,
      condicion: true,
      institucion: true,
      monto: true,
    });
    setErrors(validationErrors);

    const firstErrorKey = Object.keys(validationErrors)[0];
    if (firstErrorKey) {
      fieldRefs[firstErrorKey]?.current?.focus();
      return;
    }

    const waUrl = buildLeadWhatsAppUrl(values);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const inputBaseClass =
    'w-full min-h-[48px] px-3.5 py-2.5 text-[16px] text-slate-900 bg-slate-50 border-[1.5px] rounded-[10px] transition-colors focus:outline-none focus:bg-white';

  const getBorderClass = (field) =>
    errors[field]
      ? 'border-red-600 bg-red-50/70 focus:border-red-600 focus:ring-3 focus:ring-red-500/15'
      : 'border-slate-300 focus:border-corp-600 focus:ring-3 focus:ring-corp-600/15';

  return (
    <div
      id="precalificacion"
      className="bg-white text-slate-700 rounded-3xl p-5 sm:p-7 shadow-2xl border border-slate-200 scroll-mt-24"
    >
      <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 text-xs font-bold px-2.5 py-1 rounded-full mb-2.5">
        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Evaluación Preliminar Gratuita</span>
      </div>

      <h2 className="text-[1.3rem] font-extrabold text-navy-900 mb-1.5">
        Pre-califica tu préstamo por convenio
      </h2>
      <p className="text-sm text-slate-600 mb-4">
        Completa tus datos básicos para iniciar tu evaluación personalizada vía WhatsApp con Pablo Aquise.
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1">
          <label htmlFor="nombre" className="text-[0.83rem] font-bold text-navy-900">
            Nombre completo
          </label>
          <input
            ref={fieldRefs.nombre}
            id="nombre"
            name="nombre"
            type="text"
            value={values.nombre}
            onChange={(e) => handleChange('nombre', e.target.value)}
            onBlur={() => handleBlur('nombre')}
            placeholder="Ej. Carlos Mendoza Quispe"
            autoComplete="name"
            aria-invalid={Boolean(errors.nombre)}
            className={`${inputBaseClass} ${getBorderClass('nombre')}`}
          />
          {errors.nombre && <span className="text-xs text-red-600 font-semibold">{errors.nombre}</span>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="flex flex-col gap-1">
            <label htmlFor="celular" className="text-[0.83rem] font-bold text-navy-900">
              Celular / WhatsApp
            </label>
            <input
              ref={fieldRefs.celular}
              id="celular"
              name="celular"
              type="tel"
              inputMode="numeric"
              maxLength={11}
              value={values.celular}
              onChange={(e) => handleChange('celular', e.target.value)}
              onBlur={() => handleBlur('celular')}
              placeholder="Ej. 987 654 321"
              autoComplete="tel"
              aria-invalid={Boolean(errors.celular)}
              className={`${inputBaseClass} ${getBorderClass('celular')}`}
            />
            {errors.celular && <span className="text-xs text-red-600 font-semibold">{errors.celular}</span>}
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="condicion" className="text-[0.83rem] font-bold text-navy-900">
              Condición laboral
            </label>
            <select
              ref={fieldRefs.condicion}
              id="condicion"
              name="condicion"
              value={values.condicion}
              onChange={(e) => handleChange('condicion', e.target.value)}
              onBlur={() => handleBlur('condicion')}
              aria-invalid={Boolean(errors.condicion)}
              className={`${inputBaseClass} ${getBorderClass('condicion')}`}
            >
              <option value="" disabled>
                Seleccionar...
              </option>
              {CONDITION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.condicion && <span className="text-xs text-red-600 font-semibold">{errors.condicion}</span>}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="institucion" className="text-[0.83rem] font-bold text-navy-900">
            Institución donde laboras
          </label>
          <select
            ref={fieldRefs.institucion}
            id="institucion"
            name="institucion"
            value={values.institucion}
            onChange={(e) => handleChange('institucion', e.target.value)}
            onBlur={() => handleBlur('institucion')}
            aria-invalid={Boolean(errors.institucion)}
            className={`${inputBaseClass} ${getBorderClass('institucion')}`}
          >
            <option value="" disabled>
              Selecciona tu entidad...
            </option>
            {INSTITUTION_OPTIONS.map((inst) => (
              <option key={inst} value={inst}>
                {inst}
              </option>
            ))}
          </select>
          {errors.institucion && <span className="text-xs text-red-600 font-semibold">{errors.institucion}</span>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="monto" className="text-[0.83rem] font-bold text-navy-900">
            Monto aproximado requerido (S/)
          </label>
          <input
            ref={fieldRefs.monto}
            id="monto"
            name="monto"
            type="text"
            inputMode="numeric"
            value={values.monto}
            onChange={(e) => handleChange('monto', e.target.value)}
            onBlur={() => handleBlur('monto')}
            placeholder="Ej. 25,000"
            aria-invalid={Boolean(errors.monto)}
            className={`${inputBaseClass} ${getBorderClass('monto')}`}
          />
          <div className="flex flex-wrap gap-1.5 mt-1" aria-label="Montos referenciales rápidos">
            {AMOUNT_PRESETS.map((preset) => {
              const isActive = values.monto === preset.value;
              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => handlePresetAmount(preset.value)}
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 border-corp-600 text-corp-600'
                      : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-blue-50 hover:border-corp-600 hover:text-corp-600'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          {errors.monto && <span className="text-xs text-red-600 font-semibold">{errors.monto}</span>}
        </div>

        <button
          type="submit"
          className="mt-1 inline-flex items-center justify-center gap-2.5 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base px-6 py-3.5 min-h-[54px] rounded-xl shadow-lg shadow-emerald-500/25 transition-all cursor-pointer active:translate-y-px"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>Solicitar evaluación en WhatsApp</span>
        </button>
      </form>

      <p className="mt-3 text-[0.75rem] text-slate-500 text-center leading-snug">
        Al continuar, serás redirigido al WhatsApp oficial de Pablo Aquise (+51 900 065 121). Nunca solicitamos claves ni cobros adelantados.
      </p>
    </div>
  );
}
