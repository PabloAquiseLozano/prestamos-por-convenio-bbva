import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function CtaBand() {
  const ctaUrl = buildWhatsAppUrl(
    'Hola Pablo, deseo evaluar mi boleta de pago sin compromiso para un préstamo por convenio.'
  );

  return (
    <section className="py-14 lg:py-20">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-3xl p-8 sm:p-12 text-white text-center flex flex-col items-center gap-3.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white max-w-[640px]">
            ¿Listo para conocer cuánto calificas con tu boleta de pago?
          </h2>
          <p className="text-slate-300 max-w-[580px] mb-1.5">
            Recibe una evaluación preliminar sin compromiso con atención personalizada para servidores del PJ, Ministerio Público, PNP, Programa Aurora y entidades públicas en convenio.
          </p>
          <a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base px-6 py-3.5 min-h-[54px] rounded-xl shadow-lg shadow-emerald-500/30 transition-all active:translate-y-px"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>Evaluar mi boleta por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
