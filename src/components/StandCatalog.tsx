import React, { useState, useMemo } from 'react';
import { 
  Store, 
  Search, 
  Filter, 
  ArrowUpDown, 
  CheckCircle2, 
  MessageCircle, 
  Sparkles, 
  Droplets, 
  Zap, 
  Eye, 
  MapPin, 
  DollarSign,
  Maximize2
} from 'lucide-react';
import { Stand, Zone, BusinessCategory, StandStatus } from '../types';
import { ZONES, PROJECT_INFO } from '../data/standsData';

interface StandCatalogProps {
  stands: Stand[];
  onSelectStand: (stand: Stand) => void;
  onOpenReserveWithStand: (stand: Stand) => void;
}

export const StandCatalog: React.FC<StandCatalogProps> = ({
  stands,
  onSelectStand,
  onOpenReserveWithStand,
}) => {
  const [search, setSearch] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('available'); // Default to available for buyers
  const [sortBy, setSortBy] = useState<'number' | 'area' | 'price'>('number');
  const [cornersOnly, setCornersOnly] = useState(false);
  const [waterOnly, setWaterOnly] = useState(false);

  const categories: BusinessCategory[] = [
    'Moda y Calzado',
    'Tecnología y Celulares',
    'Gastronomía y Snacks',
    'Belleza y Barbería',
    'Servicios y Impresiones',
    'Accesorios y Regalos',
    'General',
  ];

  // Filter logic
  const filteredStands = useMemo(() => {
    return stands
      .filter((stand) => {
        const matchesSearch =
          search === '' ||
          stand.id.toLowerCase().includes(search.toLowerCase()) ||
          stand.number.toString().includes(search) ||
          stand.description.toLowerCase().includes(search.toLowerCase());

        const matchesZone = selectedZone === 'all' || stand.zoneId === selectedZone;
        const matchesCategory = selectedCategory === 'all' || stand.recommendedCategory === selectedCategory;
        const matchesStatus = selectedStatus === 'all' || stand.status === selectedStatus;
        const matchesCorner = !cornersOnly || stand.isCorner;
        const matchesWater = !waterOnly || stand.hasWaterPoint;

        return matchesSearch && matchesZone && matchesCategory && matchesStatus && matchesCorner && matchesWater;
      })
      .sort((a, b) => {
        if (sortBy === 'number') return a.number - b.number;
        if (sortBy === 'area') return b.areaM2 - a.areaM2;
        if (sortBy === 'price') return a.priceUSD - b.priceUSD;
        return 0;
      });
  }, [stands, search, selectedZone, selectedCategory, selectedStatus, sortBy, cornersOnly, waterOnly]);

  const getZone = (zoneId: Zone['id']) => ZONES.find((z) => z.id === zoneId);

  return (
    <section id="catalogo" className="py-12 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/80 mb-2">
              <Store className="w-3.5 h-3.5" />
              Catálogo Digital
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Catálogo de Stands Disponibles ($500 USD / Mes)
            </h2>
            <p className="text-slate-400 text-sm max-w-2xl mt-1">
              Filtre por rubro de negocio, ubicación dentro de los 3,000 m² o características especiales para encontrar el espacio ideal.
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400 block">Stands encontrados:</span>
            <span className="text-lg font-extrabold text-emerald-400">
              {filteredStands.length} opciones
            </span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search Input */}
            <div className="relative">
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Buscar Stand</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Ej: A-01, 15, Calzado..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-950 text-white text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Zone Filter */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Zona Comercial</label>
              <select
                value={selectedZone}
                onChange={(e) => setSelectedZone(e.target.value)}
                className="w-full bg-slate-950 text-white text-xs px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">Todas las Zonas (A, B, C, D, E)</option>
                {ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Rubro / Category Filter */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Rubro Sugerido</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-950 text-white text-xs px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              >
                <option value="all">Todos los Rubros</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">Estado de Alquiler</label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full bg-slate-950 text-white text-xs px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              >
                <option value="available">Solo Disponibles ($500/mes)</option>
                <option value="reserved">Reservados</option>
                <option value="occupied">Ocupados</option>
                <option value="all">Todos (100 Stands)</option>
              </select>
            </div>
          </div>

          {/* Additional Quick Switches */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={cornersOnly}
                  onChange={(e) => setCornersOnly(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-emerald-500 focus:ring-emerald-500"
                />
                <span>Solo Esquinas / Doble Frente</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={waterOnly}
                  onChange={(e) => setWaterOnly(e.target.checked)}
                  className="rounded border-slate-800 bg-slate-950 text-emerald-500 focus:ring-emerald-500"
                />
                <span>Punto de Agua / Gastronomía</span>
              </label>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-400">Ordenar por:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-950 text-white text-xs px-2.5 py-1 rounded-lg border border-slate-800"
              >
                <option value="number">N° de Stand (1 - 100)</option>
                <option value="area">Mayor Área (m²)</option>
                <option value="price font-bold">Precio ($500 USD)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stand Grid */}
        {filteredStands.length === 0 ? (
          <div className="text-center py-12 bg-slate-900 rounded-2xl border border-slate-800 p-8 space-y-3">
            <Store className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">No se encontraron stands con los filtros seleccionados</h3>
            <p className="text-xs text-slate-400">Pruebe ajustando la búsqueda o seleccionando "Todos los estados".</p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedZone('all');
                setSelectedCategory('all');
                setSelectedStatus('all');
                setCornersOnly(false);
                setWaterOnly(false);
              }}
              className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-bold"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredStands.map((stand) => {
              const zone = getZone(stand.zoneId);
              const isAvailable = stand.status === 'available';
              const isReserved = stand.status === 'reserved';

              const waMessage = encodeURIComponent(
                `Hola Eco Lima Plaza, deseo reservar el Stand N° ${stand.id} (${stand.areaM2} m² - ${zone?.name}) por $500 USD/mes en Av. Brasil 542.`
              );
              const waLink = `https://wa.me/${PROJECT_INFO.whatsappNumber}?text=${waMessage}`;

              return (
                <div
                  key={stand.id}
                  className="bg-slate-900/90 rounded-2xl border border-slate-800/90 hover:border-emerald-500/50 transition-all flex flex-col justify-between p-5 group hover:shadow-2xl hover:shadow-emerald-950/40 hover:-translate-y-1 duration-200"
                >
                  <div className="space-y-3">
                    {/* Header Code & Status */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-extrabold text-white tracking-tight">
                          Stand {stand.id}
                        </span>
                        {stand.isCorner && (
                          <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-md">
                            Esquina
                          </span>
                        )}
                      </div>

                      <span
                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                          isAvailable
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                            : isReserved
                            ? 'bg-amber-950 text-amber-300 border-amber-800'
                            : 'bg-rose-950 text-rose-300 border-rose-800'
                        }`}
                      >
                        {isAvailable ? 'Disponible' : isReserved ? 'Reservado' : 'Ocupado'}
                      </span>
                    </div>

                    {/* Zone Badge */}
                    <div className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: zone?.color }}
                      ></span>
                      <span className="truncate">{zone?.name}</span>
                    </div>

                    {/* Dimensions & Specs Grid */}
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block">Área Comercial</span>
                        <span className="font-extrabold text-white">{stand.areaM2} m²</span>
                        <span className="text-[10px] text-slate-400 block">({stand.widthM}m x {stand.depthM}m)</span>
                      </div>

                      <div>
                        <span className="text-[10px] text-slate-400 block">Alquiler Mensual</span>
                        <span className="font-extrabold text-emerald-400 text-sm">$500 USD</span>
                        <span className="text-[10px] text-slate-400 block">Término 1x1</span>
                      </div>
                    </div>

                    {/* Category & Attributes */}
                    <div className="space-y-1.5 text-xs">
                      <div className="text-slate-300 text-[11px] font-medium">
                        <strong className="text-slate-400">Rubro Sugerido:</strong> {stand.recommendedCategory}
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {stand.hasWaterPoint && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-sky-950 text-sky-300 border border-sky-800 px-2 py-0.5 rounded">
                            <Droplets className="w-3 h-3 text-sky-400" /> Agua/Desagüe
                          </span>
                        )}
                        {stand.hasHighPower && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded">
                            <Zap className="w-3 h-3 text-amber-400" /> Trifásica
                          </span>
                        )}
                        {stand.hasAvenueView && (
                          <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
                            <Eye className="w-3 h-3 text-emerald-400" /> Vista Av. Brasil
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 mt-3 border-t border-slate-800 space-y-2">
                    {isAvailable ? (
                      <>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs shadow-lg shadow-emerald-950/40 transition-all"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Reservar $500 por WhatsApp
                        </a>

                        <button
                          onClick={() => onSelectStand(stand)}
                          className="w-full bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          Ver Detalle Técnico
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => onSelectStand(stand)}
                        className="w-full bg-slate-950 text-slate-400 border border-slate-800 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1"
                      >
                        Ver Información ({stand.status === 'reserved' ? 'Reservado' : 'Ocupado'})
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
