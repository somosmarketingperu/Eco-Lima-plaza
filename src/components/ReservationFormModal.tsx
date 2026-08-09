import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2, 
  Store, 
  ShieldCheck, 
  User, 
  Phone, 
  FileText, 
  Calendar, 
  Briefcase
} from 'lucide-react';
import { Stand, BusinessCategory, ReservationData } from '../types';
import { PROJECT_INFO } from '../data/standsData';

interface ReservationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedStand: Stand | null;
  availableStands: Stand[];
  onSubmitReservation: (reservation: ReservationData) => void;
}

export const ReservationFormModal: React.FC<ReservationFormModalProps> = ({
  isOpen,
  onClose,
  selectedStand,
  availableStands,
  onSubmitReservation,
}) => {
  if (!isOpen) return null;

  const initialStandId = selectedStand ? selectedStand.id : availableStands[0]?.id || 'A-01';

  const [standId, setStandId] = useState<string>(initialStandId);
  const [fullName, setFullName] = useState<string>('');
  const [documentType, setDocumentType] = useState<'DNI' | 'RUC'>('DNI');
  const [documentNumber, setDocumentNumber] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');
  const [businessCategory, setBusinessCategory] = useState<BusinessCategory>('Moda y Calzado');
  const [contractTermMonths, setContractTermMonths] = useState<number>(12);
  const [intendedStartDate, setIntendedStartDate] = useState<string>('Inmediato');
  const [comments, setComments] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const activeStand = availableStands.find((s) => s.id === standId) || selectedStand;

  const categories: BusinessCategory[] = [
    'Moda y Calzado',
    'Tecnología y Celulares',
    'Gastronomía y Snacks',
    'Belleza y Barbería',
    'Servicios y Impresiones',
    'Accesorios y Regalos',
    'General',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const reservationData: ReservationData = {
      standId,
      fullName,
      documentType,
      documentNumber,
      phone,
      email,
      businessName,
      businessCategory,
      intendedStartDate,
      contractTermMonths,
      comments,
      createdAt: new Date().toISOString(),
    };

    onSubmitReservation(reservationData);
    setSubmitted(true);

    // Format WhatsApp message
    const messageText = `Hola *Eco Lima Plaza*, deseo solicitar la reserva rápida para alquiler de stand:

📌 *DATO DEL STAND:*
- Stand N°: *${standId}*
- Alquiler Mensual: *$500 USD*
- Condición: *1 mes garantía + 1 mes adelanto ($1,000 USD)*

👤 *DATOS DEL TITULAR:*
- Nombre: ${fullName}
- ${documentType}: ${documentNumber}
- Teléfono: ${phone}
- Email: ${email || 'No especificado'}

🏬 *DATOS DEL NEGOCIO:*
- Marca/Negocio: ${businessName || 'Por definir'}
- Rubro: ${businessCategory}
- Duración contrato: ${contractTermMonths} meses
- Inicio deseado: ${intendedStartDate}

${comments ? `💬 *Comentario:* ${comments}` : ''}

Por favor coordinar la firma del contrato y el pago inicial del alquiler. Gracias.`;

    const waUrl = `https://wa.me/${PROJECT_INFO.whatsappNumber}?text=${encodeURIComponent(messageText)}`;
    
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full border border-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Reserva Directa
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            Formulario de Reserva Rápida
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Complete sus datos para apartar su Stand en <strong className="text-emerald-400">Eco Lima Plaza</strong> (Av. Brasil 542). Directo a WhatsApp.
          </p>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-white">¡Solicitud de Reserva Generada!</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Se ha abierto la ventana de WhatsApp para coordinar la firma del contrato y el pago inicial ($1,000 USD = 1 mes adelanto + 1 mes garantía).
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold text-xs"
              >
                Entendido / Cerrar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs text-slate-200">
            {/* Stand Selection Dropdown */}
            <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 space-y-2">
              <label className="block text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <Store className="w-4 h-4" />
                Seleccione el Stand a Reservar ($500 USD / mes)
              </label>
              <select
                value={standId}
                onChange={(e) => setStandId(e.target.value)}
                required
                className="w-full bg-slate-900 text-white text-xs px-3 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              >
                {availableStands.map((s) => (
                  <option key={s.id} value={s.id}>
                    Stand {s.id} — {s.areaM2} m² (${s.priceUSD} USD/mes) - {s.recommendedCategory}
                  </option>
                ))}
              </select>
              {activeStand && (
                <div className="flex justify-between text-[11px] text-slate-400 pt-1">
                  <span>Medidas: {activeStand.widthM}m x {activeStand.depthM}m ({activeStand.areaM2} m²)</span>
                  <span className="text-emerald-400 font-bold">Precio: $500 USD/mes</span>
                </div>
              )}
            </div>

            {/* Applicant Personal Info */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                Datos del Titular o Arrendatario
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Carlos Mendoza"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Tipo</label>
                    <select
                      value={documentType}
                      onChange={(e) => setDocumentType(e.target.value as any)}
                      className="w-full bg-slate-950 text-white text-xs px-2 py-2 rounded-xl border border-slate-800"
                    >
                      <option value="DNI">DNI</option>
                      <option value="RUC">RUC</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Número Doc. *</label>
                    <input
                      type="text"
                      required
                      placeholder="Doc N°"
                      value={documentNumber}
                      onChange={(e) => setDocumentNumber(e.target.value)}
                      className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Teléfono WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="Ej. 987654321"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    placeholder="ejemplo@correo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>

            {/* Commercial Project Info */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                Detalles del Negocio o Marca
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Marca o Nombre Comercial</label>
                  <input
                    type="text"
                    placeholder="Ej. Moda Urbana / Tech Store"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Rubro Principal</label>
                  <select
                    value={businessCategory}
                    onChange={(e) => setBusinessCategory(e.target.value as any)}
                    className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Plazo de Contrato</label>
                  <select
                    value={contractTermMonths}
                    onChange={(e) => setContractTermMonths(Number(e.target.value))}
                    className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800"
                  >
                    <option value={6}>6 Meses (Renovable)</option>
                    <option value={12}>12 Meses (Recomendado)</option>
                    <option value={24}>24 Meses (Tarifa fija protegida)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">Fecha Deseada de Inicio</label>
                  <select
                    value={intendedStartDate}
                    onChange={(e) => setIntendedStartDate(e.target.value)}
                    className="w-full bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800"
                  >
                    <option value="Inmediato">Inmediato (Apertura)</option>
                    <option value="En 15 días">En los próximos 15 días</option>
                    <option value="El próximo mes">Próximo mes</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Comentarios o Requerimientos Especiales</label>
                <textarea
                  rows={2}
                  placeholder="Ej. Requiero punto de agua adicional o toma trifásica..."
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-emerald-500"
                ></textarea>
              </div>
            </div>

            {/* Terms Summary */}
            <div className="bg-emerald-950/30 p-3 rounded-xl border border-emerald-800/40 text-[11px] text-slate-300 space-y-1">
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Resumen de Reserva:
              </span>
              <p>
                Reserva de <strong>Stand N° {standId}</strong> por <strong>$500 USD / mes</strong>. Mantenimiento y seguridad 24/7 incluidos. Firma de contrato en Av. Brasil 542.
              </p>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white py-3 rounded-xl font-bold text-xs shadow-xl shadow-emerald-950/60 transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              Enviar Reserva y Coordinar Contrato por WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
