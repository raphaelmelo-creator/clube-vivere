import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import trustCareImg from '../src/assets/images/trust_vivere_preta_1796286713679.jpg';
import { useSiteData } from '../context/SiteDataContext';
import VivereBotanicalMotif from './VivereBotanicalMotif';

const TrustSection: React.FC = () => {
  const { data, buildWhatsAppLink } = useSiteData();
  const [imgError, setImgError] = useState(false);

  const trustSrc = data.media.trustImageUrl.trim() || trustCareImg;

  useEffect(() => {
    setImgError(false);
  }, [trustSrc]);

  const pillars = [
    {
      number: '01',
      title: 'Clareza desde o primeiro contato',
      description:
        'Planos organizados de forma direta, para que você saiba exatamente o que está contratando e como utilizar cada serviço.',
    },
    {
      number: '02',
      title: 'Cuidado contínuo para a família',
      description:
        'Da orientação médica no dia a dia ao acolhimento nos planos com assistência funerária, unimos praticidade e respeito.',
    },
    {
      number: '03',
      title: 'Atendimento próximo e digital',
      description:
        'Aplicativo intuitivo para sua rotina e canais oficiais preparados para tirar dúvidas e acompanhar sua assinatura.',
    },
  ];

  return (
    <section
      id="sobre"
      className="relative overflow-hidden py-20 md:py-28 bg-graphite-900 text-white border-t border-graphite-800"
    >
      {/* Subtle botanical tree watermark echoing the official Vivere identity */}
      <VivereBotanicalMotif
        variant="tree"
        className="pointer-events-none select-none absolute -bottom-16 -right-12 w-72 sm:w-96 text-champagne-300/[0.06]"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Editorial Photo */}
          <div className="reveal lg:col-span-5 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-graphite-800 bg-graphite-800">
              {!imgError ? (
                <img
                  src={trustSrc}
                  alt="Casal em momento de tranquilidade e conexão em ambiente acolhedor"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center">
                  <p className="font-display font-bold text-2xl text-white">
                    {data.brand.name}
                  </p>
                  <p className="text-sm text-champagne-300 mt-2">
                    {data.brand.concept}
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-graphite-950/60 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-xs font-medium text-champagne-200 tracking-wide">
                  {data.brand.name} · {data.brand.concept}
                </p>
              </div>
            </div>
          </div>

          {/* Institutional Copy & Pillars */}
          <div className="reveal lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-sm text-champagne-300 font-medium">
                <VivereBotanicalMotif
                  variant="icon"
                  className="w-4 h-4 text-champagne-300 shrink-0"
                />
                <span>Nossa proposta</span>
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-white text-balance">
                {data.copy.trustTitle}
              </h2>

              <p className="text-base md:text-lg text-graphite-300 leading-relaxed max-w-2xl">
                {data.copy.trustSubtitle}
              </p>
            </div>

            <div className="divide-y divide-graphite-800 border-y border-graphite-800">
              {pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-1 font-display text-xs font-semibold text-champagne-300 tabular-nums">
                    {pillar.number}
                  </span>
                  <h3 className="sm:col-span-4 font-display font-semibold text-base text-white">
                    {pillar.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm text-graphite-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
              <a
                href="#planos"
                className="group min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-marsala-600 hover:bg-marsala-500 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
              >
                <span>Ver planos disponíveis</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={buildWhatsAppLink(
                  'Olá! Gostaria de falar com a equipe do Clube Vivere para conhecer melhor os planos.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-lg border border-graphite-700 hover:border-champagne-300/60 text-white text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
              >
                Falar com a equipe Vivere
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
