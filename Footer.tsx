import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle, Settings2, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { PlanFilter } from '../types';
import BrandLogo from './BrandLogo';
import VivereBotanicalMotif from './VivereBotanicalMotif';

interface FooterProps {
  onSelectPlanCategory: (category: PlanFilter) => void;
}

type LegalModalType = 'privacidade' | 'termos' | null;

const Footer: React.FC<FooterProps> = ({ onSelectPlanCategory }) => {
  const { data, buildWhatsAppLink, openAdmin } = useSiteData();
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    if (!legalModal) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [legalModal]);

  const handlePlanJump = (category: PlanFilter) => {
    onSelectPlanCategory(category);
    const el = document.getElementById('planos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = buildWhatsAppLink(
    'Olá! Gostaria de falar com o suporte do Clube Vivere.'
  );

  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="relative overflow-hidden bg-graphite-950 text-graphite-300 border-t border-graphite-800">
        <VivereBotanicalMotif
          variant="tree"
          className="pointer-events-none select-none absolute -bottom-16 -right-10 w-64 sm:w-80 text-champagne-300/[0.05]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12 md:pt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-graphite-800">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <div className="space-y-3">
                <a
                  href="#inicio"
                  aria-label={`${data.brand.name} — voltar ao início`}
                  className="inline-block"
                >
                  <BrandLogo variant="light" className="h-9" />
                </a>
                <p className="text-sm font-medium text-champagne-300">
                  {data.brand.concept}
                </p>
              </div>

              <p className="text-sm text-graphite-400 leading-relaxed max-w-sm">
                Saúde, clube de vantagens e proteção reunidos em uma plataforma
                contemporânea pensada para cuidar de você e de quem faz parte da
                sua vida.
              </p>

              <p className="text-xs text-graphite-500">
                CNPJ: {data.brand.cnpj}
              </p>
            </div>

            {/* Navigation Column */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display font-semibold text-sm text-white">
                Navegação
              </h3>
              <ul className="space-y-2.5 text-sm">
                {[
                  { label: 'Início', href: '#inicio' },
                  { label: 'Benefícios', href: '#beneficios' },
                  { label: 'Planos', href: '#planos' },
                  { label: 'Aplicativo', href: '#aplicativo' },
                  { label: 'Sobre o Vivere', href: '#sobre' },
                  { label: 'Perguntas Frequentes', href: '#duvidas' },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-graphite-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Plans & Services Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display font-semibold text-sm text-white">
                Planos e serviços
              </h3>
              <ul className="space-y-2.5 text-sm">
                {data.plans.map((plan) => (
                  <li key={plan.id}>
                    <button
                      type="button"
                      onClick={() => handlePlanJump(plan.category)}
                      className="text-graphite-400 hover:text-white transition-colors text-left"
                    >
                      {plan.name}
                    </button>
                  </li>
                ))}
                <li className="pt-1">
                  <a
                    href={data.links.areaAssociado}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-champagne-300 hover:text-champagne-100 transition-colors font-medium"
                  >
                    <span>Área do Associado</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Official Channels & Social Column */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display font-semibold text-sm text-white">
                Canais oficiais
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-graphite-300 hover:text-white transition-colors"
                  >
                    <MessageCircle
                      className="w-4 h-4 text-champagne-300 shrink-0"
                      aria-hidden="true"
                    />
                    <span>WhatsApp: {data.contact.whatsappFormatted}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${data.contact.email}`}
                    className="inline-flex items-center gap-2.5 text-graphite-300 hover:text-white transition-colors break-all"
                  >
                    <Mail
                      className="w-4 h-4 text-champagne-300 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{data.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={data.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-graphite-300 hover:text-white transition-colors"
                  >
                    <svg
                      className="w-4 h-4 text-champagne-300 shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-1.277.057-2.148.259-2.911.556-.788.306-1.458.715-2.125 1.383-.668.667-1.077 1.337-1.383 2.125-.297.763-.499 1.634-.556 2.911-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.057 1.277.259 2.148.556 2.911.306.788.715 1.458 1.383 2.125.667.668 1.337 1.077 2.125 1.383.763.297 1.634.499 2.911.556 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.277-.057 2.148-.259 2.911-.556.788-.306 1.458-.715 2.125-1.383.668-.667 1.077-1.337 1.383-2.125.297-.763.499-1.634.556-2.911.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.057-1.277-.259-2.148-.556-2.911-.306-.788-.715-1.458-1.383-2.125-.667-.668-1.337-1.077-2.125-1.383-.763-.297-1.634-.499-2.911-.556-1.28-.058-1.688-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                    <span>Instagram: {data.contact.instagramHandle}</span>
                  </a>
                </li>
              </ul>

              <div className="pt-3 flex items-center gap-4 text-xs text-graphite-400">
                <a
                  href={data.links.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors underline underline-offset-4"
                >
                  App Store
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={data.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors underline underline-offset-4"
                >
                  Google Play
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Legal Strip */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-graphite-500">
            <p>
              &copy; {currentYear} {data.brand.name}. Todos os direitos
              reservados.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacidade')}
                className="hover:text-graphite-200 transition-colors focus-visible:outline-none focus-visible:underline"
              >
                Política de Privacidade
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalModal('termos')}
                className="hover:text-graphite-200 transition-colors focus-visible:outline-none focus-visible:underline"
              >
                Termos de Uso
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={openAdmin}
                className="inline-flex items-center gap-1.5 text-graphite-400 hover:text-champagne-300 transition-colors focus-visible:outline-none focus-visible:underline"
              >
                <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Painel Admin</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Accessible Legal Notice Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-[70] bg-graphite-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-canvas-pure text-graphite-900 border border-canvas-border p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-canvas-border">
              <div>
                <p className="text-xs font-medium text-marsala-600">
                  {data.brand.name}
                </p>
                <h2
                  id="legal-modal-title"
                  className="font-display font-bold text-xl text-graphite-950 mt-1"
                >
                  {legalModal === 'privacidade'
                    ? 'Política de Privacidade'
                    : 'Termos de Uso'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Fechar janela"
                className="w-9 h-9 rounded-lg border border-canvas-border flex items-center justify-center text-graphite-600 hover:bg-canvas-subtle transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="py-5 space-y-4 text-sm text-graphite-600 leading-relaxed">
              {legalModal === 'privacidade' ? (
                <>
                  <p>
                    O <strong>{data.brand.name}</strong> (CNPJ{' '}
                    {data.brand.cnpj}) valoriza a privacidade e a proteção dos
                    dados pessoais de visitantes e associados.
                  </p>
                  <p>
                    As informações fornecidas voluntariamente nos canais oficiais
                    de atendimento, no aplicativo Clube Vivere ou na Área do
                    Associado são utilizadas exclusivamente para gestão da
                    assinatura, acesso aos benefícios contratados e suporte ao
                    cliente.
                  </p>
                  <p>
                    Para solicitar a versão integral da Política de Privacidade
                    ou exercer direitos relacionados aos seus dados pessoais,
                    entre em contato pelo e-mail{' '}
                    <a
                      href={`mailto:${data.contact.email}`}
                      className="text-marsala-600 font-medium underline"
                    >
                      {data.contact.email}
                    </a>
                    .
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Este site apresenta de forma informativa as modalidades de
                    assinatura e os serviços oferecidos pelo{' '}
                    <strong>{data.brand.name}</strong> (CNPJ {data.brand.cnpj}).
                  </p>
                  <p>
                    A contratação dos planos Cuidado e Saúde, Proteção Funerária,
                    inclusão de membros adicionais e serviços opcionais como
                    Telepet e Entretenimento segue integralmente o regulamento e
                    as condições vigentes informadas no momento da adesão.
                  </p>
                  <p>
                    Para consultar os Termos de Uso completos e o regulamento de
                    cada modalidade, fale com nosso atendimento oficial pelo
                    e-mail{' '}
                    <a
                      href={`mailto:${data.contact.email}`}
                      className="text-marsala-600 font-medium underline"
                    >
                      {data.contact.email}
                    </a>{' '}
                    ou pelo WhatsApp oficial.
                  </p>
                </>
              )}
            </div>

            <div className="pt-4 border-t border-canvas-border flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="min-h-[42px] px-5 py-2 rounded-lg bg-graphite-900 hover:bg-graphite-800 text-white text-sm font-semibold transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;