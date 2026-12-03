import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import BrandLogo from './BrandLogo';

const Header: React.FC = () => {
  const { data, buildWhatsAppLink } = useSiteData();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);
  const whatsappUrl = buildWhatsAppLink(
    'Olá! Gostaria de falar com o atendimento do Clube Vivere.'
  );

  const isLightSurface = isScrolled || isMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-200 ease-editorial ${
        isLightSurface
          ? 'bg-canvas-pure/95 backdrop-blur-md border-b border-canvas-border'
          : 'bg-transparent border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Original brand mark */}
        <a
          href="#inicio"
          aria-label={`${data.brand.name} — Início`}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-4 rounded-sm"
        >
          <BrandLogo
            variant={isLightSurface ? 'dark' : 'light'}
            className="h-8 md:h-9"
          />
        </a>

        {/* Zone 2: Clean single-line navigation */}
        <nav
          aria-label="Navegação principal"
          className={`hidden lg:flex items-center gap-7 text-sm font-medium transition-colors duration-200 ${
            isLightSurface ? 'text-graphite-600' : 'text-white/85'
          }`}
        >
          <a
            href="#beneficios"
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded-sm ${
              isLightSurface
                ? 'hover:text-graphite-950 hover:border-champagne-400'
                : 'hover:text-white hover:border-champagne-300'
            }`}
          >
            Benefícios
          </a>
          <a
            href="#planos"
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded-sm ${
              isLightSurface
                ? 'hover:text-graphite-950 hover:border-champagne-400'
                : 'hover:text-white hover:border-champagne-300'
            }`}
          >
            Planos
          </a>
          <a
            href="#aplicativo"
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded-sm ${
              isLightSurface
                ? 'hover:text-graphite-950 hover:border-champagne-400'
                : 'hover:text-white hover:border-champagne-300'
            }`}
          >
            Aplicativo
          </a>
          <a
            href="#duvidas"
            className={`transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded-sm ${
              isLightSurface
                ? 'hover:text-graphite-950 hover:border-champagne-400'
                : 'hover:text-white hover:border-champagne-300'
            }`}
          >
            Dúvidas
          </a>
          <a
            href={data.links.areaAssociado}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b border-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 rounded-sm ${
              isLightSurface
                ? 'hover:text-graphite-950 hover:border-champagne-400'
                : 'hover:text-white hover:border-champagne-300'
            }`}
          >
            Área do Associado
            <ArrowUpRight
              className={`w-3.5 h-3.5 ${
                isLightSurface ? 'text-graphite-400' : 'text-white/70'
              }`}
              aria-hidden="true"
            />
          </a>
        </nav>

        {/* Zone 3: Single primary action + mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#planos"
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isLightSurface
                ? 'text-white bg-marsala-600 hover:bg-marsala-700 focus-visible:ring-marsala-600'
                : 'text-graphite-950 bg-white hover:bg-champagne-50 focus-visible:ring-champagne-300 focus-visible:ring-offset-graphite-950'
            }`}
          >
            Conhecer planos
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
              isLightSurface
                ? 'text-graphite-800 hover:bg-canvas-subtle'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-canvas-pure border-b border-canvas-border"
        >
          <nav
            aria-label="Navegação mobile"
            className="max-w-7xl mx-auto px-5 py-6 flex flex-col gap-1"
          >
            {[
              { label: 'Início', href: '#inicio' },
              { label: 'Benefícios', href: '#beneficios' },
              { label: 'Planos', href: '#planos' },
              { label: 'Aplicativo', href: '#aplicativo' },
              { label: 'Sobre o Vivere', href: '#sobre' },
              { label: 'Perguntas Frequentes', href: '#duvidas' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="min-h-[44px] flex items-center text-base font-medium text-graphite-800 hover:text-marsala-600 transition-colors border-b border-canvas-subtle last:border-b-0"
              >
                {item.label}
              </a>
            ))}

            <div className="pt-5 mt-3 border-t border-canvas-border flex flex-col gap-3">
              <a
                href="#planos"
                onClick={closeMenu}
                className="min-h-[46px] w-full inline-flex items-center justify-center px-5 py-3 rounded-lg bg-marsala-600 hover:bg-marsala-700 text-white text-sm font-semibold transition-colors"
              >
                Conhecer nossos planos
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={data.links.areaAssociado}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-canvas-border text-graphite-800 text-sm font-medium hover:bg-canvas-subtle transition-colors"
                >
                  Associado
                  <ArrowUpRight className="w-3.5 h-3.5 text-graphite-400" aria-hidden="true" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-lg border border-canvas-border text-graphite-800 text-sm font-medium hover:bg-canvas-subtle transition-colors"
                >
                  Atendimento
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
