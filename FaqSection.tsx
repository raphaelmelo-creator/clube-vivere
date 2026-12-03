import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const FaqSection: React.FC = () => {
  const { data, buildWhatsAppLink } = useSiteData();
  const [openId, setOpenId] = useState<string | null>(data.faq[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="py-20 md:py-28 bg-canvas-pure border-t border-canvas-border"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="reveal lg:col-span-4 space-y-5">
            <div className="space-y-3">
              <p className="text-sm font-medium text-marsala-600">
                Perguntas frequentes
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-[1.14] tracking-[-0.02em] text-graphite-950 text-balance">
                Respostas diretas para suas principais dúvidas.
              </h2>
              <p className="text-sm sm:text-base text-graphite-600 leading-relaxed">
                Reunimos as informações essenciais sobre assinaturas, membros
                adicionais, aplicativo e planos de proteção.
              </p>
            </div>

            <div className="pt-4 border-t border-canvas-border space-y-2">
              <p className="text-xs font-medium text-graphite-500">
                Precisa de um atendimento personalizado?
              </p>
              <a
                href={buildWhatsAppLink(
                  'Olá! Tenho uma dúvida sobre os planos do Clube Vivere.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-marsala-600 hover:text-marsala-700 transition-colors focus-visible:outline-none focus-visible:underline"
              >
                <span>Falar no WhatsApp oficial</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="reveal lg:col-span-8">
            <div className="divide-y divide-canvas-border border-y border-canvas-border">
              {data.faq.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full py-6 flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-marsala-600 rounded-sm"
                      >
                        <span className="font-display font-semibold text-base sm:text-lg text-graphite-950 group-hover:text-marsala-600 transition-colors">
                          {item.question}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                            isOpen
                              ? 'border-marsala-600 bg-marsala-600 text-white'
                              : 'border-canvas-border bg-canvas text-graphite-600 group-hover:border-graphite-300'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          )}
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-2 sm:pr-12"
                      >
                        <p className="text-sm sm:text-base text-graphite-600 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
