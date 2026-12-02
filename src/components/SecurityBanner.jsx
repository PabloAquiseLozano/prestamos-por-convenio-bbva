import { Ban, Check, Lock, ShieldCheck } from 'lucide-react';
import { SECURITY_PILLARS } from '../data/landingData';

const PILLAR_ICONS = {
  check: Check,
  ban: Ban,
  lock: Lock,
};

export function SecurityBanner() {
  return (
    <section className="py-14 lg:py-20" id="seguridad">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        <div className="bg-gradient-to-br from-white to-emerald-50 border-[1.5px] border-emerald-500 rounded-3xl p-6 sm:p-10 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <div
              className="w-13 h-13 rounded-[14px] bg-emerald-500 text-white inline-flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/25"
              aria-hidden="true"
            >
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-1">
                Garantía de Seguridad y Prevención de Fraudes
              </span>
              <h2 className="text-xl sm:text-[1.65rem] font-extrabold text-navy-900 leading-tight">
                Tu tranquilidad y tus datos están protegidos
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Check;
              return (
                <div key={pillar.title} className="bg-white border border-emerald-100 rounded-xl p-4 sm:p-5">
                  <h3 className="text-base font-extrabold text-navy-900 flex items-center gap-2 mb-1.5">
                    <Icon className="w-[18px] h-[18px] text-emerald-600 shrink-0" aria-hidden="true" />
                    <span>{pillar.title}</span>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
