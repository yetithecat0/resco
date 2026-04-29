'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

export default function AdminDashboardPage() {
  const [isFeesModalOpen, setIsFeesModalOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <AdminHeader title="Consola de Administración" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
               <span className="text-[10px] font-black text-primary uppercase tracking-widest">Sistemas en Línea</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Análisis Operativo</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Control centralizado de finanzas, mantenimiento y quórum para Res. Esmeralda.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">download</span>
                REPORTES PDF
             </button>
             <button 
              onClick={() => setIsFeesModalOpen(true)}
              className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2"
             >
                <span className="material-symbols-outlined text-lg">add_circle</span>
                GENERAR CUOTAS
             </button>
          </div>
        </div>

        {/* Analytical Grid - High Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
           {/* Metric 1: Collection */}
           <div className="card-lift p-6 md:p-8 !bg-white border-l-4 border-primary">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                    <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                 </div>
                 <span className="text-[10px] font-black text-tertiary-fixed bg-tertiary-fixed/10 px-2 py-1 rounded-md tracking-widest">+12% vs mes ant.</span>
              </div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">Recaudación Total</p>
              <h3 className="text-3xl font-black text-on-surface font-headline tracking-tighter">S/ 128,450</h3>
              <p className="text-[10px] font-bold text-on-surface-variant/50 mt-4 uppercase">Corte al 27 de Abril 2026</p>
           </div>

           {/* Metric 2: Delinquency */}
           <div className="card-lift p-6 md:p-8 !bg-white border-l-4 border-error">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-error/5 rounded-2xl text-error">
                    <span className="material-symbols-outlined text-2xl">error_outline</span>
                 </div>
                 <span className="text-[10px] font-black text-error bg-error/10 px-2 py-1 rounded-md tracking-widest">Alerta Alta</span>
              </div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">Tasa de Morosidad</p>
              <h3 className="text-3xl font-black text-error font-headline tracking-tighter">14.2%</h3>
              <p className="text-[10px] font-bold text-on-surface-variant/50 mt-4 uppercase">18 Unidades con deudas &gt; 3 meses</p>
           </div>

           {/* Metric 3: Occupancy */}
           <div className="card-lift p-6 md:p-8 !bg-white border-l-4 border-secondary">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-secondary/5 rounded-2xl text-secondary">
                    <span className="material-symbols-outlined text-2xl">group</span>
                 </div>
                 <span className="text-[10px] font-black text-on-surface-variant/50 tracking-widest">Estable</span>
              </div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">Ocupación Real</p>
              <h3 className="text-3xl font-black text-on-surface font-headline tracking-tighter">96.8%</h3>
              <p className="text-[10px] font-bold text-on-surface-variant/50 mt-4 uppercase">121/125 Unidades Habitadas</p>
           </div>

           {/* Metric 4: Pending Tickets */}
           <div className="card-lift p-6 md:p-8 !bg-white border-l-4 border-tertiary-fixed">
              <div className="flex justify-between items-start mb-6">
                 <div className="p-3 bg-tertiary-fixed/5 rounded-2xl text-tertiary-fixed">
                    <span className="material-symbols-outlined text-2xl">assignment_late</span>
                 </div>
                 <span className="text-[10px] font-black text-tertiary-fixed bg-tertiary-fixed/10 px-2 py-1 rounded-md tracking-widest">8 Críticos</span>
              </div>
              <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">Incidencias Activas</p>
              <h3 className="text-3xl font-black text-on-surface font-headline tracking-tighter">24 Tickets</h3>
              <p className="text-[10px] font-bold text-on-surface-variant/50 mt-4 uppercase">Promedio resolución: 4.2h</p>
           </div>
        </div>

        {/* Secondary Grid - Control Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
           {/* Section: Recent Payments to Validate */}
           <div className="lg:col-span-2 card-lift p-6 md:p-8 !bg-white">
              <div className="flex justify-between items-center mb-8">
                 <h4 className="text-xl font-black text-on-surface font-headline">Pagos por Validar</h4>
                 <button className="text-[10px] font-black text-primary uppercase tracking-[0.15em] hover:underline transition-all">Ver todos los ingresos</button>
              </div>
              <div className="space-y-4">
                 {[
                   { unit: 'T1 - 103', resident: 'Arturo Gutiérrez', amount: 'S/ 350.00', date: 'Hace 20 min', status: 'Nuevo' },
                   { unit: 'T1 - 502', resident: 'Ana Vizcarra', amount: 'S/ 412.50', date: 'Hace 2h', status: 'En Proceso' },
                   { unit: 'T2 - 304', resident: 'Jorge Salinas', amount: 'S/ 295.00', date: 'Ayer', status: 'Urgente' }
                 ].map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl hover:bg-surface-container-high transition-all group cursor-pointer border border-outline-variant/5">
                       <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-primary font-black text-[9px] shadow-sm group-hover:scale-110 transition-transform border border-outline-variant/10 text-center leading-tight shrink-0">
                             {p.unit}
                          </div>
                          <div>
                             <p className="text-sm font-black text-on-surface">{p.resident}</p>
                             <p className="text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-widest mt-0.5">{p.date}</p>
                          </div>
                       </div>
                       <div className="flex items-center gap-6">
                          <span className="text-sm font-black text-primary">{p.amount}</span>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                             <button className="p-2 bg-tertiary-fixed text-white rounded-lg shadow-lg shadow-tertiary-fixed/20">
                                <span className="material-symbols-outlined text-sm">done</span>
                             </button>
                             <button className="p-2 bg-error text-white rounded-lg shadow-lg shadow-error/20">
                                <span className="material-symbols-outlined text-sm">close</span>
                             </button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>

           {/* Section: Urgent Actions */}
           <div className="card-lift p-6 md:p-8 !bg-on-surface text-white">
              <h4 className="text-xl font-black font-headline mb-8 text-secondary-container">Atención Crítica</h4>
              <div className="space-y-6">
                 <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-3 mb-3 text-error">
                       <span className="material-symbols-outlined">warning</span>
                       <span className="text-[10px] font-black uppercase tracking-widest">Falla Eléctrica T4</span>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed mb-4">Corte programado o falla en tablero general. 40 vecinos afectados.</p>
                    <button className="w-full py-3 bg-error text-white rounded-xl text-[10px] font-black uppercase tracking-widest">Gestionar Falla</button>
                 </div>
                 
                 <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center gap-3 mb-3 text-secondary-container">
                       <span className="material-symbols-outlined">how_to_vote</span>
                       <span className="text-[10px] font-black uppercase tracking-widest">Votación en Curso</span>
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed mb-4">Aprobación Presupuesto 2026. Quórum actual: 38.5% (Meta: 50.1%).</p>
                    <button className="w-full py-3 bg-secondary-container text-on-secondary-container rounded-xl text-[10px] font-black uppercase tracking-widest">Enviar Recordatorio</button>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Generate Fees Modal */}
      {isFeesModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/60 backdrop-blur-md" onClick={() => setIsFeesModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
             <div className="p-6 md:p-10">
                <div className="flex justify-between items-start mb-8">
                   <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2 block">Procesamiento Masivo</span>
                      <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Generar Cuotas Mensuales</h3>
                   </div>
                   <button 
                    onClick={() => setIsFeesModalOpen(false)}
                    className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-all"
                   >
                     <span className="material-symbols-outlined">close</span>
                   </button>
                </div>

                <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsFeesModalOpen(false); }}>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Periodo de Cobranza</label>
                         <select className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm appearance-none cursor-pointer">
                            <option>Mayo 2026</option>
                            <option>Junio 2026</option>
                            <option>Julio 2026</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Fecha de Vencimiento</label>
                         <input type="date" defaultValue="2026-05-10" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <h4 className="text-xs font-black uppercase tracking-[0.15em] text-on-surface-variant border-b border-outline-variant/10 pb-2">Estructura de Costos</h4>
                      
                      <div className="flex items-center justify-between p-4 bg-primary/5 rounded-2xl border border-primary/10">
                         <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary">payments</span>
                            <div>
                               <p className="text-xs font-black text-on-surface">Cuota Ordinaria Base</p>
                               <p className="text-[10px] text-on-surface-variant font-medium">Mantenimiento y servicios básicos</p>
                            </div>
                         </div>
                         <div className="text-right">
                            <input type="text" defaultValue="350.00" className="w-24 px-3 py-2 bg-white border border-outline-variant/20 rounded-xl text-right font-black text-primary outline-none focus:ring-2 focus:ring-primary/20 transition-all" />
                         </div>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-secondary/5 rounded-2xl border border-secondary/10">
                         <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-secondary">emergency</span>
                            <div>
                               <p className="text-xs font-black text-on-surface">Cuota Extraordinaria</p>
                               <p className="text-[10px] text-on-surface-variant font-medium">Emergencias, obras o compras especiales</p>
                            </div>
                         </div>
                         <div className="text-right">
                            <input type="text" placeholder="0.00" className="w-24 px-3 py-2 bg-white border border-outline-variant/20 rounded-xl text-right font-black text-secondary outline-none focus:ring-2 focus:ring-secondary/20 transition-all" />
                         </div>
                      </div>
                   </div>

                   <div className="p-6 bg-surface-container-lowest border border-outline-variant/10 rounded-3xl">
                      <div className="flex justify-between items-center mb-4">
                         <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Resumen de Generación</span>
                         <span className="px-2 py-1 rounded bg-tertiary-fixed/10 text-tertiary-fixed-variant text-[9px] font-black uppercase">125 Unidades</span>
                      </div>
                      <div className="space-y-2">
                         <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                            <span>Total Ordinario:</span>
                            <span>S/ 43,750.00</span>
                         </div>
                         <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                            <span>Total Extraordinario:</span>
                            <span>S/ 0.00</span>
                         </div>
                         <div className="pt-2 border-t border-outline-variant/10 flex justify-between text-base font-black text-primary">
                            <span>Total a Recaudar:</span>
                            <span>S/ 43,750.00</span>
                         </div>
                      </div>
                   </div>

                   <button 
                    type="submit"
                    className="w-full py-5 rounded-2xl bg-cta-gradient text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                   >
                      CONFIRMAR Y GENERAR RECIBOS
                   </button>
                </form>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
