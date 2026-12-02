import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingData';

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="py-14 lg:py-20 bg-white border-y border-slate-200" id="preguntas-frecuentes">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        <div className="max-w-[700px] mx-auto text-center mb-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-corp-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
            Resolvemos tus dudas
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-3">
            Preguntas Frecuentes
          </h2>
          <p className="text-slate-600 text-base">
            Información clara sobre los requisitos, modalidades y condiciones de los préstamos por convenio institucional.
          </p>
        </div>

        <div className="max-w-[820px] mx-auto flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`bg-white border rounded-xl overflow-hidden transition-all ${
                  isOpen ? 'border-corp-600 shadow-xs' : 'border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-btn-${item.id}`}
                  className="w-full text-left px-5 py-4.5 font-bold text-base text-navy-900 hover:text-corp-600 flex items-center justify-between gap-4 cursor-pointer transition-colors"
                >
                  <span>{item.question}</span>
                  <span
                    className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 transition-all ${
                      isOpen ? 'rotate-180 bg-corp-600 text-white' : 'bg-slate-100 text-navy-900'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-btn-${item.id}`}
                    className="px-5 pb-4.5 text-[0.94rem] text-slate-600 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
