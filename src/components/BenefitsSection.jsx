import { Check, CheckCircle2, CreditCard, FileText, TrendingUp, UserCheck } from 'lucide-react';
import { BENEFITS, MINIMUM_REQUIREMENTS, QUALIFICATION_CONDITIONS } from '../data/landingData';

const ICON_MAP = {
  'credit-card': CreditCard,
  'trending-up': TrendingUp,
  'user-check': UserCheck,
};

export function BenefitsSection() {
  return (
    <section className="py-14 lg:py-20" id="beneficios">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        <div className="max-w-[700px] mx-auto text-center mb-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-corp-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
            Soluciones por Convenio
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-3">
            Beneficios exclusivos bajo descuento por planilla
          </h2>
          <p className="text-slate-600 text-base">
            Gestionamos alternativas formales canalizadas a través del convenio institucional de tu entidad para optimizar tu liquidez y reducir tu carga financiera mensual.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {BENEFITS.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon] || CreditCard;
            return (
              <article
                key={benefit.id}
                className="bg-white border border-slate-200 rounded-[18px] p-6 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <div
                  className="w-12 h-12 rounded-xl bg-blue-50 text-corp-600 inline-flex items-center justify-center mb-4"
                  aria-hidden="true"
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-navy-900 mb-2.5">{benefit.title}</h3>
                <p className="text-[0.94rem] text-slate-600 mb-4 leading-relaxed">{benefit.description}</p>
                <ul className="flex flex-col gap-2 pt-3.5 border-t border-slate-100">
                  {benefit.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-[0.85rem] text-slate-700 font-medium">
                      <Check className="w-4 h-4 text-corp-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Requisitos mínimos y condiciones clave */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-6 mt-9" id="requisitos">
          <div className="bg-slate-50 border border-slate-200 rounded-[18px] p-6">
            <h3 className="text-lg font-extrabold text-navy-900 mb-2 flex items-center gap-2.5">
              <FileText className="w-5 h-5 text-corp-600 shrink-0" aria-hidden="true" />
              <span>Requisitos mínimos para tu evaluación gratuita</span>
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Ten a la mano estos documentos digitales para calcular con precisión tu margen disponible en planilla:
            </p>
            <ul className="flex flex-col gap-3.5">
              {MINIMUM_REQUIREMENTS.map((req) => (
                <li key={req.step} className="flex items-start gap-3 text-[0.92rem]">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-corp-600 font-extrabold text-xs inline-flex items-center justify-center shrink-0 mt-0.5">
                    {req.step}
                  </span>
                  <span>
                    <strong className="text-navy-900">{req.strong}</strong> {req.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-navy-900 border border-navy-800 text-slate-50 rounded-[18px] p-6">
            <h3 className="text-lg font-extrabold text-white mb-2 flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-blue-300 shrink-0" aria-hidden="true" />
              <span>Condiciones clave de calificación</span>
            </h3>
            <p className="text-sm text-slate-300 mb-4">
              Revisa si cumples con los criterios generales antes de iniciar tu solicitud:
            </p>
            <ul className="flex flex-col gap-3.5">
              {QUALIFICATION_CONDITIONS.map((cond) => (
                <li key={cond} className="flex items-start gap-3 text-[0.92rem]">
                  <span className="w-6 h-6 rounded-full bg-corp-500/35 text-blue-300 font-extrabold text-xs inline-flex items-center justify-center shrink-0 mt-0.5">
                    ✓
                  </span>
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
