import React, { useState } from 'react';
import {
  CreditCard,
  Stethoscope,
  Tag,
  Shield,
  PawPrint,
  ArrowUpRight,
  Smartphone,
  CheckCircle2,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import BrandLogo from './BrandLogo';

type MockupTab = 'cartao' | 'saude' | 'vantagens';

const AppSection: React.FC = () => {
  const { data } = useSiteData();
  const [activeTab, setActiveTab] = useState<MockupTab>('cartao');

  return (
    <section
      id="aplicativo"
      className="py-20 md:py-28 bg-canvas-pure border-t border-canvas-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Copy & Download Links */}
          <div className="reveal lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-marsala-600">
                Aplicativo oficial · Android e iOS
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.12] tracking-[-0.02em] text-graphite-950 text-balance">
                {data.copy.appTitle}
              </h2>
              <p className="text-base md:text-lg text-graphite-600 leading-relaxed max-w-xl">
                {data.copy.appSubtitle}
              </p>
            </div>

            <div className="divide-y divide-canvas-border border-y border-canvas-border">
              {[
                {
                  icon: CreditCard,
                  title: 'Cartão virtual sempre à mão',
                  desc: 'Identificação digital imediata para apresentar nos estabelecimentos parceiros sem depender de cartão físico.',
                },
                {
                  icon: Stethoscope,
                  title: 'Telemedicina e serviços no celular',
                  desc: 'Inicie atendimentos online com clínico geral, especialidades e serviços adicionais contratados diretamente pelo app.',
                },
                {
                  icon: Smartphone,
                  title: 'Gestão clara da assinatura',
                  desc: 'Acompanhe pagamentos via Pix, Cartão ou Boleto e consulte seus benefícios em um ambiente organizado.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="py-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-canvas-subtle border border-canvas-border flex items-center justify-center text-marsala-600 shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-bold text-base text-graphite-950">
                        {item.title}
                      </h3>
                      <p className="text-sm text-graphite-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Real Store Buttons */}
            <div className="space-y-4 pt-1">
              <div className="flex flex-col sm:flex-row gap-3.5">
                <a
                  href={data.links.appStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[54px] inline-flex items-center justify-center sm:justify-start gap-3.5 px-6 py-3 rounded-xl bg-graphite-950 hover:bg-graphite-800 text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2"
                >
                  <svg
                    className="w-6 h-6 shrink-0"
                    viewBox="0 0 384 512"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                  </svg>
                  <span className="flex flex-col leading-tight text-left">
                    <span className="text-[11px] text-graphite-300 font-normal">
                      Baixar na
                    </span>
                    <span className="text-sm font-semibold whitespace-nowrap">
                      App Store
                    </span>
                  </span>
                </a>

                <a
                  href={data.links.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[54px] inline-flex items-center justify-center sm:justify-start gap-3.5 px-6 py-3 rounded-xl bg-graphite-950 hover:bg-graphite-800 text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 focus-visible:ring-offset-2"
                >
                  <svg
                    className="w-5 h-5 shrink-0"
                    viewBox="0 0 512 512"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                  </svg>
                  <span className="flex flex-col leading-tight text-left">
                    <span className="text-[11px] text-graphite-300 font-normal">
                      Disponível no
                    </span>
                    <span className="text-sm font-semibold whitespace-nowrap">
                      Google Play
                    </span>
                  </span>
                </a>
              </div>

              <a
                href={data.links.areaAssociado}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-graphite-600 hover:text-marsala-600 transition-colors pt-1"
              >
                <span>Prefere acessar pelo navegador? Ir para a Área do Associado</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Realistic Interactive Smartphone Showcase */}
          <div className="reveal lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[340px]">
              {/* Subtle architectural backdrop frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[3.25rem] bg-canvas-subtle border border-canvas-border -z-10"
              />

              {/* Device Chassis */}
              <div className="relative mx-auto w-[304px] sm:w-[318px] rounded-[2.75rem] bg-graphite-950 p-3 shadow-[0_24px_60px_rgba(18,19,22,0.18)] border border-graphite-800">
                {/* Speaker / Dynamic Island */}
                <div
                  aria-hidden="true"
                  className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 bg-graphite-950 rounded-full z-20"
                />

                {/* Screen Surface */}
                <div className="rounded-[2.15rem] bg-canvas overflow-hidden flex flex-col min-h-[580px]">
                  {/* App Top Header */}
                  <div className="pt-12 pb-4 px-5 bg-canvas-pure border-b border-canvas-border flex items-center justify-between">
                    <BrandLogo variant="dark" className="h-6" />
                    <span className="text-[11px] font-medium text-graphite-500">
                      Associado
                    </span>
                  </div>

                  {/* Interactive Preview Switcher inside Phone */}
                  <div className="px-4 pt-4">
                    <div
                      role="tablist"
                      aria-label="Prévia de telas do aplicativo"
                      className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-canvas-subtle border border-canvas-border"
                    >
                      {(
                        [
                          { id: 'cartao', label: 'Cartão' },
                          { id: 'saude', label: 'Saúde' },
                          { id: 'vantagens', label: 'Clube' },
                        ] as { id: MockupTab; label: string }[]
                      ).map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={activeTab === tab.id}
                          onClick={() => setActiveTab(tab.id)}
                          className={`py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marsala-600 ${
                            activeTab === tab.id
                              ? 'bg-canvas-pure text-graphite-950 shadow-sm'
                              : 'text-graphite-500 hover:text-graphite-800'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic App Screen Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    {activeTab === 'cartao' && (
                      <div className="space-y-4">
                        {/* Refined Virtual Membership Card */}
                        <div className="rounded-2xl bg-graphite-900 text-white p-5 relative overflow-hidden border border-graphite-800">
                          <div
                            aria-hidden="true"
                            className="absolute top-0 right-0 w-32 h-32 rounded-full bg-marsala-600/20 -translate-y-1/2 translate-x-1/3"
                          />
                          <div className="flex items-center justify-between mb-7 relative">
                            <BrandLogo variant="light" className="h-5" />
                            <span className="text-[10px] font-medium text-champagne-300">
                              Cartão Virtual
                            </span>
                          </div>
                          <div className="space-y-0.5 relative">
                            <p className="text-[10px] text-graphite-400">
                              Modalidade ativa
                            </p>
                            <p className="font-display font-semibold text-sm text-white">
                              Vivere Cuidado Plus
                            </p>
                            <p className="text-[11px] text-champagne-200 pt-2">
                              {data.brand.concept}
                            </p>
                          </div>
                        </div>

                        {/* Quick Access Grid */}
                        <div className="grid grid-cols-2 gap-2.5">
                          {[
                            { icon: Stethoscope, label: 'Telemedicina' },
                            { icon: Tag, label: 'Vantagens' },
                            { icon: PawPrint, label: 'Telepet' },
                            { icon: Shield, label: 'Proteção' },
                          ].map((shortcut) => {
                            const Icon = shortcut.icon;
                            return (
                              <button
                                key={shortcut.label}
                                type="button"
                                onClick={() =>
                                  setActiveTab(
                                    shortcut.label === 'Vantagens'
                                      ? 'vantagens'
                                      : 'saude'
                                  )
                                }
                                className="p-3.5 rounded-xl bg-canvas-pure border border-canvas-border hover:border-marsala-200 transition-colors text-left space-y-2"
                              >
                                <Icon
                                  className="w-4 h-4 text-marsala-600"
                                  aria-hidden="true"
                                />
                                <p className="text-xs font-semibold text-graphite-900">
                                  {shortcut.label}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeTab === 'saude' && (
                      <div className="space-y-3">
                        <div className="p-4 rounded-xl bg-canvas-pure border border-canvas-border space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-marsala-600">
                              Atendimento online
                            </span>
                            <Stethoscope
                              className="w-4 h-4 text-graphite-400"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="font-display font-bold text-sm text-graphite-950">
                            Telemedicina Vivere
                          </p>
                          <p className="text-xs text-graphite-600 leading-relaxed">
                            Consultas com clínico geral e especialidades médicas
                            conforme a modalidade contratada.
                          </p>
                        </div>

                        <div className="space-y-2">
                          {[
                            'Clínico Geral Online',
                            'Especialidades Médicas',
                            'Telepet (quando contratado)',
                          ].map((service) => (
                            <div
                              key={service}
                              className="px-3.5 py-3 rounded-xl bg-canvas-pure border border-canvas-border flex items-center justify-between"
                            >
                              <span className="text-xs font-medium text-graphite-800">
                                {service}
                              </span>
                              <CheckCircle2
                                className="w-4 h-4 text-champagne-500 shrink-0"
                                aria-hidden="true"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeTab === 'vantagens' && (
                      <div className="space-y-3">
                        <div className="p-4 rounded-xl bg-canvas-pure border border-canvas-border space-y-2">
                          <span className="text-xs font-semibold text-marsala-600">
                            Clube de Vantagens
                          </span>
                          <p className="font-display font-bold text-sm text-graphite-950">
                            Rede de estabelecimentos parceiros
                          </p>
                          <p className="text-xs text-graphite-600 leading-relaxed">
                            Consulte parceiros participantes e apresente seu
                            cartão virtual diretamente no aplicativo.
                          </p>
                        </div>

                        <div className="space-y-2">
                          {[
                            'Estabelecimentos locais',
                            'Lojas e serviços online',
                            'CHTV · Filmes, séries e esportes',
                          ].map((item) => (
                            <div
                              key={item}
                              className="px-3.5 py-3 rounded-xl bg-canvas-pure border border-canvas-border flex items-center justify-between"
                            >
                              <span className="text-xs font-medium text-graphite-800">
                                {item}
                              </span>
                              <Tag
                                className="w-3.5 h-3.5 text-marsala-600 shrink-0"
                                aria-hidden="true"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bottom Screen Footer Action */}
                    <div className="pt-2">
                      <a
                        href={data.links.areaAssociado}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 rounded-xl bg-marsala-600 hover:bg-marsala-700 text-white text-xs font-semibold text-center block transition-colors"
                      >
                        Acessar Área do Associado
                      </a>
                      <div
                        aria-hidden="true"
                        className="w-24 h-1 rounded-full bg-graphite-300/60 mx-auto mt-3"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppSection;
