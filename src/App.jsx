import { BenefitsSection } from './components/BenefitsSection';
import { CtaBand } from './components/CtaBand';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ProcessSection } from './components/ProcessSection';
import { SecurityBanner } from './components/SecurityBanner';

export function App() {
  return (
    <div className="min-h-screen flex flex-col pb-[76px] lg:pb-0">
      <a
        href="#precalificacion"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-3 focus:z-[100] focus:bg-navy-900 focus:text-white focus:px-4 focus:py-2.5 focus:rounded-lg focus:font-semibold"
      >
        Ir al formulario de evaluación
      </a>

      <Header />

      <main className="flex-1">
        <Hero />
        <BenefitsSection />
        <ProcessSection />
        <SecurityBanner />
        <FaqSection />
        <CtaBand />
      </main>

      <Footer />
      <MobileStickyBar />
    </div>
  );
}

export default App;
