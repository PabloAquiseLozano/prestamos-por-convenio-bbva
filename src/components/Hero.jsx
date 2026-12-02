import { Check, Clock, MessageCircle, ShieldCheck } from 'lucide-react';
import { HERO_STATS, PRIORITY_INSTITUTIONS } from '../data/landingData';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { LeadForm } from './LeadForm';

export function Hero() {
  const heroWaUrl = buildWhatsAppUrl(
    'Hola Pablo, quisiera una evaluación preliminar sin compromiso de mi boleta por convenio.'
  );

  return (
    <section
      className="relative bg-gradient-to-br from-navy-900 via-[#0D2E52] to-navy-900 text-white py-9 sm:py-12 lg:py-16 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-corp-500/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-[1180px] mx-auto px-4 sm:px-7 grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-8 lg:gap-12 items-start lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-corp-500/25 border border-blue-300/25 text-sky-100 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4">
            <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Descuento Directo por Planilla · Tasas Preferenciales por Convenio</span>
          </div>

          <h1 className="text-[1.75rem] sm:text-4xl lg:text-[2.7rem] font-extrabold text-white leading-[1.15] tracking-tight mb-4">
            Ordena tus finanzas o accede a capital con los beneficios de tu{' '}
            <span className="text-blue-300">Convenio Institucional.</span>
          </h1>

          <p className="text-slate-100/90 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
            Asesoría especializada en préstamos nuevos, ampliaciones y compra de deuda con descuento por planilla para trabajadores del Poder Judicial, Ministerio Público, PNP y Programa Aurora.
          </p>

          <div className="mb-6" aria-label="Convenios institucionales prioritarios">
            <span className="block text-[0.76rem] uppercase tracking-wider text-slate-400 font-bold mb-2.5">
              Convenios prioritarios atendidos:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRIORITY_INSTITUTIONS.map((inst) => (
                <span
                  key={inst}
                  className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 text-slate-50 text-xs sm:text-[0.82rem] font-semibold px-3 py-1.5 rounded-lg"
                >
                  <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" aria-hidden="true" />
                  {inst}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <a
              href={heroWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base px-6 py-3.5 min-h-[54px] rounded-xl shadow-lg shadow-emerald-500/30 transition-all active:translate-y-px"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Hablar por WhatsApp ahora</span>
            </a>
          </div>

          <p className="text-xs text-slate-300/90 flex items-start gap-2 mb-6 max-w-lg">
            <Clock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Evaluación preliminar sin compromiso. Sujeto a evaluación crediticia y capacidad de endeudamiento en boleta.
            </span>
          </p>

          <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/15">
            {HERO_STATS.map((stat) => (
              <div key={stat.value}>
                <span className="block text-base sm:text-xl font-extrabold text-white">{stat.value}</span>
                <span className="block text-[0.75rem] sm:text-[0.82rem] text-slate-300 leading-snug mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}
