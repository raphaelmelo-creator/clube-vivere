import React, { createContext, useContext, useEffect, useState } from 'react';
import { siteConfig } from '../siteConfig';
import {
  AdditionalMemberTier,
  BenefitItem,
  ComparisonRow,
  FaqItem,
  OptionalShowcaseItem,
  PlanItem,
} from '../types';

export interface EditableSiteData {
  brand: {
    name: string;
    concept: string;
    slogan: string;
    logoUrl: string;
    cnpj: string;
  };
  contact: {
    whatsapp: string;
    whatsappFormatted: string;
    instagramUrl: string;
    instagramHandle: string;
    email: string;
  };
  links: {
    playStore: string;
    appStore: string;
    areaAssociado: string;
    contratacaoDireta: {
      cuidadoEssencial: string;
      cuidadoPlus: string;
      protecaoEssencial: string;
      protecaoPlus: string;
    };
  };
  media: {
    heroImageUrl: string;
    trustImageUrl: string;
  };
  copy: {
    heroTitle: string;
    heroSubtitle: string;
    benefitsTitle: string;
    plansTitle: string;
    appTitle: string;
    appSubtitle: string;
    trustTitle: string;
    trustSubtitle: string;
  };
  maxAdditionalMembers: number;
  additionalMemberTiers: AdditionalMemberTier[];
  plans: PlanItem[];
  comparisonRows: ComparisonRow[];
  benefits: BenefitItem[];
  optionalsShowcase: OptionalShowcaseItem[];
  partnerLogos: string[];
  faq: FaqItem[];
}

const STORAGE_KEY = 'clube_vivere_admin_data_v4';

export const createDefaultSiteData = (): EditableSiteData => ({
  brand: { ...siteConfig.brand },
  contact: { ...siteConfig.contact },
  links: {
    ...siteConfig.links,
    contratacaoDireta: { ...siteConfig.links.contratacaoDireta },
  },
  media: {
    heroImageUrl: '',
    trustImageUrl: '',
  },
  copy: {
    heroTitle: 'Viver bem começa com escolhas que cuidam de você.',
    heroSubtitle:
      'Saúde, vantagens exclusivas e proteção para você e quem faz parte da sua vida. Tudo reunido em um só lugar.',
    benefitsTitle: 'Mais possibilidades para viver melhor.',
    plansTitle: 'Planos desenhados para cada momento da vida.',
    appTitle: 'Seu Clube Vivere. Sempre com você.',
    appSubtitle:
      'Gerencie seus benefícios, acesse serviços e acompanhe sua assinatura de forma simples e prática.',
    trustTitle: 'Cuidar de você é o que nos move.',
    trustSubtitle:
      'O Clube Vivere nasceu para reunir, em um único lugar, serviços que realmente fazem sentido na vida das pessoas: acesso facilitado à saúde, vantagens no cotidiano e a tranquilidade da assistência funerária nos planos de proteção.',
  },
  maxAdditionalMembers: siteConfig.maxAdditionalMembers,
  additionalMemberTiers: siteConfig.additionalMemberTiers.map((t) => ({ ...t })),
  plans: siteConfig.plans.map((p) => ({ ...p, features: [...p.features] })),
  comparisonRows: siteConfig.comparisonRows.map((r) => ({ ...r })),
  benefits: siteConfig.benefits.map((b) => ({ ...b })),
  optionalsShowcase: siteConfig.optionalsShowcase.map((item) => ({
    ...item,
    examples: [...item.examples],
    specialties: item.specialties ? [...item.specialties] : undefined,
  })),
  partnerLogos: [...siteConfig.partnerLogos],
  faq: siteConfig.faq.map((f) => ({ ...f })),
});

