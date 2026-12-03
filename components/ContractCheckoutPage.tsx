import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  AlertCircle,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { SimulatedComposition } from '../types';
import BrandLogo from './BrandLogo';

interface ContractCheckoutPageProps {
  composition: SimulatedComposition;
  onBack: () => void;
}

interface TitularForm {
  fullName: string;
  cpf: string;
  birthDate: string;
  phone: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  cityState: string;
}

interface DependentForm {
  fullName: string;
  cpf: string;
  birthDate: string;
  phone: string;
  sameAddressAsTitular: boolean;
  address: string;
}

const formatBRL = (value: number): string =>
  value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const formatCPF = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
};

const isValidCPF = (cpf: string): boolean => {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(digits.charAt(i), 10) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10) remainder = 0;
  if (remainder !== parseInt(digits.charAt(9), 10)) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(digits.charAt(i), 10) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10) remainder = 0;
  return remainder === parseInt(digits.charAt(10), 10);
};

const formatPhone = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
};

const formatCEP = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 5) return digits;
  return `${digits.slice(0, 5)}-${digits.slice(5)}`;
};

const formatDateBR = (isoDate: string): string => {
  if (!isoDate || !isoDate.includes('-')) return isoDate;
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
};

const isValidBirthDate = (isoDate: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return false;
  const now = new Date();
  const minYear = now.getFullYear() - 125;
  return date <= now && date.getFullYear() >= minYear;
};

