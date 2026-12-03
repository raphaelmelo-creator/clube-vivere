import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import heroFullscreenImg from '../src/assets/images/hero_vivere_family_1796286759515.jpg';
import { useSiteData } from '../context/SiteDataContext';
import VivereBotanicalMotif from './VivereBotanicalMotif';

const Hero: React.FC = () => {
  const { data } = useSiteData();
  const [imgError, setImgError] = useState(false);

  const heroSrc = data.media.heroImageUrl.trim() || heroFullscreenImg;

  useEffect(() => {
    setImgError(false);
  }, [heroSrc]);

  const lowestMonthlyPrice = useMemo(() => {
    const numeric = data.plans
      .map((p) => p.monthlyPrice)
      .filter((v): v is number => typeof v === 'number' && v > 0);
    if (numeric.length === 0) return null;
    return Math.min(...numeric).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [data.plans]);

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-graphite-950 text-white overflow-hidden"
    >
      {/* Full-Screen Editorial Photograph */}
      <div className="absolute inset-0">
        {!imgError ? (
          <img
            src={heroSrc}
            alt="Família reunida em um momento acolhedor ao pôr do sol em uma varanda contemporânea"
            referrerPolicy="no-referrer"
            loading="eager"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-[72%_center] md:object-[62%_center] lg:object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-graphite-950 via-graphite-900 to-marsala-900" />
        )}

        {/* Measured directional scrim for high-contrast left-side typography while preserving the sunlit scene on the right */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-graphite-950/90 via-graphite-950/60 to-graphite-950/15 md:from-graphite-950/85 md:via-graphite-950/45 md:to-transparent"
        />
        {/* Subtle top & bottom scrims for transparent header and bottom anchor bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-graphite-950/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-graphite-950/80 via-graphite-950/35 to-transparent"
        />
      </div>

      {/* Top Spacer matching fixed Header */}
      <div className="h-[72px] shrink-0" aria-hidden="true" />

      {/* Left-Lateral Editorial Statement */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20 my-auto">
        <div className="max-w-xl space-y-6 md:space-y-7 hero-enter">
          {/* Quiet unboxed kicker */}
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/85 tracking-wide">
            <VivereBotanicalMotif
              variant="icon"
              className="w-5 h-5 text-champagne-300 shrink-0"
            />
            <span>{data.brand.name}</span>
            <span aria-hidden="true">·</span>
            <span className="text-champagne-200 font-semibold">
              {data.brand.concept}
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(2.35rem,4.5vw,3.95rem)] leading-[1.06] tracking-[-0.025em] text-white text-balance">
            {data.copy.heroTitle}
          </h1>

          <p className="text-base md:text-lg text-white/85 leading-[1.65] max-w-md font-normal tracking-[0.005em]">
            {data.copy.heroSubtitle}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <a
              href="#planos"
              className="group min-h-[50px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-marsala-600 hover:bg-marsala-500 text-white text-sm font-semibold transition-all duration-150 ease-editorial whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
            >
              <span>Conhecer nossos planos</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#beneficios"
              className="min-h-[50px] inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/30 text-sm font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-950"
            >
              Explorar benefícios
            </a>
          </div>
        </div>
      </div>

      {/* Quiet Bottom Anchor Bar */}
      <div className="relative z-10 w-full border-t border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/80">
            <span className="font-medium text-white">Cuidado e Saúde</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="font-medium text-white">Clube de Vantagens</span>
            <span aria-hidden="true" className="text-white/35">
              ·
            </span>
            <span className="font-medium text-white">Proteção Funerária</span>
            {lowestMonthlyPrice && (
              <>
                <span
                  aria-hidden="true"
                  className="hidden md:inline text-white/35"
                >
                  ·
                </span>
                <span className="hidden md:inline text-champagne-200 tabular-nums">
                  Planos a partir de R$ {lowestMonthlyPrice}/mês
                </span>
              </>
            )}
          </div>

          <a
            href="#beneficios"
            className="hidden sm:inline-flex items-center gap-2 text-xs font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300 rounded-sm"
          >
            <span>Explorar</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
