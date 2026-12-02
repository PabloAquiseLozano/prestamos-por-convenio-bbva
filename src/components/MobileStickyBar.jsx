import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function MobileStickyBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const formEl = document.getElementById('precalificacion');
    if (!formEl || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setHidden(entry.isIntersecting);
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(formEl);
    return () => observer.disconnect();
  }, []);

  const waUrl = buildWhatsAppUrl(
    'Hola Pablo, deseo evaluar mi boleta de pago sin compromiso para un préstamo por convenio.'
  );

  return (
    <div
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-3.5 py-2.5 shadow-[0_-6px_20px_rgba(10,37,64,0.08)] flex items-center gap-2.5 transition-all duration-200 ${
        hidden ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex-1 min-w-0">
        <span className="block text-xs font-extrabold text-navy-900 leading-tight">
          Evaluación gratuita de boleta
        </span>
        <span className="block text-[0.72rem] text-slate-600 truncate">
          Sin compromiso · Respuesta personalizada
        </span>
      </div>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-4 py-2.5 rounded-[10px] shadow-md shadow-emerald-500/25 shrink-0"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
