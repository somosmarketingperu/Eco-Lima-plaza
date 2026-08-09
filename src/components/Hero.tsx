import React from 'react';
import { 
  Building2, 
  MapPin, 
  Sparkles, 
  Grid3X3, 
  ArrowRight, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  CheckCircle2,
  Users,
  DollarSign
} from 'lucide-react';
import { PROJECT_INFO } from '../data/standsData';

interface HeroProps {
  onNavigateToMap: () => void;
  onNavigateToCatalog: () => void;
  onOpenQuickReserve: () => void;
  availableCount: number;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigateToMap,
  onNavigateToCatalog,
  onOpenQuickReserve,
  availableCount,
}) => {
  return (
    <section id="inicio" className="relative bg-slate-950 text-white overflow-hidden py-12 md:py-16 border-b border-slate-800">
      {/* Background Decorative Grids */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Announcement Badge */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/90 text-emerald-300 border border-emerald-700/60 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Lanzamiento Oficial & Pre-Alquiler
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            Av. Brasil 542, Breña - Lima
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-slate-900 text-slate-300 border border-slate-800">
            <Users className="w-3.5 h-3.5 text-amber-400" />
            +40,000 Flujo Peatonal Diario
          </span>
        </div>

        {/* Main Grid: Copy vs Interactive Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Headlines & Offer */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-none">
              Oportunidad Comercial en{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">
                Eco Lima Plaza
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
              Proyecto de{' '}
              <strong className="text-white font-semibold">3,000 m² de terreno</strong> con una inversión estimada de{' '}
              <strong className="text-emerald-400 font-semibold">$200,000 USD</strong> en infraestructura modular de primer nivel.
              Acondicionado con <strong className="text-white font-semibold">100 Stands comerciales</strong> listos para operar a solo{' '}
              <span className="underline decoration-emerald-500 decoration-2 font-bold text-white">$500 USD / mes</span>.
            </p>

            {/* Quick Spec Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold mb-1">
                  <Building2 className="w-4 h-4" />
                  Terreno
                </div>
                <div className="text-lg font-bold text-white">3,000 m²</div>
                <div className="text-[11px] text-slate-400">Av. Brasil 542</div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 text-teal-400 text-xs font-semibold mb-1">
                  <Grid3X3 className="w-4 h-4" />
                  Capacidad
                </div>
                <div className="text-lg font-bold text-white">100 Stands</div>
                <div className="text-[11px] text-slate-400">Todas las zonas</div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-semibold mb-1">
                  <DollarSign className="w-4 h-4" />
                  Alquiler Mensual
                </div>
                <div className="text-lg font-bold text-emerald-400">$500 USD</div>
                <div className="text-[11px] text-slate-400">Condición 1x1</div>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 text-sky-400 text-xs font-semibold mb-1">
                  <TrendingUp className="w-4 h-4" />
                  Inversión Plaza
                </div>
                <div className="text-lg font-bold text-white">$200,000</div>
                <div className="text-[11px] text-slate-400">Infraestructura</div>
              </div>
            </div>

            {/* Key Value Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>A 1 cuadra del <strong>Hospital del Niño</strong></span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>A 1/2 cuadra del <strong>Colegio Salesiano Don Bosco</strong></span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Seguridad 24/7 + CCTV + Luces LED</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Zona Gastronómica con agua y trampa de grasa</span>
              </div>
            </div>

            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
              <button
                onClick={onNavigateToMap}
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-xl shadow-emerald-950/60 transition-all hover:translate-y-[-1px] active:translate-y-[0px]"
              >
                <Grid3X3 className="w-4 h-4" />
                Explorar Plano Interactivo (100 Stands)
              </button>

              <button
                onClick={onOpenQuickReserve}
                className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/40 hover:border-emerald-400 px-6 py-3.5 rounded-xl font-bold text-sm transition-all"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Formulario de Reserva Rápida
              </button>
            </div>
          </div>

          {/* Right Column: Visual Render Card & Real-time Available Badge */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-emerald-500/40 via-slate-800 to-slate-900 shadow-2xl overflow-hidden group">
              <div className="relative bg-slate-900 rounded-xl overflow-hidden">
                {/* Rendered Visual Image */}
                <img
                  src="/src/assets/images/eco_lima_plaza_render_1786286342155.jpg"
                  alt="Render Eco Lima Plaza Av Brasil"
                  className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

                {/* Overlaid Badges */}
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-emerald-400 border border-emerald-500/30 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Disponibles: {availableCount} / 100
                </div>

                <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md text-white border border-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg">
                  $500 USD / Mes
                </div>

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-0 inset-x-0 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-extrabold text-lg leading-tight">
                        Eco Lima Plaza - Av. Brasil 542
                      </h3>
                      <p className="text-slate-300 text-xs">
                        Breña, Lima • Proyecto Comercial 3,000 m²
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                    <span className="flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      Entrega Inmediata
                    </span>
                    <button
                      onClick={onNavigateToCatalog}
                      className="text-emerald-400 font-bold hover:underline flex items-center gap-1"
                    >
                      Ver Catálogo <ArrowRight className="w-3.5 h-3.5" />
                    </button>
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
