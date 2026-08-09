import React, { useState, useMemo } from 'react';
import { 
  Grid3X3, 
  Search, 
  Filter, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Lock, 
  Sparkles, 
  Utensils, 
  ShoppingBag, 
  Zap, 
  Compass,
  Info,
  Maximize2,
  Minimize2,
  ChevronRight
} from 'lucide-react';
import { Stand, Zone, StandStatus, ZoneId } from '../types';
import { ZONES } from '../data/standsData';

interface InteractiveMapProps {
  stands: Stand[];
  onSelectStand: (stand: Stand) => void;
  onOpenReserveWithStand: (stand: Stand) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  stands,
  onSelectStand,
  onOpenReserveWithStand,
}) => {
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'architectural' | 'compact'>('architectural');
  const [hoveredStand, setHoveredStand] = useState<Stand | null>(null);
  const [activeSelectedStand, setActiveSelectedStand] = useState<Stand | null>(stands[0] || null);

  // Stats calculation
  const stats = useMemo(() => {
    const total = stands.length;
    const available = stands.filter(s => s.status === 'available').length;
    const reserved = stands.filter(s => s.status === 'reserved').length;
    const occupied = stands.filter(s => s.status === 'occupied').length;
    return { total, available, reserved, occupied };
  }, [stands]);

  // Filtered stands
  const filteredStands = useMemo(() => {
    return stands.filter((stand) => {
      const matchesZone = selectedZoneFilter === 'all' || stand.zoneId === selectedZoneFilter;
      const matchesStatus = selectedStatusFilter === 'all' || stand.status === selectedStatusFilter;
      const matchesSearch =
        searchQuery === '' ||
        stand.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stand.number.toString().includes(searchQuery) ||
        stand.description.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesZone && matchesStatus && matchesSearch;
    });
  }, [stands, selectedZoneFilter, selectedStatusFilter, searchQuery]);

  const handleStandClick = (stand: Stand) => {
    setActiveSelectedStand(stand);
    onSelectStand(stand);
  };

  // Group stands by Zone for Architectural Section view
  const standsByZone = useMemo(() => {
    const map: Record<ZoneId, Stand[]> = {
      'zona-a': [],
      'zona-b': [],
      'zona-c': [],
      'zona-d': [],
      'zona-e': [],
    };
    filteredStands.forEach((stand) => {
      if (map[stand.zoneId]) {
        map[stand.zoneId].push(stand);
      }
    });
    return map;
  }, [filteredStands]);

  const getStatusBadge = (status: StandStatus) => {
    switch (status) {
      case 'available':
        return {
          bg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30',
          indicator: 'bg-emerald-400',
          text: 'Disponible',
          priceText: '$500/mes',
        };
      case 'reserved':
        return {
          bg: 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30',
          indicator: 'bg-amber-400',
          text: 'Reservado',
          priceText: 'En proceso',
        };
      case 'occupied':
        return {
          bg: 'bg-rose-500/20 text-rose-300 border-rose-500/40 opacity-75',
          indicator: 'bg-rose-500',
          text: 'Ocupado',
          priceText: 'Ocupado',
        };
    }
  };

  return (
    <section id="plano" className="py-12 bg-slate-900 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/80 mb-2">
              <Compass className="w-3.5 h-3.5" />
              Plano de Distribución 3,000 m²
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Plano Interactivo de 100 Stands
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mt-1">
              Seleccione cualquier stand para consultar dimensiones, características y enviar su{' '}
              <strong className="text-emerald-400">reserva directa a WhatsApp</strong> por $500 USD al mes.
            </p>
          </div>

          {/* Real-time Status Counters */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
            <div className="px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-800 text-xs font-bold text-emerald-300 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              Disponibles: {stats.available}
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-amber-950/80 border border-amber-800 text-xs font-bold text-amber-300 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
              Reservados: {stats.reserved}
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-rose-950/80 border border-rose-800 text-xs font-bold text-rose-300 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              Ocupados: {stats.occupied}
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-slate-950/90 p-4 sm:p-5 rounded-2xl border border-slate-800/80 space-y-4 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Input */}
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por N° de stand (ej: A-01, 12, Stand...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 text-white text-xs pl-10 pr-8 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs hover:text-white"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Zone Filter Buttons */}
            <div className="md:col-span-5 flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedZoneFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedZoneFilter === 'all'
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                }`}
              >
                Todas Zonas
              </button>
              {ZONES.map((z) => (
                <button
                  key={z.id}
                  onClick={() => setSelectedZoneFilter(z.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 border ${
                    selectedZoneFilter === z.id
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-950/50'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border-slate-800'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shadow-sm"
                    style={{ backgroundColor: z.color }}
                  ></span>
                  {z.code}
                </button>
              ))}
            </div>

            {/* Status Filter Dropdown */}
            <div className="md:col-span-3 flex items-center gap-2 justify-end">
              <span className="text-xs text-slate-400 font-medium hidden sm:inline">Estado:</span>
              <select
                value={selectedStatusFilter}
                onChange={(e) => setSelectedStatusFilter(e.target.value)}
                className="bg-slate-900 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500 font-medium cursor-pointer"
              >
                <option value="all">Todos los estados</option>
                <option value="available">Solo Disponibles ($500/mes)</option>
                <option value="reserved">Solo Reservados</option>
                <option value="occupied">Solo Ocupados</option>
              </select>

              <button
                onClick={() => setViewMode(viewMode === 'architectural' ? 'compact' : 'architectural')}
                className="p-2 bg-slate-900 text-slate-300 hover:text-white rounded-xl border border-slate-800 text-xs flex items-center gap-1 hover:border-slate-700 transition-all"
                title="Cambiar Vista"
              >
                {viewMode === 'architectural' ? <Maximize2 className="w-4 h-4 text-emerald-400" /> : <Grid3X3 className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>
          </div>
        </div>

        {/* Master Plan Schematic Container */}
        <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 border border-slate-800 space-y-6 shadow-2xl relative overflow-hidden">
          {/* Avenue Entrance Marker Header */}
          <div className="relative bg-gradient-to-r from-emerald-900/60 via-slate-900 to-emerald-900/60 p-4 rounded-xl border border-emerald-500/40 text-center space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300 tracking-wider uppercase">
              <MapPin className="w-4 h-4 text-emerald-400" />
              FACHADA & INGRESO PRINCIPAL — AV. BRASIL 542
            </div>
            <p className="text-slate-300 text-xs">
              Zona de máximo tráfico vehicular y peatonal • A 1 cuadra del Hospital del Niño
            </p>
          </div>

          {/* Architectural Layout view: Rendered Zone by Zone */}
          {ZONES.map((zone) => {
            const zoneStands = standsByZone[zone.id] || [];
            if (zoneStands.length === 0 && selectedZoneFilter !== 'all' && selectedZoneFilter !== zone.id) {
              return null;
            }

            return (
              <div key={zone.id} className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
                {/* Zone Label & Tech Specs Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full"
                      style={{ backgroundColor: zone.color }}
                    ></span>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      {zone.name}
                      <span className="text-xs font-normal text-slate-400">
                        ({zoneStands.length} stands en esta vista)
                      </span>
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
                    <span className="bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
                      Tránsito: <strong className="text-emerald-400">{zone.trafficLevel}</strong>
                    </span>
                    <span className="bg-slate-950 px-2.5 py-0.5 rounded border border-slate-800">
                      Rubro ideal: {zone.recommendedRubros.join(', ')}
                    </span>
                  </div>
                </div>

                {/* Grid of Stand Box Units */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-2">
                  {zoneStands.map((stand) => {
                    const badge = getStatusBadge(stand.status);
                    const isAvailable = stand.status === 'available';

                    return (
                      <div
                        key={stand.id}
                        onMouseEnter={() => setHoveredStand(stand)}
                        onMouseLeave={() => setHoveredStand(null)}
                        onClick={() => handleStandClick(stand)}
                        className={`relative p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${badge.bg} ${
                          activeSelectedStand?.id === stand.id
                            ? 'ring-2 ring-emerald-400 scale-[1.05] z-20 shadow-xl shadow-emerald-950/60'
                            : hoveredStand?.id === stand.id
                            ? 'ring-2 ring-emerald-400/80 scale-[1.03] z-10 shadow-lg'
                            : ''
                        }`}
                      >
                        {/* Stand Number Code */}
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-xs text-white tracking-tight">
                            {stand.id}
                          </span>
                          <span className={`w-2 h-2 rounded-full ${badge.indicator}`}></span>
                        </div>

                        {/* Dimensions */}
                        <div className="my-1.5 text-[10px] text-slate-300 font-medium leading-tight">
                          <div>{stand.areaM2} m² ({stand.widthM}x{stand.depthM}m)</div>
                          {stand.isCorner && (
                            <span className="text-[9px] text-amber-300 font-bold">Esquina</span>
                          )}
                          {stand.hasWaterPoint && (
                            <span className="text-[9px] text-sky-300 font-bold ml-1">Agua</span>
                          )}
                        </div>

                        {/* Price & Action */}
                        <div className="pt-1 border-t border-slate-800/40 flex items-center justify-between text-[10px]">
                          <span className="font-bold text-emerald-300">
                            ${stand.priceUSD}
                          </span>
                          <span className="text-[9px] opacity-80 underline">
                            {isAvailable ? 'Ver' : badge.text}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Active Selected Stand Spotlight Card */}
          {activeSelectedStand && (
            <div className="bg-gradient-to-r from-slate-900 via-emerald-950/50 to-slate-900 p-4 sm:p-5 rounded-2xl border border-emerald-500/50 shadow-2xl space-y-3">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-black uppercase bg-emerald-500 text-slate-950 px-2.5 py-0.5 rounded-full tracking-wider">
                      Stand Seleccionado
                    </span>
                    <span className="text-xs font-bold text-emerald-300 bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-800">
                      {ZONES.find((z) => z.id === activeSelectedStand.zoneId)?.name}
                    </span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        activeSelectedStand.status === 'available'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : activeSelectedStand.status === 'reserved'
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-rose-950 text-rose-300 border border-rose-800'
                      }`}
                    >
                      {activeSelectedStand.status === 'available'
                        ? 'Disponible para Alquiler'
                        : activeSelectedStand.status === 'reserved'
                        ? 'Reservado'
                        : 'Ocupado'}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                    Stand N° {activeSelectedStand.id}
                    <span className="text-sm font-semibold text-emerald-400">
                      ({activeSelectedStand.areaM2} m² • {activeSelectedStand.widthM}m x {activeSelectedStand.depthM}m)
                    </span>
                  </h3>
                  <p className="text-xs text-slate-300 max-w-2xl">
                    {activeSelectedStand.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div className="text-right pr-3 border-r border-slate-800 hidden sm:block">
                    <span className="text-[10px] text-slate-400 font-medium block">Alquiler Mensual</span>
                    <span className="text-xl font-black text-emerald-400">${activeSelectedStand.priceUSD} USD</span>
                  </div>

                  {activeSelectedStand.status === 'available' ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOpenReserveWithStand(activeSelectedStand)}
                        className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-2.5 rounded-xl text-xs font-black shadow-lg shadow-emerald-950/60 transition-all flex items-center gap-1.5"
                      >
                        <Sparkles className="w-4 h-4 text-slate-950" />
                        Reservar Stand
                      </button>
                      <button
                        onClick={() => onSelectStand(activeSelectedStand)}
                        className="bg-slate-800 hover:bg-slate-700 text-white px-3.5 py-2.5 rounded-xl text-xs font-bold border border-slate-700 transition-all flex items-center gap-1"
                      >
                        <Info className="w-4 h-4 text-emerald-400" />
                        Ver Ficha Completa
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onSelectStand(activeSelectedStand)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-700 transition-all"
                    >
                      Ver Detalle del Stand
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Map Footer Legend */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-semibold text-slate-300">Leyenda:</span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-500"></span>
                Disponible ($500 USD / mes)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-amber-500"></span>
                Reservado
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-500"></span>
                Ocupado
              </span>
            </div>

            <div className="text-right">
              <span className="text-emerald-400 font-bold">✓ Condición de Alquiler:</span> 1 mes de garantía + 1 mes de adelanto.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
