export type PlanCategory = 'saude' | 'protecao';
export type PlanFilter = 'todos' | PlanCategory;

export type BenefitIconKey =
  | 'telemedicina'
  | 'especialidades'
  | 'vantagens'
  | 'funeraria'
  | 'telepet'
  | 'entretenimento';

export interface BenefitItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: BenefitIconKey;
  targetCategory?: PlanCategory;
  note?: string;
}

export type OptionalShowcaseCtaAction =
  | 'planos_saude'
  | 'planos_protecao'
  | 'simulador'
  | 'whatsapp';

export interface OptionalShowcaseItem {
  id: string;
  tabLabel: string;
  icon: BenefitIconKey;
  eyebrow: string;
  title: string;
  summary: string;
  priceValue: string;
  priceDetail: string;
  examples: string[];
  specialties?: string[];
  ctaLabel: string;
  ctaAction: OptionalShowcaseCtaAction;
  whatsappMessage?: string;
  imageUrl: string;
}


export interface PlanItem {
  id: string;
  category: PlanCategory;
  name: string;
  shortName: string;
  tagline: string;
  monthlyPrice: number | null;
  priceLabel: string;
  priceSublabel: string;
  includesFuneral: boolean;
  funeralHighlight?: string;
  features: string[];
  recommended?: boolean;
  ctaLabel: string;
  whatsappContext: string;
  contractUrl?: string;
}

export interface AdditionalMemberTier {
  id: string;
  label: string;
  description: string;
  monthlyPrice: number;
  kind?: 'membro' | 'servico';
}

export interface ComparisonRow {
  feature: string;
  cuidadoEssencial: string;
  cuidadoPlus: string;
  protecaoEssencial: string;
  protecaoPlus: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface SimulatedMemberSlot {
  slotIndex: number;
  tierId: string;
  tierLabel: string;
  monthlyPrice: number;
}

export interface SimulatedComposition {
  planId: string;
  planName: string;
  planShortName: string;
  titularPrice: number;
  memberSlots: SimulatedMemberSlot[];
  selectedServices: {
    id: string;
    label: string;
    monthlyPrice: number;
  }[];
  grandTotal: number;
}
