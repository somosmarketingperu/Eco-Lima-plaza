import React from 'react';
import { 
  MapPin, 
  Navigation, 
  Bus, 
  Hospital, 
  GraduationCap, 
  TrendingUp, 
  Users, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { PROJECT_INFO } from '../data/standsData';

export const LocationSection: React.FC = () => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Av. Brasil 542, Breña 15082, Lima, Perú'
  )}`;

  return (
    <section id="ubicacion" className="py-12 bg-slate-900 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/80">
            <MapPin className="w-3.5 h-3.5" />
            Ubicación Estratégica Inmejorable
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Av. Brasil 542 — El Epicentro del Tránsito en Lima
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Un terreno comercial de <strong className="text-white">3,000 m²</strong> en la arteria principal de la Av. Brasil, garantizando flujo constante de potenciales compradores desde el primer día.
          </p>
        </div>

        {/* 3 Major Location Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center border border-rose-500/20">
              <Hospital className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-rose-400 font-bold block">A 1 Cuadra</span>
              <h3 className="text-base font-bold text-white">Hospital del Niño (INSN)</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              El Instituto Nacional de Salud del Niño genera una afluencia superior a <strong className="text-white">40,000 visitantes diarios</strong> entre médicos, personal administrativo, familias y pacientes de todo el Perú.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-sky-400 font-bold block">A 1/2 Cuadra</span>
              <h3 className="text-base font-bold text-white">Colegio Don Bosco y Parroquia</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Centro educativo e institucional Salesiano con miles de estudiantes, padres de familia, feligreses y residentes del entorno que transitan diariamente frente al terreno.
            </p>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20">
              <Bus className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold block">Corredor Principal</span>
              <h3 className="text-base font-bold text-white">Conexión con Toda la Ciudad</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Arteria vial que conecta directamente el Centro de Lima con Plaza Bolognesi, Av. 28 de Julio, Jesús María, Pueblo Libre, Magdalena y San Miguel.
            </p>
          </div>
        </div>

        {/* Interactive Location Map Box */}
        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Navigation className="w-5 h-5 text-emerald-400" />
                Coordenadas del Terreno de 3,000 m²
              </h3>
              <p className="text-xs text-slate-400">
                Av. Brasil 542, Breña, Lima - Perú • Ref: Frente a paradero principal
              </p>
            </div>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2.5 rounded-xl text-xs transition-all shadow-md shrink-0"
            >
              <Navigation className="w-4 h-4" />
              Abrir en Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Location Map Preview Graphic */}
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 p-6 text-center space-y-4">
            <div className="max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                📍 Av. Brasil 542, Lima, Perú
              </span>
              <h4 className="text-xl font-extrabold text-white">
                Eco Lima Plaza — Terreno Comercial 3,000 m²
              </h4>
              <p className="text-xs text-slate-300">
                Ubicación privilegiada en zona de altísimo volumen comercial, rodeada de bancos, restaurantes, consultorios médicos, farmacias y galerías tradicionales.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Hospital del Niño</span>
                <strong className="text-emerald-400 font-bold">100 metros</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Colegio Salesiano</span>
                <strong className="text-sky-400 font-bold">50 metros</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Plaza Bolognesi</span>
                <strong className="text-amber-400 font-bold">3 cuadras</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-400 block text-[10px]">Av. 28 de Julio</span>
                <strong className="text-purple-400 font-bold">2 cuadras</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
