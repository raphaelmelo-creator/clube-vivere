import React, { useMemo, useState } from 'react';
import { Minus, Plus, RotateCcw, ArrowRight, Users, Check } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SimulatedComposition, SimulatedMemberSlot } from '../types';
import VivereBotanicalMotif from './VivereBotanicalMotif';

type HealthPlanId = 'cuidado-essencial' | 'cuidado-plus';

const formatBRL = (value: number): string =>
  value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

interface PlanSimulatorProps {
  selectedHealthPlanId: HealthPlanId;
  onSelectHealthPlan: (planId: HealthPlanId) => void;
  onContractComposition: (composition: SimulatedComposition) => void;
}

const PlanSimulator: React.FC<PlanSimulatorProps> = ({
  selectedHealthPlanId,
  onSelectHealthPlan,
  onContractComposition,
}) => {
  const { data } = useSiteData();
  const [counts, setCounts] = useState<Record<string, number>>({});

  const healthPlans = useMemo(
    () => data.plans.filter((p) => p.category === 'saude'),
    [data.plans]
  );

  const selectedPlan =
    healthPlans.find((p) => p.id === selectedHealthPlanId) ??
    healthPlans[1] ??
    healthPlans[0];

  const memberTiers = useMemo(
    () => data.additionalMemberTiers.filter((t) => t.kind !== 'servico'),
    [data.additionalMemberTiers]
  );

  const serviceTiers = useMemo(
    () => data.additionalMemberTiers.filter((t) => t.kind === 'servico'),
    [data.additionalMemberTiers]
  );

  const totalMembers = useMemo(
    () => memberTiers.reduce((sum, t) => sum + (counts[t.id] || 0), 0),
    [memberTiers, counts]
  );

  const totalServices = useMemo(
    () => serviceTiers.reduce((sum, t) => sum + (counts[t.id] || 0), 0),
    [serviceTiers, counts]
  );

  const remainingMemberSlots = Math.max(
    0,
    data.maxAdditionalMembers - totalMembers
  );

  const hasAnySelection = totalMembers > 0 || totalServices > 0;

  const handleAdjustMember = (tierId: string, delta: number) => {
    setCounts((prev) => {
      const currentMembers = memberTiers.reduce(
        (sum, t) => sum + (prev[t.id] || 0),
        0
      );
      if (delta > 0 && currentMembers >= data.maxAdditionalMembers) {
        return prev;
      }
      const nextVal = Math.max(0, (prev[tierId] || 0) + delta);
      return { ...prev, [tierId]: nextVal };
    });
  };

  const handleToggleService = (tierId: string) => {
    setCounts((prev) => ({
      ...prev,
      [tierId]: (prev[tierId] || 0) > 0 ? 0 : 1,
    }));
  };

  const handleReset = () => {
    setCounts({});
  };

  const breakdown = useMemo(() => {
    const titularPrice = selectedPlan?.monthlyPrice ?? 0;

    const selectedMembers = memberTiers
      .map((tier) => {
        const qty = counts[tier.id] || 0;
        return { tier, qty, subtotal: qty * tier.monthlyPrice };
      })
      .filter((item) => item.qty > 0);

    const selectedServices = serviceTiers
      .map((tier) => {
        const qty = counts[tier.id] || 0;
        return { tier, qty, subtotal: qty * tier.monthlyPrice };
      })
      .filter((item) => item.qty > 0);

    const membersTotal = selectedMembers.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );
    const servicesTotal = selectedServices.reduce(
      (sum, item) => sum + item.subtotal,
      0
    );

    return {
      titularPrice,
      selectedMembers,
      selectedServices,
      grandTotal: titularPrice + membersTotal + servicesTotal,
    };
  }, [selectedPlan, counts, memberTiers, serviceTiers]);

  const handleProceedToCheckout = () => {
    if (!selectedPlan) return;

    const memberSlots: SimulatedMemberSlot[] = [];
    let slotCounter = 1;
    breakdown.selectedMembers.forEach(({ tier, qty }) => {
      for (let i = 0; i < qty; i++) {
        memberSlots.push({
          slotIndex: slotCounter++,
          tierId: tier.id,
          tierLabel: tier.label,
          monthlyPrice: tier.monthlyPrice,
        });
      }
    });

    onContractComposition({
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      planShortName: selectedPlan.shortName,
      titularPrice: breakdown.titularPrice,
      memberSlots,
      selectedServices: breakdown.selectedServices.map(({ tier }) => ({
        id: tier.id,
        label: tier.label,
        monthlyPrice: tier.monthlyPrice,
      })),
      grandTotal: breakdown.grandTotal,
    });
  };

  if (!selectedPlan) return null;

  return (
    <div
      id="simulador"
      className="reveal rounded-2xl border border-canvas-border bg-canvas-pure overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Configuration Panel */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-marsala-600">
                Simulador · Planos Cuidado e Saúde
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-graphite-950">
                Monte sua assinatura
              </h3>
              <p className="text-sm text-graphite-600 leading-relaxed max-w-lg">
                Escolha o plano do titular e, se desejar, inclua até{' '}
                <strong className="font-semibold text-graphite-900">
                  {data.maxAdditionalMembers} membros adicionais
                </strong>{' '}
                e serviços opcionais conforme sua necessidade.
              </p>
            </div>

            {hasAnySelection && (
              <button
                type="button"
                onClick={handleReset}
                className="self-start inline-flex items-center gap-1.5 text-xs font-semibold text-graphite-500 hover:text-graphite-900 transition-colors py-1.5 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Limpar seleção
              </button>
            )}
          </div>

          {/* Step 1: Titular Plan */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-graphite-500">
              Plano do titular
            </p>
            <div
              role="radiogroup"
              aria-label="Escolha o plano do titular"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {healthPlans.map((plan) => {
                const isSelected = plan.id === selectedPlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectHealthPlan(plan.id as HealthPlanId)}
                    className={`text-left p-4 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
                      isSelected
                        ? 'border-marsala-600 bg-marsala-50/60'
                        : 'border-canvas-border bg-canvas hover:border-graphite-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display font-bold text-sm text-graphite-950">
                        {plan.name}
                      </span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'border-marsala-600'
                            : 'border-graphite-300'
                        }`}
                      >
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-marsala-600" />
                        )}
                      </span>
                    </div>
                    <p className="mt-1.5 font-display font-bold text-lg text-graphite-950 tabular-nums">
                      R$ {plan.priceLabel}
                      <span className="text-xs font-medium text-graphite-500">
                        /mês
                      </span>
                    </p>
                    <p className="mt-1 text-xs text-graphite-600">
                      {plan.id === 'cuidado-plus'
                        ? 'Clínico geral 24h sem limites + 14 especialidades'
                        : 'Clínico geral 24h/7d sem limites de uso'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Additional Members */}
          {memberTiers.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold text-graphite-500">
                  Membros adicionais (opcional)
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-graphite-600 tabular-nums">
                  <Users
                    className="w-3.5 h-3.5 text-champagne-500"
                    aria-hidden="true"
                  />
                  {totalMembers} de {data.maxAdditionalMembers} selecionados
                </span>
              </div>

              <div className="divide-y divide-canvas-border border border-canvas-border rounded-xl bg-canvas-pure">
                {memberTiers.map((tier) => {
                  const qty = counts[tier.id] || 0;
                  return (
                    <div
                      key={tier.id}
                      className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-baseline gap-2.5 flex-wrap">
                          <span className="font-display font-semibold text-sm text-graphite-950">
                            {tier.label}
                          </span>
                          <span className="text-sm font-semibold text-marsala-600 tabular-nums">
                            + R$ {formatBRL(tier.monthlyPrice)}/mês
                          </span>
                        </div>
                        <p className="text-xs text-graphite-500">
                          {tier.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleAdjustMember(tier.id, -1)}
                          disabled={qty === 0}
                          aria-label={`Remover membro ${tier.label}`}
                          className="w-10 h-10 rounded-lg border border-canvas-border bg-canvas-pure hover:bg-canvas-subtle disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-graphite-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <span
                          aria-live="polite"
                          className="w-8 text-center font-display font-bold text-base text-graphite-950 tabular-nums"
                        >
                          {qty}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleAdjustMember(tier.id, 1)}
                          disabled={remainingMemberSlots <= 0}
                          aria-label={`Adicionar membro ${tier.label}`}
                          className="w-10 h-10 rounded-lg border border-canvas-border bg-canvas-pure hover:bg-canvas-subtle disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-graphite-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {remainingMemberSlots === 0 && (
                <p className="text-xs text-graphite-500">
                  Limite de {data.maxAdditionalMembers} membros adicionais por
                  assinatura atingido.
                </p>
              )}
            </div>
          )}

          {/* Step 3: Optional Extra Services (e.g. Telepet, CHTV) */}
          {serviceTiers.length > 0 && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-graphite-500">
                Serviços adicionais (opcional)
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {serviceTiers.map((tier) => {
                  const isActive = (counts[tier.id] || 0) > 0;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isActive}
                      onClick={() => handleToggleService(tier.id)}
                      className={`text-left p-4 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
                        isActive
                          ? 'border-marsala-600 bg-marsala-50/60'
                          : 'border-canvas-border bg-canvas hover:border-graphite-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-0.5">
                          <span className="font-display font-semibold text-sm text-graphite-950 block">
                            {tier.label}
                          </span>
                          <span className="text-xs font-semibold text-marsala-600 tabular-nums block">
                            + R$ {formatBRL(tier.monthlyPrice)}/mês
                          </span>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                            isActive
                              ? 'bg-marsala-600 border-marsala-600 text-white'
                              : 'border-graphite-300 bg-canvas-pure'
                          }`}
                        >
                          {isActive && (
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-graphite-500 leading-relaxed">
                        {tier.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Live Summary Panel */}
        <div className="relative overflow-hidden lg:col-span-5 bg-graphite-900 text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <VivereBotanicalMotif
            variant="leaves"
            className="pointer-events-none select-none absolute -bottom-8 -right-6 w-52 text-champagne-300/[0.07]"
          />
          <div className="relative z-10 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-medium text-champagne-300">
                Resumo da simulação
              </p>
              <h4 className="font-display font-bold text-xl tracking-tight text-white">
                {selectedPlan.name}
              </h4>
            </div>

            <div className="space-y-3 pt-4 border-t border-graphite-800 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-graphite-300">
                  1 titular · {selectedPlan.shortName}
                </span>
                <span className="font-semibold text-white tabular-nums whitespace-nowrap">
                  R$ {formatBRL(breakdown.titularPrice)}
                </span>
              </div>

              {breakdown.selectedMembers.map(({ tier, qty, subtotal }) => (
                <div
                  key={tier.id}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-graphite-300">
                    {qty} {qty === 1 ? 'adicional' : 'adicionais'} ·{' '}
                    {tier.label}
                  </span>
                  <span className="font-semibold text-white tabular-nums whitespace-nowrap">
                    R$ {formatBRL(subtotal)}
                  </span>
                </div>
              ))}

              {breakdown.selectedServices.map(({ tier, subtotal }) => (
                <div
                  key={tier.id}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-champagne-200">{tier.label}</span>
                  <span className="font-semibold text-white tabular-nums whitespace-nowrap">
                    R$ {formatBRL(subtotal)}
                  </span>
                </div>
              ))}

              {!hasAnySelection && (
                <p className="text-xs text-graphite-400">
                  Nenhum item adicional selecionado.
                </p>
              )}
            </div>

            <div className="pt-5 border-t border-graphite-800">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-graphite-300">
                  Total mensal estimado
                </span>
                <div className="text-right">
                  <span className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white tabular-nums">
                    R$ {formatBRL(breakdown.grandTotal)}
                  </span>
                  <span className="text-xs text-graphite-400 block mt-0.5">
                    /mês · {1 + totalMembers}{' '}
                    {totalMembers === 0 ? 'pessoa' : 'pessoas'}
                    {totalServices > 0
                      ? ` · ${totalServices} ${
                          totalServices === 1 ? 'serviço extra' : 'serviços extras'
                        }`
                      : ''}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-graphite-800 space-y-3">
            <button
              type="button"
              onClick={handleProceedToCheckout}
              className="group min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-marsala-600 hover:bg-marsala-500 text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
            >
              <span>Contratar esta composição</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <p className="text-xs text-graphite-400 leading-relaxed text-center">
              Na próxima etapa você informará os dados do titular
              {totalMembers > 0 ? ' e dos dependentes' : ''} antes do envio ao
              WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlanSimulator;
