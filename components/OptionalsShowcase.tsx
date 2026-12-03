import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  PawPrint,
  Sparkles,
  Stethoscope,
  Tag,
  Tv,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { BenefitIconKey, OptionalShowcaseItem, PlanCategory } from '../types';
import VivereBotanicalMotif from './VivereBotanicalMotif';

import telemedicinaImg from '../src/assets/images/opt_telemedicina_preta_1796286708330.jpg';
import especialidadesImg from '../src/assets/images/opt_especialidades_vivere_1796285270115.jpg';
import vantagensImg from '../src/assets/images/opt_vantagens_parda_1796286710210.jpg';
import chtvImg from '../src/assets/images/opt_chtv_preta_1796286710383.jpg';
import telepetImg from '../src/assets/images/opt_telepet_vivere_1796285276501.jpg';
import funerariaImg from '../src/assets/images/opt_assistencia_funeraria_1796285272145.jpg';

interface OptionalsShowcaseProps {
  onSelectPlanCategory: (category: PlanCategory) => void;
}

const iconMap: Record<BenefitIconKey, React.FC<{ className?: string }>> = {
  telemedicina: Stethoscope,
  especialidades: Sparkles,
  vantagens: Tag,
  funeraria: HeartHandshake,
  telepet: PawPrint,
  entretenimento: Tv,
};

const defaultImageByIcon: Record<BenefitIconKey, string> = {
  telemedicina: telemedicinaImg,
  especialidades: especialidadesImg,
  vantagens: vantagensImg,
  entretenimento: chtvImg,
  telepet: telepetImg,
  funeraria: funerariaImg,
};

