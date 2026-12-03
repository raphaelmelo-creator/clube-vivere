import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import OptionalsShowcase from './components/OptionalsShowcase';
import Pricing from './components/Pricing';
import AppSection from './components/AppSection';
import PartnersSection from './components/PartnersSection';
import TrustSection from './components/TrustSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AdminPanel from './components/AdminPanel';
import ContractCheckoutPage from './components/ContractCheckoutPage';
import VivereBotanicalMotif from './components/VivereBotanicalMotif';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { PlanFilter, SimulatedComposition } from './types';

const AppContent: React.FC = () => {
  const { data, buildWhatsAppLink } = useSiteData();
  const [activePlanCategory, setActivePlanCategory] =
    useState<PlanFilter>('todos');
  const [checkoutComposition, setCheckoutComposition] =
    useState<SimulatedComposition | null>(null);

  useEffect(() => {
    if (checkoutComposition) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const elements = document.querySelectorAll('.reveal');

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('active'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.08,
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [checkoutComposition]);

  const handleBackFromCheckout = () => {
    setCheckoutComposition(null);
    setTimeout(() => {
      const simEl = document.getElementById('simulador');
      if (simEl) {
        simEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  if (checkoutComposition) {
    return (
      <>
        <ContractCheckoutPage
          composition={checkoutComposition}
          onBack={handleBackFromCheckout}
        />
        <AdminPanel />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-graphite-900">
      <Header />

      <main className="flex-grow">
        <Hero />

        <OptionalsShowcase onSelectPlanCategory={setActivePlanCategory} />

        <Pricing
          activeCategory={activePlanCategory}
          onCategoryChange={setActivePlanCategory}
          onContractComposition={setCheckoutComposition}
        />

        <AppSection />

        <PartnersSection />

        <TrustSection />

        <FaqSection />

        {/* Quiet Editorial Conversion Band */}
        <section className="py-20 md:py-24 bg-canvas border-t border-canvas-border">
          <div className="reveal max-w-5xl mx-auto px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-2xl bg-marsala-700 text-white px-7 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              {/* Signature Vivere botanical tree & leaves watermark (inspired by brand manual) */}
              <VivereBotanicalMotif
                variant="tree"
                className="pointer-events-none select-none absolute -bottom-12 -left-10 w-64 sm:w-80 text-white/[0.08]"
              />
              <VivereBotanicalMotif
                variant="leaves"
                className="pointer-events-none select-none hidden sm:block absolute -top-6 right-44 w-48 text-champagne-200/[0.10]"
              />

              <div className="relative z-10 space-y-3 max-w-xl">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-champagne-200">
                  <VivereBotanicalMotif
                    variant="icon"
                    className="w-4 h-4 text-champagne-300 shrink-0"
                  />
                  <span>
                    {data.brand.name} · {data.brand.concept}
                  </span>
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl leading-[1.14] tracking-[-0.02em] text-balance">
                  Pronto para escolher o plano ideal para você e sua família?
                </h2>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  Fale com a equipe do Clube Vivere ou baixe o aplicativo para
                  começar a aproveitar seus benefícios com praticidade.
                </p>
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href={buildWhatsAppLink(
                    'Olá! Quero conhecer os planos do Clube Vivere e fazer minha assinatura.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white text-graphite-950 hover:bg-champagne-50 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
                >
                  <span>Falar com o atendimento</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#aplicativo"
                  className="min-h-[46px] inline-flex items-center justify-center px-7 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
                >
                  Baixar o aplicativo
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onSelectPlanCategory={setActivePlanCategory} />
      <WhatsAppButton />
      <AdminPanel />
    </div>
  );
};

const App: React.FC = () => (
  <SiteDataProvider>
    <AppContent />
  </SiteDataProvider>
);

export default App;
