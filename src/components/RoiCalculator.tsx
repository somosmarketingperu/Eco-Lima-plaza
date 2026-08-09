import React, { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  CheckCircle2, 
  HelpCircle, 
  Zap, 
  Target,
  Sparkles
} from 'lucide-react';

export const RoiCalculator: React.FC = () => {
  const [ticketPriceUSD, setTicketPriceUSD] = useState<number>(20); // Average sale price $20 USD
  const [marginPercent, setMarginPercent] = useState<number>(50); // 50% profit margin

  const monthlyRentUSD = 500;
  const daysInMonth = 30;

  // Profit per sale
  const profitPerSaleUSD = ticketPriceUSD * (marginPercent / 100);

  // Sales needed to cover rent
  const totalSalesNeededMonth = profitPerSaleUSD > 0 ? Math.ceil(monthlyRentUSD / profitPerSaleUSD) : 0;
  const dailySalesNeeded = Math.ceil(totalSalesNeededMonth / daysInMonth);

  return (
    <section id="calculadora" className="py-12 bg-slate-950 text-slate-100 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/80">
            <Calculator className="w-3.5 h-3.5" />
            Calculadora de Rentabilidad
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            ¿Cuántas ventas diarias necesitas para pagar tu alquiler?
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm">
            Descubra lo fácil que es cubrir el alquiler mensual de <strong className="text-emerald-400">$500 USD</strong> en un centro comercial con más de 40,000 transeúntes diarios en Av. Brasil 542.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-2xl">
          {/* Inputs Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-white mb-2">
                  <span>Precio Promedio de tu Producto / Servicio:</span>
                  <span className="text-emerald-400 text-sm font-extrabold">${ticketPriceUSD} USD</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={200}
                  step={5}
                  value={ticketPriceUSD}
                  onChange={(e) => setTicketPriceUSD(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-950 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400 pt-1">
                  <span>$5 USD (Accesorios/Snacks)</span>
                  <span>$200 USD (Electrónica/Calzado)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-white mb-2">
                  <span>Margen de Ganancia Bruta (%):</span>
                  <span className="text-emerald-400 text-sm font-extrabold">{marginPercent}%</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={80}
                  step={5}
                  value={marginPercent}
                  onChange={(e) => setMarginPercent(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-950 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-400 pt-1">
                  <span>20% (Servicios)</span>
                  <span>80% (Bebidas/Moda)</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-xs text-slate-300">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Target className="w-4 h-4 text-emerald-400" />
                Ganancia por Venta:
              </span>
              <p>
                Por cada venta de <strong className="text-white">${ticketPriceUSD} USD</strong> con margen del {marginPercent}%, obtienes <strong className="text-emerald-400">${profitPerSaleUSD.toFixed(2)} USD de utilidad neta</strong>.
              </p>
            </div>
          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-6 bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

            <div className="text-center space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Meta diaria estimada
              </span>
              <div className="text-4xl sm:text-5xl font-black text-white flex items-center justify-center gap-2">
                <span className="text-emerald-400">{dailySalesNeeded}</span>
                <span className="text-base font-bold text-slate-300">ventas / día</span>
              </div>
              <p className="text-xs text-slate-400">
                Solo {totalSalesNeededMonth} ventas en todo el mes pagan el alquiler de $500 USD.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-2">
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Alquiler Fijo Mensual</span>
                <strong className="text-emerald-400 text-base font-bold">$500 USD</strong>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Tránsito Peatonal Diario</span>
                <strong className="text-white text-base font-bold">+40,000 pers.</strong>
              </div>
            </div>

            <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-800/80 text-xs text-emerald-300 space-y-1">
              <span className="font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Conclusión Comercial:
              </span>
              <p className="text-[11px] text-slate-200">
                Con más de 40,000 personas transitando diariamente por la Av. Brasil frente al proyecto, lograr solo <strong className="text-white">{dailySalesNeeded} venta(s) al día</strong> representa una tasa de conversión de menos del 0.01% del flujo peatonal.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
