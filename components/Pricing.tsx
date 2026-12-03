import React, { useState } from 'react';
import {
  Check,
  Shield,
  HeartPulse,
  ArrowRight,
  Info,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { PlanFilter, PlanItem, SimulatedComposition } from '../types';
import PlanSimulator from './PlanSimulator';

interface PricingProps {
  activeCategory: PlanFilter;
  onCategoryChange: (category: PlanFilter) => void;
  onContractComposition: (composition: SimulatedComposition) => void;
}

const Pricing: React.FC<PricingProps> = ({
  activeCategory,
  onCategoryChange,
  onContractComposition,
}) => {
  const { data, buildWhatsAppLink } = useSiteData();
  const [selectedHealthPlanId, setSelectedHealthPlanId] = useState<
    'cuidado-essencial' | 'cuidado-plus'
  >('cuidado-plus');

  const visiblePlans =
    activeCategory === 'todos'
      ? data.plans
      : data.plans.filter((plan) => plan.category === activeCategory);

  const getPlanActionHref = (plan: PlanItem): string => {
    if (plan.contractUrl && plan.contractUrl.trim().length > 0) {
      return plan.contractUrl.trim();
    }

    const directMap: Record<string, string> = {
      'cuidado-essencial': data.links.contratacaoDireta.cuidadoEssencial,
      'cuidado-plus': data.links.contratacaoDireta.cuidadoPlus,
      'protecao-essencial': data.links.contratacaoDireta.protecaoEssencial,
      'protecao-plus': data.links.contratacaoDireta.protecaoPlus,
    };

    const configuredUrl = directMap[plan.id];
    if (configuredUrl && configuredUrl.trim().length > 0) {
      return configuredUrl;
    }
    return buildWhatsAppLink(plan.whatsappContext);
  };

  const handleSimulatePlan = (planId: 'cuidado-essencial' | 'cuidado-plus') => {
    setSelectedHealthPlanId(planId);
    const el = document.getElementById('simulador');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const formatMoney = (v: number) =>
    v.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  return (
    <section
      id="planos"
      className="py-20 md:py-28 bg-canvas border-t border-canvas-border"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12 md:space-y-14">
        {/* Section Heading + Interactive Filter Tabs */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-medium text-marsala-600">
              Modalidades de assinatura
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-graphite-950 text-balance">
              {data.copy.plansTitle}
            </h2>
            <p className="text-base text-graphite-600 leading-relaxed">
              Conheça nossas quatro modalidades — duas focadas em{' '}
              <strong className="font-semibold text-graphite-900">
                Cuidado e Saúde
              </strong>{' '}
              e duas com{' '}
              <strong className="font-semibold text-graphite-900">
                Proteção Funerária
              </strong>{' '}
              incluída.
            </p>
          </div>

          {/* Accessible Category Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar categorias de planos"
            className="inline-flex flex-wrap p-1.5 rounded-xl bg-canvas-subtle border border-canvas-border self-start lg:self-end gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'todos'}
              onClick={() => onCategoryChange('todos')}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
                activeCategory === 'todos'
                  ? 'bg-canvas-pure text-graphite-950 shadow-sm'
                  : 'text-graphite-600 hover:text-graphite-950'
              }`}
            >
              Todos os planos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'saude'}
              onClick={() => onCategoryChange('saude')}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
                activeCategory === 'saude'
                  ? 'bg-canvas-pure text-graphite-950 shadow-sm'
                  : 'text-graphite-600 hover:text-graphite-950'
              }`}
            >
              Cuidado e Saúde
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'protecao'}
              onClick={() => onCategoryChange('protecao')}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 whitespace-nowrap inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
                activeCategory === 'protecao'
                  ? 'bg-graphite-900 text-white shadow-sm'
                  : 'text-graphite-600 hover:text-graphite-950'
              }`}
            >
              <Shield
                className={`w-4 h-4 ${
                  activeCategory === 'protecao'
                    ? 'text-champagne-300'
                    : 'text-graphite-500'
                }`}
                aria-hidden="true"
              />
              <span>Proteção Funerária</span>
            </button>
          </div>
        </div>

        {/* All 4 Plans Displayed Together by Default (or 2 when filtered) */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
            visiblePlans.length === 4 ? 'xl:grid-cols-4' : 'max-w-5xl'
          }`}
        >
          {visiblePlans.map((plan) => {
            const isHighlighted = Boolean(plan.recommended);
            const actionHref = getPlanActionHref(plan);
            const isCompactGrid = visiblePlans.length === 4;

            return (
              <article
                key={plan.id}
                className={`relative rounded-2xl border bg-canvas-pure overflow-hidden flex flex-col justify-between h-full transition-all duration-200 ease-editorial ${
                  isHighlighted
                    ? 'border-marsala-600/45 shadow-[0_14px_36px_rgba(24,25,29,0.06)]'
                    : 'border-canvas-border hover:border-graphite-300'
                }`}
              >
                {/* Top category band — uniform height across all 4 cards */}
                {plan.includesFuneral ? (
                  <div className="px-5 py-3 bg-graphite-900 text-white flex items-center justify-between gap-2 border-b border-graphite-800">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <Shield
                        className="w-3.5 h-3.5 text-champagne-300 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {plan.funeralHighlight ||
                          'Assistência Funerária incluída'}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="px-5 py-3 bg-canvas-subtle text-graphite-700 flex items-center justify-between gap-2 border-b border-canvas-border">
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <HeartPulse
                        className="w-3.5 h-3.5 text-marsala-600 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Cuidado e Saúde</span>
                    </div>
                  </div>
                )}

                <div
                  className={`${
                    isCompactGrid ? 'p-6' : 'p-6 sm:p-8'
                  } flex flex-col flex-grow justify-between`}
                >
                  <div>
                    <div className="min-h-[20px] flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-medium text-graphite-500">
                        {plan.includesFuneral
                          ? 'Proteção + Saúde'
                          : 'Saúde + Vantagens'}
                      </span>
                      {isHighlighted && (
                        <span className="text-xs font-semibold text-marsala-600 whitespace-nowrap">
                          Mais completo
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-xl tracking-[-0.02em] text-graphite-950 leading-snug">
                      {plan.name}
                    </h3>

                    <p className="mt-2 text-sm text-graphite-600 leading-relaxed min-h-[42px]">
                      {plan.tagline}
                    </p>

                    {/* Price Block */}
                    <div className="mt-6 pb-6 border-b border-canvas-border min-h-[82px] flex flex-col justify-end">
                      {plan.monthlyPrice !== null ? (
                        <div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-xs font-semibold text-graphite-500">
                              R$
                            </span>
                            <span className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-graphite-950 tabular-nums">
                              {plan.priceLabel}
                            </span>
                          </div>
                          <span className="text-xs text-graphite-500 block mt-1">
                            {plan.priceSublabel}
                          </span>
                        </div>
                      ) : (
                        <div>
                          <p className="font-display font-bold text-2xl tracking-[-0.02em] text-graphite-950">
                            {plan.priceLabel}
                          </p>
                          <p className="text-xs text-graphite-500 mt-1">
                            {plan.priceSublabel}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Features List */}
                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-graphite-700 leading-snug"
                        >
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.includesFuneral && idx === 0
                                ? 'text-champagne-500'
                                : 'text-marsala-600'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              plan.includesFuneral && idx === 0
                                ? 'font-semibold text-graphite-950'
                                : undefined
                            }
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-8 pt-5 border-t border-canvas-border space-y-2.5">
                    <a
                      href={actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2 ${
                        isHighlighted
                          ? 'bg-marsala-600 hover:bg-marsala-700 text-white'
                          : 'bg-graphite-900 hover:bg-graphite-800 text-white'
                      }`}
                    >
                      <span>
                        {plan.monthlyPrice === null
                          ? 'Consultar condições'
                          : 'Contratar plano'}
                      </span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    </a>

                    {plan.category === 'saude' ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleSimulatePlan(
                            plan.id as 'cuidado-essencial' | 'cuidado-plus'
                          )
                        }
                        className="min-h-[38px] w-full inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-xs font-semibold text-graphite-600 hover:text-graphite-950 hover:bg-canvas-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600"
                      >
                        Simular com adicionais
                      </button>
                    ) : (
                      <div className="min-h-[38px] flex items-center justify-center text-xs text-graphite-500">
                        Atendimento dedicado via WhatsApp
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Additional Members Transparent Rules Summary */}
        <div className="rounded-xl border border-canvas-border bg-canvas-subtle/70 px-6 py-5 flex items-start gap-3">
          <Info
            className="w-4 h-4 text-champagne-600 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-sm text-graphite-700 leading-relaxed">
            <span className="font-semibold text-graphite-950">
              Membros adicionais nos planos Cuidado (até{' '}
              {data.maxAdditionalMembers} por assinatura):
            </span>{' '}
            {data.additionalMemberTiers
              .filter((tier) => tier.kind !== 'servico')
              .map((tier, idx) => (
                <React.Fragment key={tier.id}>
                  {idx > 0 && ' · '}
                  {tier.label}{' '}
                  <strong className="tabular-nums text-graphite-950">
                    R$ {formatMoney(tier.monthlyPrice)}
                  </strong>
                </React.Fragment>
              ))}{' '}
            por membro/mês. Nos planos Proteção, a assistência funerária e os
            serviços de saúde seguem as condições vigentes informadas no
            atendimento oficial.
          </p>
        </div>

        {/* Interactive Subscription Simulator */}
        <PlanSimulator
          selectedHealthPlanId={selectedHealthPlanId}
          onSelectHealthPlan={setSelectedHealthPlanId}
          onContractComposition={onContractComposition}
        />
      </div>
    </section>
  );
};

export default Pricing;