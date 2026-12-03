import React from 'react';
import {
  Stethoscope,
  HeartPulse,
  Tag,
  Shield,
  PawPrint,
  Film,
  ArrowUpRight,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { BenefitIconKey, PlanFilter } from '../types';

interface BenefitsSectionProps {
  onSelectPlanCategory: (category: PlanFilter) => void;
}

const iconMap: Record<BenefitIconKey, React.FC<{ className?: string }>> = {
  telemedicina: Stethoscope,
  especialidades: HeartPulse,
  vantagens: Tag,
  funeraria: Shield,
  telepet: PawPrint,
  entretenimento: Film,
};

const BenefitsSection: React.FC<BenefitsSectionProps> = ({
  onSelectPlanCategory,
}) => {
  const { data } = useSiteData();

  const handleNavigateToPlans = (category: PlanFilter = 'todos') => {
    onSelectPlanCategory(category);
    const el = document.getElementById('planos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="beneficios"
      className="py-20 md:py-28 bg-canvas-pure border-t border-canvas-border"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-marsala-600">
              Benefícios do clube
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-graphite-950 text-balance">
              {data.copy.benefitsTitle}
            </h2>
          </div>

          <p className="text-base text-graphite-600 max-w-md leading-relaxed">
            Serviços essenciais de saúde, vantagens no cotidiano e amparo para
            sua família reunidos em uma assinatura clara e acessível.
          </p>
        </div>

        {/* Clean Uniform Aligned 3x2 Grid without numbering */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            const isFuneral = benefit.id === 'funeraria';

            return (
              <article
                key={benefit.id}
                className={`reveal group rounded-2xl border p-7 sm:p-8 flex flex-col justify-between h-full transition-all duration-200 ease-editorial hover:-translate-y-0.5 ${
                  isFuneral
                    ? 'bg-graphite-900 text-white border-graphite-800 hover:border-champagne-400/50'
                    : 'bg-canvas text-graphite-950 border-canvas-border hover:border-graphite-300 hover:bg-canvas-pure'
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border mb-6 transition-colors duration-200 ${
                      isFuneral
                        ? 'bg-graphite-800 border-graphite-700 text-champagne-300'
                        : 'bg-canvas-pure border-canvas-border text-marsala-600 group-hover:border-marsala-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>

                  <h3
                    className={`font-display font-bold text-xl tracking-[-0.015em] mb-2.5 ${
                      isFuneral ? 'text-white' : 'text-graphite-950'
                    }`}
                  >
                    {benefit.title}
                  </h3>

                  <p
                    className={`text-sm sm:text-[15px] leading-relaxed ${
                      isFuneral ? 'text-graphite-300' : 'text-graphite-600'
                    }`}
                  >
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-current/10">
                  <button
                    type="button"
                    onClick={() =>
                      handleNavigateToPlans(benefit.targetCategory || 'todos')
                    }
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded-sm ${
                      isFuneral
                        ? 'text-champagne-300 hover:text-champagne-100'
                        : 'text-graphite-800 hover:text-marsala-600'
                    }`}
                  >
                    <span>
                      {isFuneral
                        ? 'Ver planos com proteção'
                        : 'Ver planos disponíveis'}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
