import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Settings, 
  X, 
  CheckCircle2, 
  RotateCcw, 
  Download, 
  Layers, 
  Store,
  UserCheck
} from 'lucide-react';
import { Stand, StandStatus, ReservationData } from '../types';

interface AdminControlsProps {
  stands: Stand[];
  onUpdateStandStatus: (standId: string, status: StandStatus) => void;
  reservations: ReservationData[];
  onResetStands: () => void;
}

export const AdminControls: React.FC<AdminControlsProps> = ({
  stands,
  onUpdateStandStatus,
  reservations,
  onResetStands,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [adminSearch, setAdminSearch] = useState('');

  const filteredStands = stands.filter(s => 
    s.id.toLowerCase().includes(adminSearch.toLowerCase()) || 
    s.number.toString().includes(adminSearch)
  );

  const exportToCSV = () => {
    if (reservations.length === 0) {
      alert('No hay reservas registradas en esta sesión para exportar.');
      return;
    }

    const headers = ['Stand ID', 'Titular', 'Documento', 'Teléfono', 'Email', 'Negocio', 'Rubro', 'Fecha'];
    const rows = reservations.map(r => [
      r.standId,
      `"${r.fullName}"`,
      `"${r.documentType}: ${r.documentNumber}"`,
      `"${r.phone}"`,
      `"${r.email}"`,
      `"${r.businessName}"`,
      `"${r.businessCategory}"`,
      r.createdAt
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `reservas_eco_lima_plaza_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Floating Manager Badge */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 z-40 bg-slate-900 border border-slate-700 text-slate-300 hover:text-white px-3.5 py-2 rounded-full shadow-2xl flex items-center gap-2 text-xs font-semibold backdrop-blur-md hover:bg-slate-800 transition-all"
      >
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        Panel Admin / Ventas ({reservations.length} reservas)
      </button>

      {/* Admin Panel Drawer Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-xl bg-slate-900 border-l border-slate-800 text-white h-full overflow-y-auto p-6 space-y-6 shadow-2xl relative">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="font-extrabold text-lg text-white">Gestor de Inventario Commercial</h3>
                  <p className="text-xs text-slate-400">Eco Lima Plaza — Simulación de Ventas</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 bg-slate-800 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Session Stats */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Total Stands</span>
                <strong className="text-white text-base">{stands.length}</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Reservas Sesión</span>
                <strong className="text-emerald-400 text-base">{reservations.length}</strong>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Disponibles</span>
                <strong className="text-sky-400 text-base">{stands.filter(s => s.status === 'available').length}</strong>
              </div>
            </div>

            {/* Session Reservations Log */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4" />
                  Reservas Recientes en la Web
                </h4>

                <button
                  onClick={exportToCSV}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 border border-slate-700"
                >
                  <Download className="w-3 h-3" /> Exportar CSV
                </button>
              </div>

              {reservations.length === 0 ? (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-400 text-center">
                  Aún no se han enviado solicitudes de reserva en esta sesión.
                </div>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {reservations.map((r, idx) => (
                    <div key={idx} className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                      <div className="flex justify-between font-bold">
                        <span className="text-emerald-400">Stand {r.standId}</span>
                        <span className="text-slate-400 text-[10px]">{new Date(r.createdAt).toLocaleTimeString()}</span>
                      </div>
                      <div className="text-white font-medium">{r.fullName} ({r.documentType}: {r.documentNumber})</div>
                      <div className="text-slate-400 text-[11px]">Tel: {r.phone} • {r.businessCategory}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Toggle Stand Status */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Store className="w-4 h-4 text-emerald-400" />
                  Cambiar Estado Manualmente
                </h4>

                <button
                  onClick={onResetStands}
                  className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 underline"
                >
                  <RotateCcw className="w-3 h-3" /> Restaurar Predeterminado
                </button>
              </div>

              <input
                type="text"
                placeholder="Filtrar por N° de stand..."
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800"
              />

              <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1 text-xs">
                {filteredStands.slice(0, 30).map((stand) => (
                  <div key={stand.id} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white">Stand {stand.id}</span>
                      <span className="text-slate-400 text-[10px] ml-2">({stand.areaM2} m²)</span>
                    </div>

                    <div className="flex gap-1">
                      <button
                        onClick={() => onUpdateStandStatus(stand.id, 'available')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          stand.status === 'available' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        Libre
                      </button>
                      <button
                        onClick={() => onUpdateStandStatus(stand.id, 'reserved')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          stand.status === 'reserved' ? 'bg-amber-600 text-white' : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        Reservado
                      </button>
                      <button
                        onClick={() => onUpdateStandStatus(stand.id, 'occupied')}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          stand.status === 'occupied' ? 'bg-rose-600 text-white' : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        Ocupado
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
