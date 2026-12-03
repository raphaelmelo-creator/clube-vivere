import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

const INITIAL_VISIBLE = 12;

const PartnersSection: React.FC = () => {
  const { data } = useSiteData();
  const [showAll, setShowAll] = useState(false);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const validLogos = data.partnerLogos.filter((url) => !failedUrls[url]);
  const visibleLogos = showAll
    ? validLogos
    : validLogos.slice(0, INITIAL_VISIBLE);

  if (validLogos.length === 0) {
    return null;
  }

  return (
    <section
      id="parceiros"
      className="py-16 md:py-24 bg-canvas border-t border-canvas-border"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div className="space-y-2">
            <p className="text-sm font-medium text-marsala-600">
              Clube de Vantagens
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em] text-graphite-950">
              Estabelecimentos parceiros
            </h2>
          </div>

          <p className="text-sm text-graphite-600 max-w-md">
            Descontos locais e também nacionais em marcas e estabelecimentos
            disponíveis na rede consultável pelo aplicativo Clube Vivere.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {visibleLogos.map((logoUrl, idx) => (
            <div
              key={logoUrl}
              className="h-24 rounded-xl bg-canvas-pure border border-canvas-border px-4 py-3 flex items-center justify-center transition-colors duration-200 hover:border-champagne-300"
            >
              <img
                src={logoUrl}
                alt={`Estabelecimento parceiro ${idx + 1} do Clube Vivere`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedUrls((prev) => ({ ...prev, [logoUrl]: true }))
                }
                className="max-h-14 max-w-full object-contain mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity duration-200"
              />
            </div>
          ))}
        </div>

        {validLogos.length > INITIAL_VISIBLE && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="min-h-[44px] px-6 py-2.5 rounded-lg border border-canvas-border bg-canvas-pure hover:bg-canvas-subtle text-sm font-semibold text-graphite-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600"
            >
              {showAll
                ? 'Mostrar menos parceiros'
                : 'Ver toda a rede de parceiros'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PartnersSection;
