import React from 'react';
import { 
  X, 
  CheckCircle2, 
  MessageCircle, 
  Sparkles, 
  MapPin, 
  ShieldCheck, 
  Zap, 
  Droplets, 
  Eye, 
  Store, 
  DollarSign, 
  Calendar, 
  FileText,
  Clock,
  Building2
} from 'lucide-react';
import { Stand } from '../types';
import { ZONES, PROJECT_INFO } from '../data/standsData';

interface StandDetailModalProps {
  stand: Stand | null;
  onClose: () => void;
  onOpenReserveForm: (stand: Stand) => void;
}

export const StandDetailModal: React.FC<StandDetailModalProps> = ({
  stand,
  onClose,
  onOpenReserveForm,
}) => {
  if (!stand) return null;

  const zone = ZONES.find((z) => z.id === stand.zoneId);
  const isAvailable = stand.status === 'available';

  const waMessage = encodeURIComponent(
    `Hola Eco Lima Plaza, deseo consultar y reservar el Stand Comercial N° ${stand.id} (${stand.areaM2} m² - ${zone?.name}) a $500 USD/mes en Av. Brasil 542.`
  );
  const waLink = `https://wa.me/${PROJECT_INFO.whatsappNumber}?text=${waMessage}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full border border-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="text-xs font-extrabold uppercase bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full">
              {zone?.name}
            </span>
            <span
              className={`text-xs font-bold px-3 py-1 rounded-full border ${
                isAvailable
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                  : stand.status === 'reserved'
                  ? 'bg-amber-950 text-amber-300 border-amber-800'
                  : 'bg-rose-950 text-rose-300 border-rose-800'
              }`}
            >
              {isAvailable ? 'Disponible para Alquiler' : stand.status === 'reserved' ? 'Reservado' : 'Ocupado'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ficha Técnica: Stand Comercial N° {stand.id}
          </h2>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            Eco Lima Plaza — Av. Brasil 542, Breña (3,000 m² total)
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 text-slate-200">
          {/* Main Financial Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Alquiler Mensual</span>
              <span className="text-2xl font-black text-emerald-400">$500 USD</span>
              <span className="text-[10px] text-slate-400 block">S/ 1,850 aprox / mes</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <span className="text-xs text-slate-400 block font-medium">Área & Medidas</span>
              <span className="text-xl font-bold text-white">{stand.areaM2} m²</span>
              <span className="text-[10px] text-slate-400 block">{stand.widthM}m x {stand.depthM}m</span>
            </div>

            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 col-span-2 sm:col-span-1">
              <span className="text-xs text-slate-400 block font-medium">Pago Inicial (1x1)</span>
              <span className="text-xl font-bold text-amber-300">$1,000 USD</span>
              <span className="text-[10px] text-slate-400 block">1 Mes Garantía + 1 Mes Adelanto</span>
            </div>
          </div>

          {/* Stand Description */}
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 space-y-2">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              Descripción del Espacio
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {stand.description}
            </p>
          </div>

          {/* Included Features & Technical Infrastructure */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Infraestructura y Servicios Incluidos
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Mampara de vidrio templado e iluminación LED</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Medidor de energía eléctrica independiente</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Seguridad física 24/7 + Monitoreo CCTV</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Acceso a Internet de Fibra Óptica</span>
              </div>
              {stand.hasWaterPoint && (
                <div className="flex items-center gap-2 bg-sky-950/60 p-2.5 rounded-xl border border-sky-800">
                  <Droplets className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Punto de agua y desagüe con trampa de grasa</span>
                </div>
              )}
              {stand.isCorner && (
                <div className="flex items-center gap-2 bg-amber-950/60 p-2.5 rounded-xl border border-amber-800">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Ubicación de Esquina con Doble Fachada</span>
                </div>
              )}
            </div>
          </div>

          {/* Recommended Business Types */}
          <div className="p-4 bg-emerald-950/40 rounded-2xl border border-emerald-800/60 space-y-1">
            <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
              Rubro Recomendado
            </span>
            <span className="text-sm font-semibold text-white">
              {stand.recommendedCategory}
            </span>
            <p className="text-[11px] text-slate-300">
              Ubicado en {zone?.name}, diseñado para maximizar el flujo constante de compradores.
            </p>
          </div>

          {/* Reservation Action Box */}
          <div className="pt-2 border-t border-slate-800 space-y-3">
            {isAvailable ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs shadow-lg shadow-emerald-950/60 transition-all text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  Reservar en WhatsApp ($500/mes)
                </a>

                <button
                  onClick={() => {
                    onClose();
                    onOpenReserveForm(stand);
                  }}
                  className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl text-xs border border-slate-700 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  Formulario de Reserva Rápida
                </button>
              </div>
            ) : (
              <div className="p-4 bg-slate-950 rounded-xl text-center text-xs text-slate-400">
                Este stand se encuentra actualmente {stand.status === 'reserved' ? 'RESERVADO' : 'OCUPADO'}.
                Puede elegir otro stand libre en el plano.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