const OptionalsShowcase: React.FC<OptionalsShowcaseProps> = ({
  onSelectPlanCategory,
}) => {
  const { data, buildWhatsAppLink } = useSiteData();
  const items = data.optionalsShowcase;

  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>(
    {}
  );

  // Keep activeId valid if tabs are edited or removed in AdminPanel
  useEffect(() => {
    if (items.length === 0) return;
    const stillExists = items.some((item) => item.id === activeId);
    if (!stillExists) {
      setActiveId(items[0].id);
    }
  }, [items, activeId]);

  if (items.length === 0) return null;

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem: OptionalShowcaseItem = items[activeIndex] ?? items[0];

  const fallbackImg = defaultImageByIcon[activeItem.icon] ?? telemedicinaImg;
  const resolvedImageSrc =
    activeItem.imageUrl && !imageErrorMap[activeItem.id]
      ? activeItem.imageUrl
      : fallbackImg;

  const handleStep = (direction: -1 | 1) => {
    const nextIndex = (activeIndex + direction + items.length) % items.length;
    setActiveId(items[nextIndex].id);
  };

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveId(items[(idx + 1) % items.length].id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveId(items[(idx - 1 + items.length) % items.length].id);
    } else if (event.key === 'Home') {
      event.preventDefault();
      setActiveId(items[0].id);
    } else if (event.key === 'End') {
      event.preventDefault();
      setActiveId(items[items.length - 1].id);
    }
  };

  const scrollToElement = (elementId: string) => {
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInternalCta = (action: OptionalShowcaseItem['ctaAction']) => {
    if (action === 'planos_saude') {
      onSelectPlanCategory('saude');
      scrollToElement('planos');
    } else if (action === 'planos_protecao') {
      onSelectPlanCategory('protecao');
      scrollToElement('planos');
    } else if (action === 'simulador') {
      scrollToElement('simulador');
    }
  };

  const whatsappHref = buildWhatsAppLink(
    activeItem.whatsappMessage ||
      `Olá! Gostaria de conhecer os valores e detalhes do serviço ${activeItem.title} no Clube Vivere.`
  );

  return (
    <section
      id="beneficios"
      className="py-20 md:py-28 bg-canvas border-t border-canvas-border scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-marsala-600">
              <VivereBotanicalMotif
                variant="icon"
                className="w-4 h-4 text-marsala-600 shrink-0"
              />
              <span>Serviços e opcionais disponíveis</span>
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-[2.625rem] leading-[1.12] tracking-[-0.025em] text-graphite-950 text-balance">
              {data.copy.benefitsTitle}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-graphite-600 max-w-md leading-relaxed">
            Explore cada aba para ver fotos, valores e exemplos reais do que
            você pode incluir na sua assinatura Clube Vivere.
          </p>
        </div>

        {/* Dedicated Service Tabs */}
        <div
          role="tablist"
          aria-label="Serviços e opcionais do Clube Vivere"
          className="reveal flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 md:mb-8"
        >
          {items.map((item, idx) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            const isSelected = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                id={`tab-opcional-${item.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-opcional-${item.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`min-h-[46px] px-4 sm:px-5 py-2.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2 ${
                  isSelected
                    ? 'bg-graphite-900 text-white border-graphite-900 shadow-sm'
                    : 'bg-canvas-pure text-graphite-700 border-canvas-border hover:border-graphite-300 hover:text-graphite-950'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isSelected ? 'text-champagne-300' : 'text-marsala-600'
                  }`}
                  aria-hidden="true"
                />
                <span>{item.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Editorial Panel */}
        <div
          id={`panel-opcional-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`tab-opcional-${activeItem.id}`}
          className="reveal rounded-2xl border border-canvas-border bg-canvas-pure overflow-hidden"
        >
          <div
            key={activeItem.id}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Visual Column */}
            <div className="lg:col-span-6 relative bg-canvas-subtle aspect-[4/3] lg:aspect-auto lg:min-h-[500px] overflow-hidden">
              <img
                src={resolvedImageSrc}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                onError={() =>
                  setImageErrorMap((prev) => ({
                    ...prev,
                    [activeItem.id]: true,
                  }))
                }
                className="w-full h-full object-cover object-center transition-transform duration-500"
              />
            </div>

            {/* Editorial Content Column */}
            <div className="relative overflow-hidden lg:col-span-6 p-6 sm:p-9 lg:p-11 flex flex-col justify-between gap-8">
              <VivereBotanicalMotif
                variant="leaves"
                className="pointer-events-none select-none absolute -top-6 -right-8 w-44 sm:w-52 text-marsala-600/[0.06]"
              />
              <div className="relative z-10">
                {/* Eyebrow + Step Counter */}
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold text-marsala-600">
                    {activeItem.eyebrow}
                  </p>
                  <span className="text-xs font-medium text-graphite-400 tabular-nums">
                    {activeIndex + 1} de {items.length}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-2xl sm:text-3xl leading-[1.16] tracking-[-0.02em] text-graphite-950 mt-2.5 text-balance">
                  {activeItem.title}
                </h3>

                {/* Price & Value Block */}
                <div className="my-6 py-4 border-y border-canvas-border">
                  <p className="text-xs font-medium text-graphite-500">
                    Valor e disponibilidade
                  </p>
                  <p className="font-display font-bold text-xl sm:text-2xl text-graphite-950 tabular-nums mt-1">
                    {activeItem.priceValue}
                  </p>
                  {activeItem.priceDetail && (
                    <p className="text-xs sm:text-sm text-graphite-600 mt-1 leading-relaxed">
                      {activeItem.priceDetail}
                    </p>
                  )}
                </div>

                {/* Explanatory Description */}
                <p className="text-sm sm:text-base text-graphite-600 leading-relaxed">
                  {activeItem.summary}
                </p>

                {/* Concrete Examples */}
                {activeItem.examples.length > 0 && (
                  <div className="mt-6 space-y-3">
                    <p className="text-xs font-semibold text-graphite-900">
                      Exemplos do que está disponível
                    </p>
                    <ul className="space-y-2.5">
                      {activeItem.examples.map((example, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-graphite-700 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-marsala-600 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Dedicated Specialties Directory (when available) */}
                {activeItem.specialties && activeItem.specialties.length > 0 && (
                  <div className="mt-6 pt-5 border-t border-canvas-border space-y-3">
                    <p className="text-xs font-semibold text-graphite-900">
                      Especialidades inclusas ({activeItem.specialties.length})
                    </p>
                    <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2">
                      {activeItem.specialties.map((spec, idx) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-[13px] text-graphite-700 flex items-center gap-2 leading-snug"
                        >
                          <span
                            className="w-1 h-1 rounded-full bg-champagne-500 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Action Bar & Prev/Next Controls */}
              <div className="pt-6 border-t border-canvas-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {activeItem.ctaAction === 'whatsapp' ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-marsala-600 hover:bg-marsala-700 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2"
                    >
                      <span>{activeItem.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleInternalCta(activeItem.ctaAction)}
                      className="group min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-marsala-600 hover:bg-marsala-700 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2"
                    >
                      <span>{activeItem.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  )}

                  {activeItem.ctaAction !== 'simulador' && (
                    <a
                      href="#simulador"
                      className="min-h-[46px] inline-flex items-center justify-center px-4 py-3 rounded-lg border border-canvas-border hover:border-graphite-300 text-sm font-medium text-graphite-700 hover:text-graphite-950 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2"
                    >
                      Simular assinatura
                    </a>
                  )}
                </div>

                {/* Prev / Next Tab Controls */}
                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Opcional anterior"
                    className="w-10 h-10 rounded-lg border border-canvas-border hover:border-graphite-300 bg-canvas flex items-center justify-center text-graphite-700 hover:text-graphite-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Próximo opcional"
                    className="w-10 h-10 rounded-lg border border-canvas-border hover:border-graphite-300 bg-canvas flex items-center justify-center text-graphite-700 hover:text-graphite-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OptionalsShowcase;
