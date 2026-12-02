import { MessageCircle } from 'lucide-react';
import { ADVISOR_CONFIG, LEGAL_DISCLAIMER, SCHEDULES } from '../data/landingData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerWaUrl = buildWhatsAppUrl(
    'Hola Pablo, me gustaría recibir información sobre préstamos por convenio institucional.'
  );

  return (
    <footer className="bg-navy-900 text-slate-300 pt-13 pb-9 border-t border-white/10">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_0.9fr] gap-8 lg:gap-10 pb-8 border-b border-white/10">
          <div>
            <div className="text-white text-lg font-extrabold mb-1">{ADVISOR_CONFIG.name}</div>
            <div className="text-blue-300 text-sm font-semibold mb-3">{ADVISOR_CONFIG.fullRole}</div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Asesoría comercial personalizada para trabajadores del sector público en préstamos nuevos, ampliaciones y compra de deuda bajo modalidad de descuento por planilla.
            </p>
          </div>

          <div>
            <h3 className="text-white text-[0.95rem] font-bold mb-3.5">Horarios de Atención</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <strong className="text-white">Lunes a Viernes:</strong> {SCHEDULES.weekdays}
              </li>
              <li>
                <strong className="text-white">Sábados:</strong> {SCHEDULES.saturdays}
              </li>
            </ul>
            <div className="mt-3 bg-white/5 border-l-3 border-corp-500 px-3 py-2.5 rounded-r-lg text-xs text-slate-200 leading-relaxed">
              <strong>Ventanas ideales de llamada:</strong> {SCHEDULES.callWindows}. Puedes dejarnos tu consulta por WhatsApp en cualquier momento.
            </div>
          </div>

          <div>
            <h3 className="text-white text-[0.95rem] font-bold mb-3.5">Canal Oficial de Contacto</h3>
            <div className="flex flex-col gap-2.5 text-sm">
              <a
                href={footerWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white font-semibold hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-[18px] h-[18px] text-emerald-500 shrink-0" aria-hidden="true" />
                <span>WhatsApp Business: {ADVISOR_CONFIG.whatsappDisplay}</span>
              </a>
              <span>Atención a nivel nacional (Perú)</span>
            </div>
          </div>
        </div>

        <div className="pt-6 text-xs text-slate-400 leading-relaxed">
          <p className="mb-2.5">
            <strong>Aviso Legal:</strong> {LEGAL_DISCLAIMER}
          </p>
          <p className="text-slate-500">
            © {currentYear} {ADVISOR_CONFIG.name} | {ADVISOR_CONFIG.role}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
