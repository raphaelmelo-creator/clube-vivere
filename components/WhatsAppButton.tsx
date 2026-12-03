import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const RETRACT_KEY = 'clube_vivere_whatsapp_retracted';

const WhatsAppButton: React.FC = () => {
  const { buildWhatsAppLink } = useSiteData();
  const [isRetracted, setIsRetracted] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(RETRACT_KEY) === '1';
    } catch {
      return false;
    }
  });

  const toggleRetract = (next: boolean) => {
    setIsRetracted(next);
    try {
      window.sessionStorage.setItem(RETRACT_KEY, next ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  };

  const whatsappUrl = buildWhatsAppLink(
    'Olá! Gostaria de falar com o atendimento do Clube Vivere.'
  );

  return (
    <div className="fixed bottom-5 right-0 z-50 flex items-center pointer-events-none">
      {/* Slim Docked Edge Tab when retracted */}
      <button
        type="button"
        onClick={() => toggleRetract(false)}
        aria-label="Expandir botão de atendimento"
        title="Abrir atendimento"
        className={`pointer-events-auto min-h-[44px] pl-2.5 pr-2 py-2.5 rounded-l-xl bg-graphite-950/90 hover:bg-marsala-600 text-white border border-r-0 border-graphite-800 shadow-[0_8px_24px_rgba(18,19,22,0.22)] flex items-center gap-1 transition-transform duration-200 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
          isRetracted
            ? 'translate-x-0 opacity-100'
            : 'translate-x-full opacity-0 pointer-events-none'
        }`}
      >
        <ChevronLeft className="w-4 h-4 text-champagne-300" aria-hidden="true" />
        <MessageCircle className="w-4 h-4 text-white" aria-hidden="true" />
      </button>

      {/* Full Retractable Floating Support Pill */}
      <div
        className={`pointer-events-auto mr-4 sm:mr-5 flex items-center rounded-full bg-graphite-950 text-white border border-graphite-800 shadow-[0_12px_30px_rgba(18,19,22,0.24)] overflow-hidden transition-transform duration-200 ease-editorial ${
          isRetracted
            ? 'translate-x-[calc(100%+2rem)] opacity-0 pointer-events-none absolute right-0'
            : 'translate-x-0 opacity-100'
        }`}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com o Clube Vivere pelo WhatsApp"
          className="group min-h-[46px] inline-flex items-center gap-2.5 pl-4 pr-3.5 py-2.5 hover:bg-marsala-600 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-champagne-300"
        >
          <MessageCircle
            className="w-5 h-5 text-champagne-300 group-hover:text-white transition-colors shrink-0"
            aria-hidden="true"
          />
          <span className="text-sm font-semibold whitespace-nowrap">
            Atendimento
          </span>
        </a>

        <button
          type="button"
          onClick={() => toggleRetract(true)}
          aria-label="Recuar botão de atendimento para a lateral"
          title="Recuar para a lateral"
          className="min-h-[46px] px-2.5 border-l border-graphite-800 hover:bg-graphite-800 text-graphite-400 hover:text-white transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-champagne-300"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default WhatsAppButton;