const mergeWithDefault = (partial: unknown): EditableSiteData => {
  const fallback = createDefaultSiteData();
  if (!partial || typeof partial !== 'object') return fallback;
  const raw = partial as Partial<EditableSiteData>;

  return {
    brand: { ...fallback.brand, ...(raw.brand ?? {}) },
    contact: { ...fallback.contact, ...(raw.contact ?? {}) },
    links: {
      ...fallback.links,
      ...(raw.links ?? {}),
      contratacaoDireta: {
        ...fallback.links.contratacaoDireta,
        ...(raw.links?.contratacaoDireta ?? {}),
      },
    },
    media: { ...fallback.media, ...(raw.media ?? {}) },
    copy: { ...fallback.copy, ...(raw.copy ?? {}) },
    maxAdditionalMembers:
      typeof raw.maxAdditionalMembers === 'number' &&
      raw.maxAdditionalMembers >= 0 &&
      raw.maxAdditionalMembers <= 10
        ? raw.maxAdditionalMembers
        : fallback.maxAdditionalMembers,
    additionalMemberTiers: Array.isArray(raw.additionalMemberTiers)
      ? raw.additionalMemberTiers
      : fallback.additionalMemberTiers,
    plans: Array.isArray(raw.plans) ? raw.plans : fallback.plans,
    comparisonRows: Array.isArray(raw.comparisonRows)
      ? raw.comparisonRows
      : fallback.comparisonRows,
    benefits: Array.isArray(raw.benefits) ? raw.benefits : fallback.benefits,
    optionalsShowcase:
      Array.isArray(raw.optionalsShowcase) && raw.optionalsShowcase.length > 0
        ? raw.optionalsShowcase.map((item) => ({
            ...item,
            examples: Array.isArray(item.examples) ? item.examples : [],
            specialties: Array.isArray(item.specialties)
              ? item.specialties
              : undefined,
          }))
        : fallback.optionalsShowcase,
    partnerLogos: Array.isArray(raw.partnerLogos)
      ? raw.partnerLogos
      : fallback.partnerLogos,
    faq: Array.isArray(raw.faq) ? raw.faq : fallback.faq,
  };
};

interface SiteDataContextValue {
  data: EditableSiteData;
  saveData: (next: EditableSiteData) => { ok: boolean; error?: string };
  resetData: () => void;
  hasCustomChanges: boolean;
  isAdminOpen: boolean;
  openAdmin: () => void;
  closeAdmin: () => void;
  buildWhatsAppLink: (message?: string) => string;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [data, setData] = useState<EditableSiteData>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefault(JSON.parse(saved));
      }
    } catch {
      // Ignore storage read errors and fall back to defaults
    }
    return createDefaultSiteData();
  });

  const [hasCustomChanges, setHasCustomChanges] = useState<boolean>(() => {
    try {
      return Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return false;
    }
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Open admin directly via #admin or ?admin=1
  useEffect(() => {
    const checkAdminRoute = () => {
      const params = new URLSearchParams(window.location.search);
      if (window.location.hash === '#admin' || params.get('admin') === '1') {
        setIsAdminOpen(true);
      }
    };
    checkAdminRoute();
    window.addEventListener('hashchange', checkAdminRoute);
    return () => window.removeEventListener('hashchange', checkAdminRoute);
  }, []);

  const saveData = (next: EditableSiteData): { ok: boolean; error?: string } => {
    const merged = mergeWithDefault(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      setData(merged);
      setHasCustomChanges(true);
      return { ok: true };
    } catch {
      return {
        ok: false,
        error:
          'Limite de armazenamento do navegador atingido (imagens muito grandes). Use links de imagem ou fotos menores.',
      };
    }
  };

  const resetData = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setData(createDefaultSiteData());
    setHasCustomChanges(false);
  };

  const openAdmin = () => setIsAdminOpen(true);
  const closeAdmin = () => {
    setIsAdminOpen(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const buildWhatsAppLink = (message?: string): string => {
    const digits = data.contact.whatsapp.replace(/\D/g, '') || siteConfig.contact.whatsapp;
    const base = `https://wa.me/${digits}`;
    if (!message) return base;
    return `${base}?text=${encodeURIComponent(message)}`;
  };

  return (
    <SiteDataContext.Provider
      value={{
        data,
        saveData,
        resetData,
        hasCustomChanges,
        isAdminOpen,
        openAdmin,
        closeAdmin,
        buildWhatsAppLink,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = (): SiteDataContextValue => {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
};
