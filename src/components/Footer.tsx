import React from 'react';
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  ExternalLink 
} from 'lucide-react';
import { PROJECT_INFO } from '../data/standsData';

export const Footer: React.FC = () => {
  const whatsappUrl = `https://wa.me/${PROJECT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hola Eco Lima Plaza, solicito información sobre alquiler de stands en Av. Brasil 542.'
  )}`;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company & Project Intro */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <span className="font-extrabold text-lg text-white">
                ECO LIMA<span className="text-emerald-400"> PLAZA</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Proyecto inmobiliario comercial sobre terreno de 3,000 m² con $200,000 USD de inversión. 100 stands acondicionados para alquiler en Av. Brasil 542.
            </p>

            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800">
                <ShieldCheck className="w-3.5 h-3.5" />
                Alquiler $500 USD / mes (1x1)
              </span>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Contacto y Oficina de Alquileres
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{PROJECT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{PROJECT_INFO.whatsappDisplay}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{PROJECT_INFO.emailContact}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{PROJECT_INFO.officeHours}</span>
              </li>
            </ul>
          </div>

          {/* Reference Points */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Referencias Cercanas
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>• A 1 cuadra del Hospital del Niño (INSN)</li>
              <li>• A 1/2 cuadra del Colegio Don Bosco</li>
              <li>• Parroquia María Auxiliadora</li>
              <li>• Frente a paradero de alto tráfico</li>
              <li>• A 3 cuadras de Plaza Bolognesi</li>
            </ul>
          </div>

          {/* Direct WhatsApp Callout */}
          <div className="space-y-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              Atención Directa
            </h4>
            <p className="text-xs text-slate-400">
              Coordine la firma del contrato y pago inicial directamente con nuestros asesores comerciales.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 rounded-xl text-xs transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp de Ventas
            </a>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Eco Lima Plaza S.A.C. Todos los derechos reservados.</p>
          <p className="text-[11px]">
            Inspirado en los estándares de asesoría de Binswanger Perú • Proyecto Av. Brasil 542
          </p>
        </div>
      </div>
    </footer>
  );
};
