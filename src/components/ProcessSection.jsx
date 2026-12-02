import { PROCESS_STEPS } from '../data/landingData';

export function ProcessSection() {
  return (
    <section className="py-14 lg:py-20 bg-white border-y border-slate-200" id="proceso">
      <div className="max-w-[1180px] mx-auto px-4 sm:px-7">
        <div className="max-w-[700px] mx-auto text-center mb-10">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-corp-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
            Ruta Clara y Ordenada
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-navy-900 tracking-tight mb-3">
            ¿Cómo funciona el proceso?
          </h2>
          <p className="text-slate-600 text-base">
            Te guiamos paso a paso con total transparencia para que conozcas las condiciones reales antes de tomar cualquier decisión.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.number}
              className="bg-white border border-slate-200 rounded-[18px] p-5 sm:p-6 shadow-xs"
            >
              <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-navy-900 text-white text-xs font-extrabold tracking-wide mb-3.5">
                {step.number}
              </span>
              <h3 className="text-[1.06rem] font-extrabold text-navy-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
