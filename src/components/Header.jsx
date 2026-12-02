import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ADVISOR_CONFIG } from '../data/landingData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerWaUrl = buildWhatsAppUrl(
    'Hola Pablo, deseo evaluar mi boleta para conocer los beneficios de mi convenio institucional.'
  );

  return (
    <>
      <div className="bg-navy-900 text-white/90 text-xs py-2 border-b border-white/10">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-7 flex items-center justify-center gap-2 text-center flex-wrap">
          <span
            className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.25)] shrink-0"
            aria-hidden="true"
          />
          <span>
            Atención exclusiva para servidores públicos con convenio institucional vigente · Evaluación preliminar 100% gratuita
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-shadow ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-7 min-h-[68px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-navy-900 to-corp-600 text-white font-extrabold text-[0.95rem] inline-flex items-center justify-center tracking-tight shrink-0 shadow-md shadow-corp-600/20"
              aria-hidden="true"
            >
              PA
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold text-[1.05rem] sm:text-[1.15rem] text-navy-900 leading-tight tracking-tight">
                {ADVISOR_CONFIG.name}
              </span>
              <span className="text-[0.76rem] sm:text-[0.82rem] text-slate-600 font-medium truncate">
                {ADVISOR_CONFIG.role}
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Navegación principal">
            <a href="#beneficios" className="text-sm font-semibold text-slate-700 hover:text-corp-600 transition-colors">
              Beneficios
            </a>
            <a href="#requisitos" className="text-sm font-semibold text-slate-700 hover:text-corp-600 transition-colors">
              Requisitos
            </a>
            <a href="#proceso" className="text-sm font-semibold text-slate-700 hover:text-corp-600 transition-colors">
              ¿Cómo funciona?
            </a>
            <a href="#seguridad" className="text-sm font-semibold text-slate-700 hover:text-corp-600 transition-colors">
              Seguridad
            </a>
            <a
              href="#preguntas-frecuentes"
              className="text-sm font-semibold text-slate-700 hover:text-corp-600 transition-colors"
            >
              Preguntas Frecuentes
            </a>
          </nav>

          <a
            href={headerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-4 py-2.5 rounded-[10px] shadow-md shadow-emerald-500/25 transition-all whitespace-nowrap active:translate-y-px"
          >
            <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Evaluar mi boleta</span>
          </a>
        </div>
      </header>
    </>
  );
}
