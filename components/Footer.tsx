import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  Download,
  Check,
  CreditCard,
  Users,
  Image as ImageIcon,
  LayoutGrid,
  Building2,
  HelpCircle,
  FileCode2,
} from 'lucide-react';
import {
  EditableSiteData,
  useSiteData,
} from '../context/SiteDataContext';
import {
  BenefitIconKey,
  OptionalShowcaseCtaAction,
} from '../types';

type AdminTab =
  | 'planos'
  | 'simulador'
  | 'midia'
  | 'beneficios'
  | 'parceiros'
  | 'contato_faq'
  | 'exportar';

const formatPriceBR = (val: number): string =>
  val.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const compressImageFile = (
  file: File,
  maxWidth: number,
  quality = 0.82
): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler o arquivo.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Formato de imagem inválido.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Não foi possível processar a imagem.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        resolve(canvas.toDataURL(mime, quality));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });

const generateSiteConfigFile = (draft: EditableSiteData): string => {
  return `import {
  AdditionalMemberTier,
  BenefitItem,
  ComparisonRow,
  FaqItem,
  OptionalShowcaseItem,
  PlanItem,
} from './types';

const WHATSAPP_NUMBER = ${JSON.stringify(draft.contact.whatsapp)};

export const buildWhatsAppUrl = (message?: string): string => {
  const base = \`https://wa.me/\${WHATSAPP_NUMBER}\`;
  if (!message) return base;
  return \`\${base}?text=\${encodeURIComponent(message)}\`;
};

export const siteConfig = {
  brand: ${JSON.stringify(draft.brand, null, 4)},
  contact: ${JSON.stringify(draft.contact, null, 4)},
  links: ${JSON.stringify(draft.links, null, 4)},
  paymentMethods: ['Pix', 'Cartão de Crédito', 'Boleto Bancário'],
  maxAdditionalMembers: ${draft.maxAdditionalMembers},
  additionalMemberTiers: ${JSON.stringify(draft.additionalMemberTiers, null, 4)} as AdditionalMemberTier[],
  plans: ${JSON.stringify(draft.plans, null, 4)} as PlanItem[],
  comparisonRows: ${JSON.stringify(draft.comparisonRows, null, 4)} as ComparisonRow[],
  benefits: ${JSON.stringify(draft.benefits, null, 4)} as BenefitItem[],
  optionalsShowcase: ${JSON.stringify(draft.optionalsShowcase, null, 4)} as OptionalShowcaseItem[],
  partnerLogos: ${JSON.stringify(draft.partnerLogos, null, 4)},
  faq: ${JSON.stringify(draft.faq, null, 4)} as FaqItem[],
};
`;
};