const ContractCheckoutPage: React.FC<ContractCheckoutPageProps> = ({
  composition,
  onBack,
}) => {
  const { data, buildWhatsAppLink } = useSiteData();

  const [titular, setTitular] = useState<TitularForm>({
    fullName: '',
    cpf: '',
    birthDate: '',
    phone: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    cityState: '',
  });

  const [dependents, setDependents] = useState<DependentForm[]>(() =>
    composition.memberSlots.map(() => ({
      fullName: '',
      cpf: '',
      birthDate: '',
      phone: '',
      sameAddressAsTitular: true,
      address: '',
    }))
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validatedUrl, setValidatedUrl] = useState<string | null>(null);
  const [validatedMessage, setValidatedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const hiddenLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearFieldError = (key: string) => {
    if (!errors[key]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const formattedTitularAddress = useMemo(() => {
    const parts = [
      titular.street.trim(),
      titular.number.trim() ? `nº ${titular.number.trim()}` : '',
      titular.complement.trim(),
      titular.neighborhood.trim(),
      titular.cityState.trim(),
      titular.cep.trim() ? `CEP ${titular.cep.trim()}` : '',
    ].filter(Boolean);
    return parts.join(', ');
  }, [titular]);

  const validateAll = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (titular.fullName.trim().length < 3) {
      nextErrors['titular.fullName'] = 'Informe o nome completo do titular.';
    }
    if (!isValidCPF(titular.cpf)) {
      nextErrors['titular.cpf'] = 'Informe um CPF válido.';
    }
    if (!isValidBirthDate(titular.birthDate)) {
      nextErrors['titular.birthDate'] = 'Informe uma data de nascimento válida.';
    }
    if (titular.phone.trim()) {
      const phoneDigits = titular.phone.replace(/\D/g, '');
      if (phoneDigits.length < 10) {
        nextErrors['titular.phone'] =
          'Informe um celular válido com DDD ou deixe em branco.';
      }
    }
    if (titular.street.trim().length < 3) {
      nextErrors['titular.street'] = 'Informe a rua ou avenida.';
    }
    if (!titular.number.trim()) {
      nextErrors['titular.number'] = 'Informe o número (ou S/N).';
    }
    if (titular.neighborhood.trim().length < 2) {
      nextErrors['titular.neighborhood'] = 'Informe o bairro.';
    }
    if (titular.cityState.trim().length < 3) {
      nextErrors['titular.cityState'] = 'Informe a cidade e estado.';
    }
    if (titular.cep.replace(/\D/g, '').length !== 8) {
      nextErrors['titular.cep'] = 'Informe um CEP válido (8 dígitos).';
    }

    dependents.forEach((dep, idx) => {
      if (dep.fullName.trim().length < 3) {
        nextErrors[`dep.${idx}.fullName`] =
          'Informe o nome completo do dependente.';
      }
      if (!isValidCPF(dep.cpf)) {
        nextErrors[`dep.${idx}.cpf`] = 'Informe um CPF válido.';
      }
      if (!isValidBirthDate(dep.birthDate)) {
        nextErrors[`dep.${idx}.birthDate`] =
          'Informe uma data de nascimento válida.';
      }
      if (dep.phone.trim()) {
        const phoneDigits = dep.phone.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
          nextErrors[`dep.${idx}.phone`] =
            'Informe um celular válido com DDD ou deixe em branco.';
        }
      }
      if (!dep.sameAddressAsTitular && dep.address.trim().length < 8) {
        nextErrors[`dep.${idx}.address`] =
          'Informe o endereço completo do dependente.';
      }
    });

    return nextErrors;
  };

  const buildCompleteWhatsAppMessage = (): string => {
    const lines: string[] = [
      `Olá! Gostaria de finalizar a contratação da minha assinatura no ${data.brand.name}.`,
      '',
      `*RESUMO DA COMPOSIÇÃO*`,
      `• Plano Titular: ${composition.planName} (R$ ${formatBRL(composition.titularPrice)}/mês)`,
    ];

    if (composition.memberSlots.length > 0) {
      lines.push(`• Dependentes / Membros adicionais: ${composition.memberSlots.length}`);
    }

    if (composition.selectedServices.length > 0) {
      lines.push(`• Serviços adicionais:`);
      composition.selectedServices.forEach((svc) => {
        lines.push(`  - ${svc.label} (R$ ${formatBRL(svc.monthlyPrice)}/mês)`);
      });
    }

    lines.push(
      `• *Total mensal estimado: R$ ${formatBRL(composition.grandTotal)}/mês*`,
      '',
      `*DADOS DO TITULAR*`,
      `• Nome completo: ${titular.fullName.trim()}`,
      `• CPF: ${titular.cpf.trim()}`,
      `• Data de nascimento: ${formatDateBR(titular.birthDate)}`,
      `• Endereço: ${formattedTitularAddress}`
    );

    if (titular.phone.trim()) {
      lines.push(`• Celular: ${titular.phone.trim()}`);
    }

    if (dependents.length > 0) {
      lines.push('', `*DADOS DOS DEPENDENTES (${dependents.length})*`);
      dependents.forEach((dep, idx) => {
        const slot = composition.memberSlots[idx];
        const depAddress = dep.sameAddressAsTitular
          ? `${formattedTitularAddress} (mesmo do titular)`
          : dep.address.trim();

        lines.push(
          '',
          `Dependente ${idx + 1} — ${slot.tierLabel} (R$ ${formatBRL(slot.monthlyPrice)}/mês)`,
          `• Nome completo: ${dep.fullName.trim()}`,
          `• CPF: ${dep.cpf.trim()}`,
          `• Data de nascimento: ${formatDateBR(dep.birthDate)}`,
          `• Endereço: ${depAddress}`
        );
        if (dep.phone.trim()) {
          lines.push(`• Celular: ${dep.phone.trim()}`);
        }
      });
    }

    return lines.join('\n');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateAll();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedUrl(null);
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.querySelector(`[data-field="${firstKey}"]`);
      if (el instanceof HTMLElement) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
      return;
    }

    setErrors({});
    const message = buildCompleteWhatsAppMessage();
    const url = buildWhatsAppLink(message);
    setValidatedMessage(message);
    setValidatedUrl(url);

    // Trigger direct navigation via anchor tag in next microtask
    setTimeout(() => {
      hiddenLinkRef.current?.click();
    }, 60);
  };

  const handleCopyMessage = async () => {
    if (!validatedMessage) return;
    try {
      await navigator.clipboard.writeText(validatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if restricted
    }
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 rounded-lg border bg-canvas-pure text-sm text-graphite-900 placeholder:text-graphite-400 focus:outline-none focus:ring-2 focus:ring-marsala-600 focus:border-transparent transition-colors';

  const getFieldClass = (key: string) =>
    `${inputBaseClass} ${
      errors[key] ? 'border-marsala-600 bg-marsala-50/40' : 'border-canvas-border'
    }`;

  const errorCount = Object.keys(errors).length;

  return (
    <div className="min-h-screen bg-canvas text-graphite-900 flex flex-col">
      {/* Clean Dedicated Top Bar */}
      <header className="sticky top-0 z-40 bg-canvas-pure/95 backdrop-blur-md border-b border-canvas-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-semibold text-graphite-700 hover:text-marsala-600 transition-colors min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded-lg px-2 -ml-2"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar ao site</span>
          </button>

          <BrandLogo variant="dark" className="h-8" />

          <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-graphite-500">
            <ShieldCheck
              className="w-4 h-4 text-champagne-500"
              aria-hidden="true"
            />
            <span>Envio direto ao WhatsApp oficial</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10 space-y-2.5">
            <p className="text-sm font-medium text-marsala-600">
              Etapa final da simulação
            </p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-graphite-950 text-balance">
              Informe os dados para contratação
            </h1>
            <p className="text-sm sm:text-base text-graphite-600 leading-relaxed">
              Preencha as informações obrigatórias do titular
              {dependents.length > 0
                ? ` e ${
                    dependents.length === 1
                      ? 'do dependente selecionado'
                      : `dos ${dependents.length} dependentes selecionados`
                  }`
                : ''}
              . Somente após o preenchimento os dados serão enviados diretamente
              para o WhatsApp oficial do {data.brand.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Registration Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 space-y-7"
            >
              {/* TITULAR CARD */}
              <section className="rounded-2xl border border-canvas-border bg-canvas-pure p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-canvas-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-canvas-subtle border border-canvas-border flex items-center justify-center text-marsala-600">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-lg text-graphite-950">
                        Dados do Titular
                      </h2>
                      <p className="text-xs text-graphite-500">
                        {composition.planName} · R${' '}
                        {formatBRL(composition.titularPrice)}/mês
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-graphite-500">
                    * Obrigatório
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label
                      htmlFor="titular-name"
                      className="text-xs font-semibold text-graphite-700 block"
                    >
                      Nome completo *
                    </label>
                    <input
                      id="titular-name"
                      data-field="titular.fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Ex.: Maria Silva Oliveira"
                      value={titular.fullName}
                      onChange={(e) => {
                        setTitular((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }));
                        clearFieldError('titular.fullName');
                      }}
                      className={getFieldClass('titular.fullName')}
                    />
                    {errors['titular.fullName'] && (
                      <p className="text-xs text-marsala-600 font-medium">
                        {errors['titular.fullName']}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="titular-cpf"
                      className="text-xs font-semibold text-graphite-700 block"
                    >
                      CPF *
                    </label>
                    <input
                      id="titular-cpf"
                      data-field="titular.cpf"
                      type="text"
                      inputMode="numeric"
                      placeholder="000.000.000-00"
                      value={titular.cpf}
                      onChange={(e) => {
                        setTitular((prev) => ({
                          ...prev,
                          cpf: formatCPF(e.target.value),
                        }));
                        clearFieldError('titular.cpf');
                      }}
                      className={`${getFieldClass('titular.cpf')} tabular-nums`}
                    />
                    {errors['titular.cpf'] && (
                      <p className="text-xs text-marsala-600 font-medium">
                        {errors['titular.cpf']}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="titular-birth"
                      className="text-xs font-semibold text-graphite-700 block"
                    >
                      Data de nascimento *
                    </label>
                    <input
                      id="titular-birth"
                      data-field="titular.birthDate"
                      type="date"
                      value={titular.birthDate}
                      onChange={(e) => {
                        setTitular((prev) => ({
                          ...prev,
                          birthDate: e.target.value,
                        }));
                        clearFieldError('titular.birthDate');
                      }}
                      className={`${getFieldClass('titular.birthDate')} tabular-nums`}
                    />
                    {errors['titular.birthDate'] && (
                      <p className="text-xs text-marsala-600 font-medium">
                        {errors['titular.birthDate']}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label
                      htmlFor="titular-phone"
                      className="text-xs font-semibold text-graphite-700 block"
                    >
                      Número de celular{' '}
                      <span className="font-normal text-graphite-400">
                        (opcional)
                      </span>
                    </label>
                    <input
                      id="titular-phone"
                      data-field="titular.phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="(00) 00000-0000"
                      value={titular.phone}
                      onChange={(e) => {
                        setTitular((prev) => ({
                          ...prev,
                          phone: formatPhone(e.target.value),
                        }));
                        clearFieldError('titular.phone');
                      }}
                      className={`${getFieldClass('titular.phone')} tabular-nums`}
                    />
                    {errors['titular.phone'] && (
                      <p className="text-xs text-marsala-600 font-medium">
                        {errors['titular.phone']}
                      </p>
                    )}
                  </div>
                </div>

                {/* Address Subsection */}
                <div className="pt-4 border-t border-canvas-border space-y-4">
                  <p className="text-xs font-semibold text-graphite-500">
                    Endereço do titular *
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                    <div className="sm:col-span-2 space-y-1.5">
                      <label
                        htmlFor="titular-cep"
                        className="text-xs font-semibold text-graphite-700 block"
                      >
                        CEP *
                      </label>
                      <input
                        id="titular-cep"
                        data-field="titular.cep"
                        type="text"
                        inputMode="numeric"
                        placeholder="00000-000"
                        value={titular.cep}
                        onChange={(e) => {
                          setTitular((prev) => ({
                            ...prev,
                            cep: formatCEP(e.target.value),
                          }));
                          clearFieldError('titular.cep');
                        }}
                        className={`${getFieldClass('titular.cep')} tabular-nums`}
                      />
                      {errors['titular.cep'] && (
                        <p className="text-xs text-marsala-600 font-medium">
                          {errors['titular.cep']}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-4 space-y-1.5">
                      <label
                        htmlFor="titular-street"
                        className="text-xs font-semibold text-graphite-700 block"
                      >
                        Rua / Avenida *
                      </label>
                      <input
                        id="titular-street"
                        data-field="titular.street"
                        type="text"
                        placeholder="Nome da rua ou avenida"
                        value={titular.street}
                        onChange={(e) => {
                          setTitular((prev) => ({
                            ...prev,
                            street: e.target.value,
                          }));
                          clearFieldError('titular.street');
                        }}
                        className={getFieldClass('titular.street')}
                      />
                      {errors['titular.street'] && (
                        <p className="text-xs text-marsala-600 font-medium">
                          {errors['titular.street']}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2 space-y-1.5">
                      <label
                        htmlFor="titular-number"
                        className="text-xs font-semibold text-graphite-700 block"
                      >
                        Número *
                      </label>
                      <input
                        id="titular-number"
                        data-field="titular.number"
                        type="text"
                        placeholder="Ex.: 120"
                        value={titular.number}
                        onChange={(e) => {
                          setTitular((prev) => ({
                            ...prev,
                            number: e.target.value,
                          }));
                          clearFieldError('titular.number');
                        }}
                        className={getFieldClass('titular.number')}
                      />
                      {errors['titular.number'] && (
                        <p className="text-xs text-marsala-600 font-medium">
                          {errors['titular.number']}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-4 space-y-1.5">
                      <label
                        htmlFor="titular-complement"
                        className="text-xs font-semibold text-graphite-700 block"
                      >
                        Complemento{' '}
                        <span className="font-normal text-graphite-400">
                          (opcional)
                        </span>
                      </label>
                      <input
                        id="titular-complement"
                        type="text"
                        placeholder="Apartamento, bloco, referência"
                        value={titular.complement}
                        onChange={(e) =>
                          setTitular((prev) => ({
                            ...prev,
                            complement: e.target.value,
                          }))
                        }
                        className={`${inputBaseClass} border-canvas-border`}
                      />
                    </div>

                    <div className="sm:col-span-3 space-y-1.5">
                      <label
                        htmlFor="titular-neighborhood"
                        className="text-xs font-semibold text-graphite-700 block"
                      >
                        Bairro *
                      </label>
                      <input
                        id="titular-neighborhood"
                        data-field="titular.neighborhood"
                        type="text"
                        placeholder="Nome do bairro"
                        value={titular.neighborhood}
                        onChange={(e) => {
                          setTitular((prev) => ({
                            ...prev,
                            neighborhood: e.target.value,
                          }));
                          clearFieldError('titular.neighborhood');
                        }}
                        className={getFieldClass('titular.neighborhood')}
                      />
                      {errors['titular.neighborhood'] && (
                        <p className="text-xs text-marsala-600 font-medium">
                          {errors['titular.neighborhood']}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-3 space-y-1.5">
                      <label
                        htmlFor="titular-city"
                        className="text-xs font-semibold text-graphite-700 block"
                      >
                        Cidade / UF *
                      </label>
                      <input
                        id="titular-city"
                        data-field="titular.cityState"
                        type="text"
                        placeholder="Ex.: Imperatriz - MA"
                        value={titular.cityState}
                        onChange={(e) => {
                          setTitular((prev) => ({
                            ...prev,
                            cityState: e.target.value,
                          }));
                          clearFieldError('titular.cityState');
                        }}
                        className={getFieldClass('titular.cityState')}
                      />
                      {errors['titular.cityState'] && (
                        <p className="text-xs text-marsala-600 font-medium">
                          {errors['titular.cityState']}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* DEPENDENTS CARDS */}
              {dependents.map((dep, idx) => {
                const slot = composition.memberSlots[idx];

                const updateDep = (patch: Partial<DependentForm>) => {
                  setDependents((prev) =>
                    prev.map((item, i) =>
                      i === idx ? { ...item, ...patch } : item
                    )
                  );
                };

                return (
                  <section
                    key={`${slot.tierId}-${slot.slotIndex}`}
                    className="rounded-2xl border border-canvas-border bg-canvas-pure p-6 sm:p-8 space-y-5"
                  >
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-canvas-border">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-canvas-subtle border border-canvas-border flex items-center justify-center text-marsala-600">
                          <Users className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h2 className="font-display font-bold text-lg text-graphite-950">
                            Dependente {idx + 1}
                          </h2>
                          <p className="text-xs text-graphite-500 tabular-nums">
                            {slot.tierLabel} · + R$ {formatBRL(slot.monthlyPrice)}
                            /mês
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-graphite-500">
                        * Obrigatório
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2 space-y-1.5">
                        <label
                          htmlFor={`dep-${idx}-name`}
                          className="text-xs font-semibold text-graphite-700 block"
                        >
                          Nome completo do dependente *
                        </label>
                        <input
                          id={`dep-${idx}-name`}
                          data-field={`dep.${idx}.fullName`}
                          type="text"
                          placeholder="Nome completo"
                          value={dep.fullName}
                          onChange={(e) => {
                            updateDep({ fullName: e.target.value });
                            clearFieldError(`dep.${idx}.fullName`);
                          }}
                          className={getFieldClass(`dep.${idx}.fullName`)}
                        />
                        {errors[`dep.${idx}.fullName`] && (
                          <p className="text-xs text-marsala-600 font-medium">
                            {errors[`dep.${idx}.fullName`]}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor={`dep-${idx}-cpf`}
                          className="text-xs font-semibold text-graphite-700 block"
                        >
                          CPF *
                        </label>
                        <input
                          id={`dep-${idx}-cpf`}
                          data-field={`dep.${idx}.cpf`}
                          type="text"
                          inputMode="numeric"
                          placeholder="000.000.000-00"
                          value={dep.cpf}
                          onChange={(e) => {
                            updateDep({ cpf: formatCPF(e.target.value) });
                            clearFieldError(`dep.${idx}.cpf`);
                          }}
                          className={`${getFieldClass(`dep.${idx}.cpf`)} tabular-nums`}
                        />
                        {errors[`dep.${idx}.cpf`] && (
                          <p className="text-xs text-marsala-600 font-medium">
                            {errors[`dep.${idx}.cpf`]}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor={`dep-${idx}-birth`}
                          className="text-xs font-semibold text-graphite-700 block"
                        >
                          Data de nascimento *
                        </label>
                        <input
                          id={`dep-${idx}-birth`}
                          data-field={`dep.${idx}.birthDate`}
                          type="date"
                          value={dep.birthDate}
                          onChange={(e) => {
                            updateDep({ birthDate: e.target.value });
                            clearFieldError(`dep.${idx}.birthDate`);
                          }}
                          className={`${getFieldClass(`dep.${idx}.birthDate`)} tabular-nums`}
                        />
                        {errors[`dep.${idx}.birthDate`] && (
                          <p className="text-xs text-marsala-600 font-medium">
                            {errors[`dep.${idx}.birthDate`]}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2 space-y-1.5">
                        <label
                          htmlFor={`dep-${idx}-phone`}
                          className="text-xs font-semibold text-graphite-700 block"
                        >
                          Número de celular{' '}
                          <span className="font-normal text-graphite-400">
                            (opcional)
                          </span>
                        </label>
                        <input
                          id={`dep-${idx}-phone`}
                          data-field={`dep.${idx}.phone`}
                          type="tel"
                          inputMode="tel"
                          placeholder="(00) 00000-0000"
                          value={dep.phone}
                          onChange={(e) => {
                            updateDep({ phone: formatPhone(e.target.value) });
                            clearFieldError(`dep.${idx}.phone`);
                          }}
                          className={`${getFieldClass(`dep.${idx}.phone`)} tabular-nums`}
                        />
                        {errors[`dep.${idx}.phone`] && (
                          <p className="text-xs text-marsala-600 font-medium">
                            {errors[`dep.${idx}.phone`]}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2 pt-2 space-y-3">
                        <label className="inline-flex items-center gap-2.5 text-sm text-graphite-700 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={dep.sameAddressAsTitular}
                            onChange={(e) => {
                              updateDep({
                                sameAddressAsTitular: e.target.checked,
                              });
                              clearFieldError(`dep.${idx}.address`);
                            }}
                            className="w-4 h-4 accent-marsala-600 rounded"
                          />
                          <span>Usar o mesmo endereço do titular</span>
                        </label>

                        {!dep.sameAddressAsTitular && (
                          <div className="space-y-1.5">
                            <label
                              htmlFor={`dep-${idx}-address`}
                              className="text-xs font-semibold text-graphite-700 block"
                            >
                              Endereço completo do dependente *
                            </label>
                            <input
                              id={`dep-${idx}-address`}
                              data-field={`dep.${idx}.address`}
                              type="text"
                              placeholder="Rua, número, bairro, cidade - UF, CEP"
                              value={dep.address}
                              onChange={(e) => {
                                updateDep({ address: e.target.value });
                                clearFieldError(`dep.${idx}.address`);
                              }}
                              className={getFieldClass(`dep.${idx}.address`)}
                            />
                            {errors[`dep.${idx}.address`] && (
                              <p className="text-xs text-marsala-600 font-medium">
                                {errors[`dep.${idx}.address`]}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </section>
                );
              })}

              {/* Validation Error Summary */}
              {errorCount > 0 && (
                <div
                  role="alert"
                  className="rounded-xl border border-marsala-200 bg-marsala-50 px-5 py-4 flex items-start gap-3 text-sm text-marsala-800"
                >
                  <AlertCircle
                    className="w-4 h-4 text-marsala-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p>
                    Revise {errorCount}{' '}
                    {errorCount === 1
                      ? 'campo obrigatório pendente'
                      : 'campos obrigatórios pendentes'}{' '}
                    antes de enviar para o WhatsApp da empresa.
                  </p>
                </div>
              )}

              {/* Confirmation Banner Once Validated */}
              {validatedUrl && (
                <div
                  role="status"
                  className="rounded-2xl border border-champagne-300 bg-champagne-50 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-marsala-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="font-display font-bold text-base text-graphite-950">
                        Dados prontos para envio ao WhatsApp oficial
                      </p>
                      <p className="text-xs sm:text-sm text-graphite-600">
                        Se a janela do WhatsApp não abriu automaticamente,
                        clique no botão abaixo para enviar sua solicitação agora.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={validatedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-marsala-600 hover:bg-marsala-700 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      <span>Abrir conversa no WhatsApp</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-canvas-border bg-canvas-pure hover:bg-canvas-subtle text-graphite-800 text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-marsala-600" aria-hidden="true" />
                          <span>Mensagem copiada</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copiar mensagem</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Hidden anchor used to launch WhatsApp cleanly without window.open */}
              <a
                ref={hiddenLinkRef}
                href={validatedUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden"
                aria-hidden="true"
                tabIndex={-1}
              >
                WhatsApp
              </a>

              {/* Primary Submit Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="group min-h-[52px] flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-marsala-600 hover:bg-marsala-700 text-white text-sm sm:text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2"
                >
                  <span>Finalizar e enviar para o WhatsApp</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={onBack}
                  className="min-h-[52px] px-6 py-3.5 rounded-xl border border-canvas-border bg-canvas-pure hover:bg-canvas-subtle text-graphite-700 text-sm font-semibold transition-colors"
                >
                  Alterar composição
                </button>
              </div>
            </form>

            {/* Sticky Composition Summary Sidebar */}
            <aside className="lg:col-span-5 lg:sticky lg:top-[96px]">
              <div className="rounded-2xl bg-graphite-900 text-white p-6 sm:p-8 space-y-6 border border-graphite-800">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-champagne-300">
                    Resumo da assinatura escolhida
                  </p>
                  <h2 className="font-display font-bold text-xl tracking-tight text-white">
                    {composition.planName}
                  </h2>
                </div>

                <div className="space-y-3 pt-4 border-t border-graphite-800 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-graphite-300">
                      1 titular · {composition.planShortName}
                    </span>
                    <span className="font-semibold text-white tabular-nums whitespace-nowrap">
                      R$ {formatBRL(composition.titularPrice)}
                    </span>
                  </div>

                  {composition.memberSlots.map((slot, idx) => (
                    <div
                      key={`${slot.tierId}-${slot.slotIndex}`}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="text-graphite-300">
                        Dependente {idx + 1} · {slot.tierLabel}
                      </span>
                      <span className="font-semibold text-white tabular-nums whitespace-nowrap">
                        R$ {formatBRL(slot.monthlyPrice)}
                      </span>
                    </div>
                  ))}

                  {composition.selectedServices.map((svc) => (
                    <div
                      key={svc.id}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="text-champagne-200">{svc.label}</span>
                      <span className="font-semibold text-white tabular-nums whitespace-nowrap">
                        R$ {formatBRL(svc.monthlyPrice)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-5 border-t border-graphite-800 flex items-baseline justify-between gap-4">
                  <span className="text-sm text-graphite-300">
                    Total mensal estimado
                  </span>
                  <div className="text-right">
                    <span className="font-display font-bold text-3xl tracking-tight text-white tabular-nums">
                      R$ {formatBRL(composition.grandTotal)}
                    </span>
                    <span className="text-xs text-graphite-400 block mt-0.5">
                      /mês · {1 + composition.memberSlots.length}{' '}
                      {composition.memberSlots.length === 0
                        ? 'pessoa'
                        : 'pessoas'}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-graphite-800 space-y-2 text-xs text-graphite-400 leading-relaxed">
                  <p>
                    Seus dados não são armazenados publicamente — eles servem
                    apenas para montar a mensagem enviada ao atendimento oficial
                    do {data.brand.name} no WhatsApp.
                  </p>
                  <p>Pagamento via Pix, Cartão de Crédito ou Boleto Bancário.</p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ContractCheckoutPage;
