import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Menu, 
  X, 
  Store, 
  Calculator, 
  Grid3X3, 
  MessageCircle,
  Clock,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { PROJECT_INFO } from '../data/standsData';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenQuickReserve: () => void;
  availableCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  setActiveSection,
  onOpenQuickReserve,
  availableCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'El Proyecto', icon: Building2 },
    { id: 'plano', label: 'Plano Interactivo (100 Stands)', icon: Grid3X3 },
    { id: 'catalogo', label: 'Catálogo Digital', icon: Store },
    { id: 'ubicacion', label: 'Ubicación & Entorno', icon: MapPin },
    { id: 'calculadora', label: 'Calculadora ROI', icon: Calculator },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappUrl = `https://wa.me/${PROJECT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hola Eco Lima Plaza, quisiera información sobre el alquiler de stands comerciales de 3,000 m2 en Av. Brasil 542.'
  )}`;

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 text-slate-100 shadow-xl transition-all">
      {/* Top Bar - Corporate Info */}
      <div className="hidden lg:block bg-slate-950/90 text-slate-400 text-xs py-2 px-4 border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <strong className="text-white font-semibold">Av. Brasil 542</strong>, Breña / Lima (A 1 cdra. del Hospital del Niño)
            </span>
            <span className="flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {PROJECT_INFO.officeHours}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/90 text-emerald-300 border border-emerald-700/60 font-semibold text-[11px] tracking-wide">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              Inversión de $200,000 USD
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${PROJECT_INFO.whatsappNumber}`}
              className="flex items-center gap-1.5 text-slate-300 hover:text-emerald-400 transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              {PROJECT_INFO.whatsappDisplay}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold transition-colors bg-emerald-950/50 px-2.5 py-0.5 rounded-lg border border-emerald-800/40"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              WhatsApp Oficial
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => handleNavClick('inicio')}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-700 p-0.5 shadow-md shadow-emerald-950/50 group-hover:scale-105 transition-all">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
              <Building2 className="w-5 h-5 text-emerald-400 group-hover:rotate-6 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                ECO LIMA<span className="text-emerald-400"> PLAZA</span>
              </span>
              <span className="hidden sm:inline-block text-[10px] uppercase tracking-wider font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                Alquiler
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              3,000 m² | 100 Stands en Av. Brasil 542
            </p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 shadow-inner">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/40'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="text-right">
            <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wider">Disponibilidad</span>
            <span className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              {availableCount} de 100 Libres
            </span>
          </div>

          <button
            onClick={onOpenQuickReserve}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-4 py-2.5 rounded-xl text-xs font-extrabold shadow-lg shadow-emerald-950/50 hover:shadow-emerald-600/30 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            Reserva Rápida
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenQuickReserve}
            className="bg-emerald-600 text-white p-2 rounded-lg text-xs font-bold flex items-center gap-1"
          >
            <Sparkles className="w-4 h-4" />
            Reservar
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white bg-slate-800 rounded-lg border border-slate-700"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-3 animate-in slide-in-from-top duration-200">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-300 font-medium">Stands Disponibles:</span>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
              {availableCount} de 100 disponibles
            </span>
          </div>

          <div className="grid grid-cols-1 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-2.5 rounded-xl font-bold text-xs shadow"
            >
              <MessageCircle className="w-4 h-4" />
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