const AdminPanel: React.FC = () => {
  const { data, saveData, resetData, isAdminOpen, closeAdmin } = useSiteData();
  const [activeTab, setActiveTab] = useState<AdminTab>('planos');
  const [draft, setDraft] = useState<EditableSiteData>(data);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [newPartnerUrl, setNewPartnerUrl] = useState('');
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isAdminOpen) {
      setDraft(data);
      setStatusMessage(null);
      setErrorMessage(null);
      setConfirmReset(false);
    }
  }, [isAdminOpen, data]);

  useEffect(() => {
    if (!isAdminOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAdmin();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminOpen, closeAdmin]);

  if (!isAdminOpen) return null;

  const showSuccess = (msg: string) => {
    setErrorMessage(null);
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3500);
  };

  const handleSave = () => {
    const result = saveData(draft);
    if (result.ok) {
      showSuccess('Alterações salvas e aplicadas no site.');
    } else {
      setErrorMessage(result.error || 'Erro ao salvar alterações.');
    }
  };

  const handleResetConfirm = () => {
    resetData();
    setConfirmReset(false);
    showSuccess('Configurações restauradas para o padrão original.');
  };

  const handleDownloadTs = () => {
    const content = generateSiteConfigFile(draft);
    const blob = new Blob([content], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'siteConfig.ts';
    link.click();
    URL.revokeObjectURL(url);
    showSuccess('Arquivo siteConfig.ts baixado.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'clube-vivere-backup.json';
    link.click();
    URL.revokeObjectURL(url);
    showSuccess('Backup JSON exportado.');
  };

  const handleImportJson = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const res = saveData(parsed);
        if (res.ok) {
          showSuccess('Backup importado e aplicado com sucesso.');
        } else {
          setErrorMessage(res.error || 'Não foi possível importar o arquivo.');
        }
      } catch {
        setErrorMessage('Arquivo JSON inválido.');
      }
    };
    reader.readAsText(file);
    event.target.value = '';
  };

  const handleUploadMedia = async (
    field: 'heroImageUrl' | 'trustImageUrl' | 'logoUrl',
    file?: File
  ) => {
    if (!file) return;
    try {
      const maxWidth = field === 'logoUrl' ? 600 : 1600;
      const dataUrl = await compressImageFile(file, maxWidth, 0.82);
      if (field === 'logoUrl') {
        setDraft((prev) => ({
          ...prev,
          brand: { ...prev.brand, logoUrl: dataUrl },
        }));
      } else {
        setDraft((prev) => ({
          ...prev,
          media: { ...prev.media, [field]: dataUrl },
        }));
      }
      showSuccess('Imagem carregada. Clique em Salvar alterações para aplicar.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Erro ao processar imagem.'
      );
    }
  };

  const handleUploadPartnerLogo = async (file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 420, 0.85);
      setDraft((prev) => ({
        ...prev,
        partnerLogos: [dataUrl, ...prev.partnerLogos],
      }));
      showSuccess('Logo de parceiro adicionada. Clique em Salvar.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Erro ao carregar logo.'
      );
    }
  };

  const handleUploadOptionalPhoto = async (index: number, file?: File) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1280, 0.82);
      setDraft((prev) => ({
        ...prev,
        optionalsShowcase: prev.optionalsShowcase.map((item, idx) =>
          idx === index ? { ...item, imageUrl: dataUrl } : item
        ),
      }));
      showSuccess('Foto da aba carregada. Clique em Salvar alterações para aplicar.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Erro ao processar foto.'
      );
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'planos', label: 'Planos e Preços', icon: CreditCard },
    { id: 'simulador', label: 'Simulador', icon: Users },
    { id: 'beneficios', label: 'Abas de Opcionais', icon: LayoutGrid },
    { id: 'midia', label: 'Fotos e Textos', icon: ImageIcon },
    { id: 'parceiros', label: 'Parceiros', icon: Building2 },
    { id: 'contato_faq', label: 'Contatos e FAQ', icon: HelpCircle },
    { id: 'exportar', label: 'Publicar / Backup', icon: FileCode2 },
  ];

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg border border-canvas-border bg-canvas-pure text-sm text-graphite-900 focus:outline-none focus:ring-2 focus:ring-marsala-600 focus:border-transparent';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-panel-title"
      className="fixed inset-0 z-[80] bg-graphite-950/75 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 md:p-6"
    >
      <div className="w-full h-full sm:h-[92vh] max-w-6xl bg-canvas sm:rounded-2xl border border-canvas-border shadow-2xl flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="px-5 sm:px-7 py-4 bg-graphite-950 text-white border-b border-graphite-800 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-medium text-champagne-300">
              Clube Vivere · Painel Administrativo
            </p>
            <h2
              id="admin-panel-title"
              className="font-display font-bold text-lg sm:text-xl tracking-tight"
            >
              Editor de planos, preços e conteúdo
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-marsala-600 hover:bg-marsala-500 text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Salvar alterações</span>
            </button>
            <button
              type="button"
              onClick={closeAdmin}
              aria-label="Fechar painel administrativo"
              className="w-10 h-10 rounded-lg border border-graphite-700 hover:bg-graphite-800 flex items-center justify-center text-graphite-200 transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Feedback Banner */}
        {(statusMessage || errorMessage) && (
          <div
            className={`px-6 py-3 text-sm font-medium flex items-center gap-2 border-b shrink-0 ${
              errorMessage
                ? 'bg-marsala-50 text-marsala-800 border-marsala-200'
                : 'bg-champagne-50 text-graphite-900 border-champagne-200'
            }`}
          >
            {!errorMessage && (
              <Check className="w-4 h-4 text-marsala-600 shrink-0" aria-hidden="true" />
            )}
            <span>{errorMessage || statusMessage}</span>
          </div>
        )}

        {/* Main Workspace */}
        <div className="flex-1 flex flex-col lg:flex-row min-h-0">
          {/* Navigation Sidebar / Mobile Horizontal Tabs */}
          <nav
            aria-label="Seções do painel administrativo"
            className="lg:w-60 bg-canvas-pure border-b lg:border-b-0 lg:border-r border-canvas-border p-3 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto shrink-0 no-scrollbar"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[42px] px-3.5 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2.5 whitespace-nowrap transition-colors text-left ${
                    isActive
                      ? 'bg-graphite-900 text-white'
                      : 'text-graphite-600 hover:bg-canvas-subtle hover:text-graphite-950'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-champagne-300' : 'text-graphite-400'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
            {/* TAB 1: PLANOS E PREÇOS */}
            {activeTab === 'planos' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-graphite-950">
                    Planos e Preços
                  </h3>
                  <p className="text-sm text-graphite-600 mt-1">
                    Edite valores mensais, descrições, itens inclusos e links de
                    contratação das 4 modalidades.
                  </p>
                </div>

                <div className="space-y-5">
                  {draft.plans.map((plan, planIdx) => {
                    const updatePlan = (patch: Partial<typeof plan>) => {
                      setDraft((prev) => ({
                        ...prev,
                        plans: prev.plans.map((p, idx) =>
                          idx === planIdx ? { ...p, ...patch } : p
                        ),
                      }));
                    };

                    const hasNumericPrice = plan.monthlyPrice !== null;

                    return (
                      <div
                        key={plan.id}
                        className="rounded-xl border border-canvas-border bg-canvas-pure p-5 sm:p-6 space-y-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-canvas-border">
                          <div>
                            <span className="text-xs font-semibold text-marsala-600">
                              {plan.category === 'saude'
                                ? 'Cuidado e Saúde'
                                : 'Proteção Funerária'}
                            </span>
                            <h4 className="font-display font-bold text-lg text-graphite-950">
                              {plan.name}
                            </h4>
                          </div>

                          <label className="inline-flex items-center gap-2 text-xs font-semibold text-graphite-700 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={Boolean(plan.recommended)}
                              onChange={(e) =>
                                updatePlan({ recommended: e.target.checked })
                              }
                              className="w-4 h-4 accent-marsala-600 rounded"
                            />
                            Destacar como "Mais completo"
                          </label>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Nome do plano
                            </label>
                            <input
                              type="text"
                              value={plan.name}
                              onChange={(e) =>
                                updatePlan({ name: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Tipo de exibição do preço
                            </label>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updatePlan({
                                    monthlyPrice: plan.monthlyPrice ?? 39.9,
                                    priceLabel: formatPriceBR(
                                      plan.monthlyPrice ?? 39.9
                                    ),
                                    priceSublabel: '/mês para o titular',
                                  })
                                }
                                className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                                  hasNumericPrice
                                    ? 'bg-graphite-900 text-white border-graphite-900'
                                    : 'bg-canvas text-graphite-700 border-canvas-border'
                                }`}
                              >
                                Valor fixo (R$)
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updatePlan({
                                    monthlyPrice: null,
                                    priceLabel: 'Sob consulta',
                                    priceSublabel:
                                      'Valores e condições no atendimento oficial',
                                  })
                                }
                                className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                                  !hasNumericPrice
                                    ? 'bg-graphite-900 text-white border-graphite-900'
                                    : 'bg-canvas text-graphite-700 border-canvas-border'
                                }`}
                              >
                                Sob consulta
                              </button>
                            </div>
                          </div>

                          {hasNumericPrice ? (
                            <div className="space-y-1.5">
                              <label className="text-xs font-semibold text-graphite-600 block">
                                Valor mensal (R$)
                              </label>
                              <input
                                type="number"
                                step="0.10"
                                min="0"
                                value={plan.monthlyPrice ?? 0}
                                onChange={(e) => {
                                  const num = parseFloat(e.target.value);
                                  const safe = Number.isFinite(num) ? num : 0;
                                  updatePlan({
                                    monthlyPrice: safe,
                                    priceLabel: formatPriceBR(safe),
                                  });
                                }}
                                className={`${inputClass} tabular-nums`}
                              />
                            </div>
                          ) : (
                            <div className="space-y-1.5">
                              <label className="text-xs font-semibold text-graphite-600 block">
                                Texto do valor
                              </label>
                              <input
                                type="text"
                                value={plan.priceLabel}
                                onChange={(e) =>
                                  updatePlan({ priceLabel: e.target.value })
                                }
                                className={inputClass}
                              />
                            </div>
                          )}

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Legenda abaixo do valor
                            </label>
                            <input
                              type="text"
                              value={plan.priceSublabel}
                              onChange={(e) =>
                                updatePlan({ priceSublabel: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-graphite-600 block">
                            Descrição curta
                          </label>
                          <input
                            type="text"
                            value={plan.tagline}
                            onChange={(e) =>
                              updatePlan({ tagline: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Link direto de contratação (opcional — vazio usa WhatsApp)
                            </label>
                            <input
                              type="url"
                              placeholder="https://..."
                              value={plan.contractUrl || ''}
                              onChange={(e) =>
                                updatePlan({ contractUrl: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Mensagem enviada ao WhatsApp
                            </label>
                            <input
                              type="text"
                              value={plan.whatsappContext}
                              onChange={(e) =>
                                updatePlan({ whatsappContext: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>

                        {/* Feature list editor */}
                        <div className="space-y-2.5 pt-2">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-semibold text-graphite-600">
                              Benefícios listados no cartão
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                updatePlan({
                                  features: [...plan.features, 'Novo item incluso'],
                                })
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-marsala-600 hover:text-marsala-700"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              Adicionar item
                            </button>
                          </div>

                          <div className="space-y-2">
                            {plan.features.map((feat, fIdx) => (
                              <div key={fIdx} className="flex gap-2">
                                <input
                                  type="text"
                                  value={feat}
                                  onChange={(e) => {
                                    const nextFeatures = [...plan.features];
                                    nextFeatures[fIdx] = e.target.value;
                                    updatePlan({ features: nextFeatures });
                                  }}
                                  className={inputClass}
                                />
                                <button
                                  type="button"
                                  aria-label="Remover item"
                                  onClick={() => {
                                    updatePlan({
                                      features: plan.features.filter(
                                        (_, i) => i !== fIdx
                                      ),
                                    });
                                  }}
                                  className="px-3 rounded-lg border border-canvas-border text-graphite-500 hover:text-marsala-600 hover:border-marsala-200 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: SIMULADOR */}
            {activeTab === 'simulador' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-xl text-graphite-950">
                      Itens do Simulador
                    </h3>
                    <p className="text-sm text-graphite-600 mt-1">
                      Adicione, edite, reordene ou remova membros adicionais e
                      serviços opcionais (como Telepet ou CHTV) no simulador.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          additionalMemberTiers: [
                            ...prev.additionalMemberTiers,
                            {
                              id: `membro-${Date.now()}`,
                              label: 'Nova opção de membro',
                              description: 'Descrição do benefício incluído',
                              monthlyPrice: 12.9,
                              kind: 'membro',
                            },
                          ],
                        }))
                      }
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-graphite-900 hover:bg-graphite-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Adicionar membro</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          additionalMemberTiers: [
                            ...prev.additionalMemberTiers,
                            {
                              id: `servico-${Date.now()}`,
                              label: 'Novo serviço adicional',
                              description: 'Ex.: Telepet, CHTV ou serviço extra',
                              monthlyPrice: 9.9,
                              kind: 'servico',
                            },
                          ],
                        }))
                      }
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-marsala-600 hover:bg-marsala-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Adicionar serviço</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 sm:p-6 space-y-5">
                  <div className="max-w-xs space-y-1.5">
                    <label className="text-xs font-semibold text-graphite-600 block">
                      Máximo de membros adicionais por assinatura
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={draft.maxAdditionalMembers}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          maxAdditionalMembers: Math.max(
                            1,
                            Math.min(10, parseInt(e.target.value, 10) || 4)
                          ),
                        }))
                      }
                      className={`${inputClass} tabular-nums`}
                    />
                  </div>

                  <div className="space-y-4 pt-3 border-t border-canvas-border">
                    {draft.additionalMemberTiers.map((tier, idx) => {
                      const moveTier = (dir: -1 | 1) => {
                        const target = idx + dir;
                        if (
                          target < 0 ||
                          target >= draft.additionalMemberTiers.length
                        ) {
                          return;
                        }
                        const next = [...draft.additionalMemberTiers];
                        [next[idx], next[target]] = [next[target], next[idx]];
                        setDraft((prev) => ({
                          ...prev,
                          additionalMemberTiers: next,
                        }));
                      };

                      const itemKind = tier.kind === 'servico' ? 'servico' : 'membro';

                      return (
                        <div
                          key={tier.id}
                          className="rounded-xl border border-canvas-border bg-canvas p-4 space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-marsala-600">
                              {itemKind === 'servico'
                                ? 'Serviço adicional (independente do limite de membros)'
                                : 'Membro adicional (conta no limite da assinatura)'}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveTier(-1)}
                                aria-label="Mover item para cima"
                                className="w-8 h-8 rounded-lg border border-canvas-border bg-canvas-pure flex items-center justify-center text-graphite-600 hover:bg-canvas-subtle disabled:opacity-35"
                              >
                                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                disabled={
                                  idx === draft.additionalMemberTiers.length - 1
                                }
                                onClick={() => moveTier(1)}
                                aria-label="Mover item para baixo"
                                className="w-8 h-8 rounded-lg border border-canvas-border bg-canvas-pure flex items-center justify-center text-graphite-600 hover:bg-canvas-subtle disabled:opacity-35"
                              >
                                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDraft((prev) => ({
                                    ...prev,
                                    additionalMemberTiers:
                                      prev.additionalMemberTiers.filter(
                                        (_, i) => i !== idx
                                      ),
                                  }))
                                }
                                aria-label={`Remover ${tier.label}`}
                                className="w-8 h-8 rounded-lg border border-canvas-border bg-canvas-pure flex items-center justify-center text-graphite-500 hover:text-marsala-600 hover:border-marsala-200"
                              >
                                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                            <div className="md:col-span-3 space-y-1.5">
                              <label className="text-xs font-semibold text-graphite-600 block">
                                Tipo de item
                              </label>
                              <select
                                value={itemKind}
                                onChange={(e) => {
                                  const next = [...draft.additionalMemberTiers];
                                  next[idx] = {
                                    ...tier,
                                    kind: e.target.value as 'membro' | 'servico',
                                  };
                                  setDraft((prev) => ({
                                    ...prev,
                                    additionalMemberTiers: next,
                                  }));
                                }}
                                className={inputClass}
                              >
                                <option value="membro">Membro adicional</option>
                                <option value="servico">Serviço adicional</option>
                              </select>
                            </div>

                            <div className="md:col-span-3 space-y-1.5">
                              <label className="text-xs font-semibold text-graphite-600 block">
                                Nome do item
                              </label>
                              <input
                                type="text"
                                value={tier.label}
                                onChange={(e) => {
                                  const next = [...draft.additionalMemberTiers];
                                  next[idx] = { ...tier, label: e.target.value };
                                  setDraft((prev) => ({
                                    ...prev,
                                    additionalMemberTiers: next,
                                  }));
                                }}
                                className={inputClass}
                              />
                            </div>

                            <div className="md:col-span-4 space-y-1.5">
                              <label className="text-xs font-semibold text-graphite-600 block">
                                Descrição
                              </label>
                              <input
                                type="text"
                                value={tier.description}
                                onChange={(e) => {
                                  const next = [...draft.additionalMemberTiers];
                                  next[idx] = {
                                    ...tier,
                                    description: e.target.value,
                                  };
                                  setDraft((prev) => ({
                                    ...prev,
                                    additionalMemberTiers: next,
                                  }));
                                }}
                                className={inputClass}
                              />
                            </div>

                            <div className="md:col-span-2 space-y-1.5">
                              <label className="text-xs font-semibold text-graphite-600 block">
                                Valor (R$)
                              </label>
                              <input
                                type="number"
                                step="0.10"
                                min="0"
                                value={tier.monthlyPrice}
                                onChange={(e) => {
                                  const num = parseFloat(e.target.value);
                                  const next = [...draft.additionalMemberTiers];
                                  next[idx] = {
                                    ...tier,
                                    monthlyPrice: Number.isFinite(num) ? num : 0,
                                  };
                                  setDraft((prev) => ({
                                    ...prev,
                                    additionalMemberTiers: next,
                                  }));
                                }}
                                className={`${inputClass} tabular-nums`}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: FOTOS E TEXTOS */}
            {activeTab === 'midia' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-graphite-950">
                    Fotos Principais e Textos
                  </h3>
                  <p className="text-sm text-graphite-600 mt-1">
                    Envie novas fotos do seu dispositivo ou cole links diretos de
                    imagens, e personalize os títulos principais do site.
                  </p>
                </div>

                {/* Photos */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 space-y-4">
                    <div>
                      <h4 className="font-display font-bold text-base text-graphite-950">
                        Foto de Abertura (Tela Cheia)
                      </h4>
                      <p className="text-xs text-graphite-500 mt-0.5">
                        Recomendado formato horizontal (16:9).
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        URL da imagem (deixe vazio para usar a foto padrão)
                      </label>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={draft.media.heroImageUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            media: { ...prev.media, heroImageUrl: e.target.value },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <label className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-graphite-900 hover:bg-graphite-800 text-white text-xs font-semibold cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enviar foto do dispositivo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleUploadMedia('heroImageUrl', e.target.files?.[0])
                          }
                        />
                      </label>
                      {draft.media.heroImageUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              media: { ...prev.media, heroImageUrl: '' },
                            }))
                          }
                          className="min-h-[40px] px-3.5 py-2 rounded-lg border border-canvas-border text-xs font-semibold text-graphite-600 hover:text-graphite-950"
                        >
                          Usar foto padrão
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 space-y-4">
                    <div>
                      <h4 className="font-display font-bold text-base text-graphite-950">
                        Foto da Seção Institucional
                      </h4>
                      <p className="text-xs text-graphite-500 mt-0.5">
                        Exibida em "Cuidar de você é o que nos move."
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        URL da imagem (deixe vazio para usar a foto padrão)
                      </label>
                      <input
                        type="text"
                        placeholder="https://..."
                        value={draft.media.trustImageUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            media: {
                              ...prev.media,
                              trustImageUrl: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <label className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-graphite-900 hover:bg-graphite-800 text-white text-xs font-semibold cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enviar foto do dispositivo</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleUploadMedia(
                              'trustImageUrl',
                              e.target.files?.[0]
                            )
                          }
                        />
                      </label>
                      {draft.media.trustImageUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              media: { ...prev.media, trustImageUrl: '' },
                            }))
                          }
                          className="min-h-[40px] px-3.5 py-2 rounded-lg border border-canvas-border text-xs font-semibold text-graphite-600 hover:text-graphite-950"
                        >
                          Usar foto padrão
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Brand & Headlines */}
                <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 sm:p-6 space-y-4">
                  <h4 className="font-display font-bold text-base text-graphite-950">
                    Logomarca e Títulos Principais
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        URL da logomarca
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={draft.brand.logoUrl}
                          onChange={(e) =>
                            setDraft((prev) => ({
                              ...prev,
                              brand: { ...prev.brand, logoUrl: e.target.value },
                            }))
                          }
                          className={inputClass}
                        />
                        <label className="px-3.5 rounded-lg border border-canvas-border bg-canvas hover:bg-canvas-subtle flex items-center cursor-pointer text-graphite-700 shrink-0">
                          <Upload className="w-4 h-4" aria-hidden="true" />
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleUploadMedia('logoUrl', e.target.files?.[0])
                            }
                          />
                        </label>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Conceito da marca
                      </label>
                      <input
                        type="text"
                        value={draft.brand.concept}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            brand: { ...prev.brand, concept: e.target.value },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-graphite-600 block">
                      Frase principal da abertura (Hero)
                    </label>
                    <input
                      type="text"
                      value={draft.copy.heroTitle}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          copy: { ...prev.copy, heroTitle: e.target.value },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-graphite-600 block">
                      Subtítulo da abertura (Hero)
                    </label>
                    <textarea
                      rows={2}
                      value={draft.copy.heroSubtitle}
                      onChange={(e) =>
                        setDraft((prev) => ({
                          ...prev,
                          copy: { ...prev.copy, heroSubtitle: e.target.value },
                        }))
                      }
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Título da seção de benefícios
                      </label>
                      <input
                        type="text"
                        value={draft.copy.benefitsTitle}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            copy: {
                              ...prev.copy,
                              benefitsTitle: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Título da seção de planos
                      </label>
                      <input
                        type="text"
                        value={draft.copy.plansTitle}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            copy: { ...prev.copy, plansTitle: e.target.value },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: ABAS DE OPCIONAIS */}
            {activeTab === 'beneficios' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-xl text-graphite-950">
                      Abas de Serviços e Opcionais
                    </h3>
                    <p className="text-sm text-graphite-600 mt-1">
                      Personalize cada aba exibida logo após a abertura: foto,
                      valor, texto explicativo, exemplos do que está disponível e
                      ordem de exibição.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        optionalsShowcase: [
                          ...prev.optionalsShowcase,
                          {
                            id: `opcional-${Date.now()}`,
                            tabLabel: 'Novo Opcional',
                            icon: 'vantagens',
                            eyebrow: 'Serviço adicional',
                            title: 'Novo Serviço Clube Vivere',
                            summary:
                              'Apresente aqui como funciona este opcional e de que forma ele beneficia o associado e sua família.',
                            priceValue: 'Sob consulta',
                            priceDetail:
                              'Consulte valores e condições pelo atendimento oficial',
                            examples: [
                              'Exemplo 1 do que está disponível neste opcional',
                              'Exemplo 2 de facilidade ou vantagem incluída',
                            ],
                            ctaLabel: 'Consultar no WhatsApp',
                            ctaAction: 'whatsapp',
                            whatsappMessage:
                              'Olá! Gostaria de saber mais detalhes sobre este serviço opcional do Clube Vivere.',
                            imageUrl: '',
                          },
                        ],
                      }))
                    }
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-marsala-600 hover:bg-marsala-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Nova aba de opcional</span>
                  </button>
                </div>

                <div className="space-y-5">
                  {draft.optionalsShowcase.map((item, idx) => {
                    const updateItem = (patch: Partial<typeof item>) => {
                      setDraft((prev) => ({
                        ...prev,
                        optionalsShowcase: prev.optionalsShowcase.map((o, i) =>
                          i === idx ? { ...o, ...patch } : o
                        ),
                      }));
                    };

                    const moveItem = (dir: -1 | 1) => {
                      const target = idx + dir;
                      if (
                        target < 0 ||
                        target >= draft.optionalsShowcase.length
                      ) {
                        return;
                      }
                      const next = [...draft.optionalsShowcase];
                      [next[idx], next[target]] = [next[target], next[idx]];
                      setDraft((prev) => ({
                        ...prev,
                        optionalsShowcase: next,
                      }));
                    };

                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-canvas-border bg-canvas-pure p-5 sm:p-6 space-y-5"
                      >
                        {/* Header row */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-canvas-border">
                          <div>
                            <span className="text-xs font-semibold text-marsala-600">
                              Aba {idx + 1} · {item.eyebrow}
                            </span>
                            <h4 className="font-display font-bold text-base text-graphite-950">
                              {item.tabLabel}
                            </h4>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveItem(-1)}
                              aria-label="Mover aba para cima"
                              className="w-8 h-8 rounded-lg border border-canvas-border flex items-center justify-center text-graphite-600 hover:bg-canvas-subtle disabled:opacity-35"
                            >
                              <ArrowUp className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              disabled={
                                idx === draft.optionalsShowcase.length - 1
                              }
                              onClick={() => moveItem(1)}
                              aria-label="Mover aba para baixo"
                              className="w-8 h-8 rounded-lg border border-canvas-border flex items-center justify-center text-graphite-600 hover:bg-canvas-subtle disabled:opacity-35"
                            >
                              <ArrowDown className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              disabled={draft.optionalsShowcase.length <= 1}
                              onClick={() =>
                                setDraft((prev) => ({
                                  ...prev,
                                  optionalsShowcase:
                                    prev.optionalsShowcase.filter(
                                      (_, i) => i !== idx
                                    ),
                                }))
                              }
                              aria-label={`Remover aba ${item.tabLabel}`}
                              className="w-8 h-8 rounded-lg border border-canvas-border flex items-center justify-center text-graphite-500 hover:text-marsala-600 hover:border-marsala-200 disabled:opacity-35"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        {/* Basic metadata */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Nome da aba (botão)
                            </label>
                            <input
                              type="text"
                              value={item.tabLabel}
                              onChange={(e) =>
                                updateItem({ tabLabel: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Categoria / Etiqueta
                            </label>
                            <input
                              type="text"
                              value={item.eyebrow}
                              onChange={(e) =>
                                updateItem({ eyebrow: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Ícone
                            </label>
                            <select
                              value={item.icon}
                              onChange={(e) =>
                                updateItem({
                                  icon: e.target.value as BenefitIconKey,
                                })
                              }
                              className={inputClass}
                            >
                              <option value="telemedicina">Telemedicina</option>
                              <option value="especialidades">
                                Especialidades
                              </option>
                              <option value="vantagens">
                                Clube de Vantagens
                              </option>
                              <option value="entretenimento">
                                Entretenimento / CHTV
                              </option>
                              <option value="telepet">Telepet</option>
                              <option value="funeraria">
                                Assistência Funerária
                              </option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-graphite-600 block">
                            Título em destaque da aba
                          </label>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) =>
                              updateItem({ title: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>

                        {/* Pricing fields */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Valor / Condição principal
                            </label>
                            <input
                              type="text"
                              placeholder="Ex.: A partir de R$ 19,90/mês ou Sob consulta"
                              value={item.priceValue}
                              onChange={(e) =>
                                updateItem({ priceValue: e.target.value })
                              }
                              className={`${inputClass} tabular-nums`}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Detalhe do valor
                            </label>
                            <input
                              type="text"
                              value={item.priceDetail}
                              onChange={(e) =>
                                updateItem({ priceDetail: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>

                        {/* Summary */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-graphite-600 block">
                            Texto explicativo
                          </label>
                          <textarea
                            rows={2}
                            value={item.summary}
                            onChange={(e) =>
                              updateItem({ summary: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>

                        {/* Photo */}
                        <div className="rounded-lg border border-canvas-border bg-canvas p-4 space-y-3">
                          <label className="text-xs font-semibold text-graphite-600 block">
                            Foto da aba (URL ou envio do dispositivo — vazio usa a
                            foto editorial padrão)
                          </label>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              placeholder="https://... (deixe vazio para foto padrão)"
                              value={item.imageUrl}
                              onChange={(e) =>
                                updateItem({ imageUrl: e.target.value })
                              }
                              className={inputClass}
                            />
                            <label className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-graphite-900 hover:bg-graphite-800 text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0">
                              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Enviar foto</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleUploadOptionalPhoto(
                                    idx,
                                    e.target.files?.[0]
                                  )
                                }
                              />
                            </label>
                            {item.imageUrl && (
                              <button
                                type="button"
                                onClick={() => updateItem({ imageUrl: '' })}
                                className="min-h-[42px] px-3 py-2 rounded-lg border border-canvas-border bg-canvas-pure text-xs font-semibold text-graphite-600 hover:text-graphite-950 whitespace-nowrap shrink-0"
                              >
                                Foto padrão
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Examples list */}
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-semibold text-graphite-600">
                              Exemplos do que está disponível
                            </label>
                            <button
                              type="button"
                              onClick={() =>
                                updateItem({
                                  examples: [
                                    ...item.examples,
                                    'Novo exemplo disponível',
                                  ],
                                })
                              }
                              className="inline-flex items-center gap-1 text-xs font-semibold text-marsala-600 hover:text-marsala-700"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              Adicionar exemplo
                            </button>
                          </div>

                          <div className="space-y-2">
                            {item.examples.map((ex, exIdx) => (
                              <div key={exIdx} className="flex gap-2">
                                <input
                                  type="text"
                                  value={ex}
                                  onChange={(e) => {
                                    const nextExamples = [...item.examples];
                                    nextExamples[exIdx] = e.target.value;
                                    updateItem({ examples: nextExamples });
                                  }}
                                  className={inputClass}
                                />
                                <button
                                  type="button"
                                  aria-label="Remover exemplo"
                                  onClick={() =>
                                    updateItem({
                                      examples: item.examples.filter(
                                        (_, i) => i !== exIdx
                                      ),
                                    })
                                  }
                                  className="px-3 rounded-lg border border-canvas-border text-graphite-500 hover:text-marsala-600 hover:border-marsala-200 transition-colors"
                                >
                                  <Trash2
                                    className="w-4 h-4"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Optional Specialties List */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-graphite-600 block">
                            Lista de especialidades / itens em grade (opcional —
                            separe por vírgula)
                          </label>
                          <textarea
                            rows={2}
                            placeholder="Ex.: Cardiologia, Geriatria, Pediatria..."
                            value={(item.specialties ?? []).join(', ')}
                            onChange={(e) => {
                              const parsed = e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean);
                              updateItem({
                                specialties:
                                  parsed.length > 0 ? parsed : undefined,
                              });
                            }}
                            className={inputClass}
                          />
                        </div>

                        {/* CTA action */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-canvas-border">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Texto do botão principal
                            </label>
                            <input
                              type="text"
                              value={item.ctaLabel}
                              onChange={(e) =>
                                updateItem({ ctaLabel: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-graphite-600 block">
                              Destino do botão
                            </label>
                            <select
                              value={item.ctaAction}
                              onChange={(e) =>
                                updateItem({
                                  ctaAction: e.target
                                    .value as OptionalShowcaseCtaAction,
                                })
                              }
                              className={inputClass}
                            >
                              <option value="planos_saude">
                                Ir para planos Cuidado e Saúde
                              </option>
                              <option value="planos_protecao">
                                Ir para planos Proteção Funerária
                              </option>
                              <option value="simulador">
                                Ir para o Simulador de Assinatura
                              </option>
                              <option value="whatsapp">
                                Abrir atendimento no WhatsApp
                              </option>
                            </select>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 5: PARCEIROS */}
            {activeTab === 'parceiros' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-graphite-950">
                    Estabelecimentos Parceiros
                  </h3>
                  <p className="text-sm text-graphite-600 mt-1">
                    Adicione novas logomarcas por link ou arquivo, ou remova
                    parceiros da vitrine.
                  </p>
                </div>

                <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <input
                      type="url"
                      placeholder="Cole a URL da logo do parceiro (https://...)"
                      value={newPartnerUrl}
                      onChange={(e) => setNewPartnerUrl(e.target.value)}
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!newPartnerUrl.trim()) return;
                        setDraft((prev) => ({
                          ...prev,
                          partnerLogos: [
                            newPartnerUrl.trim(),
                            ...prev.partnerLogos,
                          ],
                        }));
                        setNewPartnerUrl('');
                      }}
                      className="min-h-[42px] px-4 py-2 rounded-lg bg-graphite-900 hover:bg-graphite-800 text-white text-xs font-semibold whitespace-nowrap"
                    >
                      Adicionar URL
                    </button>
                    <label className="min-h-[42px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-canvas-border bg-canvas hover:bg-canvas-subtle text-graphite-800 text-xs font-semibold cursor-pointer whitespace-nowrap">
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Enviar imagem</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleUploadPartnerLogo(e.target.files?.[0])
                        }
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3 pt-2">
                    {draft.partnerLogos.map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        className="relative group h-24 rounded-xl border border-canvas-border bg-canvas p-3 flex items-center justify-center"
                      >
                        <img
                          src={url}
                          alt={`Parceiro ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="max-h-14 max-w-full object-contain"
                        />
                        <button
                          type="button"
                          aria-label={`Remover parceiro ${idx + 1}`}
                          onClick={() =>
                            setDraft((prev) => ({
                              ...prev,
                              partnerLogos: prev.partnerLogos.filter(
                                (_, i) => i !== idx
                              ),
                            }))
                          }
                          className="absolute top-1.5 right-1.5 w-7 h-7 rounded-md bg-graphite-950/85 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: CONTATOS E FAQ */}
            {activeTab === 'contato_faq' && (
              <div className="space-y-6">
                <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 sm:p-6 space-y-4">
                  <h3 className="font-display font-bold text-lg text-graphite-950">
                    Canais Oficiais e Links
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        WhatsApp (somente números com DDI 55)
                      </label>
                      <input
                        type="text"
                        value={draft.contact.whatsapp}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              whatsapp: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Telefone exibido no rodapé
                      </label>
                      <input
                        type="text"
                        value={draft.contact.whatsappFormatted}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              whatsappFormatted: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        E-mail oficial
                      </label>
                      <input
                        type="email"
                        value={draft.contact.email}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: { ...prev.contact, email: e.target.value },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        CNPJ
                      </label>
                      <input
                        type="text"
                        value={draft.brand.cnpj}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            brand: { ...prev.brand, cnpj: e.target.value },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Link do Instagram
                      </label>
                      <input
                        type="url"
                        value={draft.contact.instagramUrl}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            contact: {
                              ...prev.contact,
                              instagramUrl: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Link da Área do Associado
                      </label>
                      <input
                        type="url"
                        value={draft.links.areaAssociado}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            links: {
                              ...prev.links,
                              areaAssociado: e.target.value,
                            },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Link App Store (iOS)
                      </label>
                      <input
                        type="url"
                        value={draft.links.appStore}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            links: { ...prev.links, appStore: e.target.value },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-graphite-600 block">
                        Link Google Play (Android)
                      </label>
                      <input
                        type="url"
                        value={draft.links.playStore}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            links: { ...prev.links, playStore: e.target.value },
                          }))
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* FAQ Editor */}
                <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display font-bold text-lg text-graphite-950">
                      Perguntas Frequentes
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          faq: [
                            ...prev.faq,
                            {
                              id: `faq-${Date.now()}`,
                              question: 'Nova pergunta',
                              answer: 'Digite a resposta aqui.',
                            },
                          ],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-graphite-900 text-white text-xs font-semibold"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      Nova pergunta
                    </button>
                  </div>

                  <div className="space-y-4">
                    {draft.faq.map((item, idx) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-canvas-border bg-canvas space-y-3"
                      >
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={item.question}
                            onChange={(e) => {
                              const next = [...draft.faq];
                              next[idx] = { ...item, question: e.target.value };
                              setDraft((prev) => ({ ...prev, faq: next }));
                            }}
                            className={inputClass}
                          />
                          <button
                            type="button"
                            aria-label="Remover pergunta"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                faq: prev.faq.filter((_, i) => i !== idx),
                              }))
                            }
                            className="px-3 rounded-lg border border-canvas-border bg-canvas-pure text-graphite-500 hover:text-marsala-600"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          value={item.answer}
                          onChange={(e) => {
                            const next = [...draft.faq];
                            next[idx] = { ...item, answer: e.target.value };
                            setDraft((prev) => ({ ...prev, faq: next }));
                          }}
                          className={inputClass}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 7: PUBLICAR / BACKUP */}
            {activeTab === 'exportar' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-xl text-graphite-950">
                    Publicar Alterações e Backup
                  </h3>
                  <p className="text-sm text-graphite-600 mt-1 leading-relaxed">
                    As alterações salvas aqui ficam ativas imediatamente neste
                    navegador para visualização e edição rápida. Para publicar
                    as mudanças permanentemente para todos os visitantes na
                    Vercel, baixe o arquivo <code className="font-mono text-xs bg-canvas-subtle px-1.5 py-0.5 rounded">siteConfig.ts</code> e substitua no seu projeto.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 space-y-3">
                    <h4 className="font-display font-bold text-base text-graphite-950">
                      Baixar siteConfig.ts pronto
                    </h4>
                    <p className="text-xs text-graphite-600 leading-relaxed">
                      Gera o arquivo atualizado com todos os planos, preços,
                      simulador, benefícios, parceiros, contatos e FAQ.
                    </p>
                    <button
                      type="button"
                      onClick={handleDownloadTs}
                      className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-marsala-600 hover:bg-marsala-700 text-white text-xs font-semibold transition-colors"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>Baixar siteConfig.ts</span>
                    </button>
                  </div>

                  <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 space-y-3">
                    <h4 className="font-display font-bold text-base text-graphite-950">
                      Backup completo (JSON)
                    </h4>
                    <p className="text-xs text-graphite-600 leading-relaxed">
                      Exporte ou importe todas as configurações (incluindo fotos
                      enviadas) para usar em outro computador ou celular.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={handleExportJson}
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-graphite-900 hover:bg-graphite-800 text-white text-xs font-semibold"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                        <span>Exportar JSON</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => importInputRef.current?.click()}
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-canvas-border bg-canvas hover:bg-canvas-subtle text-graphite-800 text-xs font-semibold"
                      >
                        <Upload className="w-4 h-4" aria-hidden="true" />
                        <span>Importar JSON</span>
                      </button>
                      <input
                        ref={importInputRef}
                        type="file"
                        accept="application/json"
                        className="hidden"
                        onChange={handleImportJson}
                      />
                    </div>
                  </div>
                </div>

                {/* Reset to default */}
                <div className="rounded-xl border border-canvas-border bg-canvas-pure p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-display font-bold text-sm text-graphite-950">
                      Restaurar configurações originais
                    </h4>
                    <p className="text-xs text-graphite-500 mt-0.5">
                      Descarta as edições salvas neste navegador e volta ao
                      padrão inicial do código.
                    </p>
                  </div>

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-canvas-border text-xs font-semibold text-graphite-700 hover:border-marsala-300 hover:text-marsala-600 transition-colors shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Restaurar padrão</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg border border-canvas-border text-xs font-semibold text-graphite-600"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={handleResetConfirm}
                        className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-marsala-600 text-white text-xs font-semibold"
                      >
                        Confirmar restauração
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
