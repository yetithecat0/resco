'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

export default function DashboardPage() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [activePaymentMethod, setActivePaymentMethod] = useState<'qr' | 'transfer' | 'card'>('qr');

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Resumen General" />

      <div className="pt-20 flex-1">
        <div className="mb-10">
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Panel de Control</span>
          <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Estado del Condominio</h2>
          <p className="text-on-surface-variant mt-2 max-w-xl">Bienvenido al centro de mando. Aquí puede visualizar el estado financiero, actividad reciente y alertas críticas.</p>
        </div>

        {/* Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-10">
           <div className="md:col-span-2 row-span-2 card-lift p-6 md:p-8 !bg-white">
              <div className="flex justify-between items-start mb-8">
                 <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 mb-1">Recaudación Total</p>
                    <h3 className="text-4xl font-black font-headline text-primary">S/ 45,280.00</h3>
                 </div>
                 <div className="bg-tertiary-fixed/10 p-2 rounded-lg">
                    <span className="material-symbols-outlined text-tertiary-fixed">trending_up</span>
                 </div>
              </div>
              <div className="h-48 w-full bg-surface-container-low rounded-xl flex items-end justify-between p-6 gap-2">
                 {[40, 70, 45, 90, 65, 80, 50, 100, 75, 85, 60, 95].map((h, i) => (
                    <div key={i} className="flex-1 bg-cta-gradient rounded-t-sm opacity-80 hover:opacity-100 transition-opacity" style={{ height: `${h}%` }}></div>
                 ))}
              </div>
           </div>

           <div className="card-lift p-6 !bg-white">
              <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-on-secondary-fixed">how_to_vote</span>
                 </div>
                 <p className="text-sm font-black text-on-surface">Votaciones</p>
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between text-xs">
                    <span className="text-on-surface-variant font-bold">Activas</span>
                    <span className="text-primary font-black">02</span>
                 </div>
                 <div className="h-1.5 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-3/4"></div>
                 </div>
              </div>
           </div>

           <div className="card-lift p-6 !bg-white">
              <div className="flex items-center gap-3 mb-6">
                 <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">error</span>
                 </div>
                 <p className="text-sm font-black text-on-surface">Incidencias</p>
              </div>
              <p className="text-2xl font-black text-on-surface">05</p>
              <p className="text-[10px] uppercase font-bold text-error tracking-tighter mt-1">02 pendientes de atención</p>
           </div>

           <div className="lg:col-start-3 card-lift p-6 !bg-cta-gradient text-white">
              <div className="flex flex-col h-full justify-between">
                 <div>
                    <span className="material-symbols-outlined text-3xl mb-4">notifications_active</span>
                    <h4 className="text-lg font-black leading-tight">Nueva Asamblea General</h4>
                 </div>
                 <p className="text-xs opacity-80 mt-4">Programada para este Sábado a las 10:00 AM</p>
              </div>
           </div>

           <div className="lg:col-start-4 card-lift p-6 !bg-white">
              <div className="flex flex-col h-full justify-between">
                 <div className="w-10 h-10 rounded-full bg-secondary-container/10 flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-secondary-container">forum</span>
                 </div>
                 <div>
                    <p className="text-xs font-bold text-on-surface">Intercomunicador</p>
                    <p className="text-[10px] text-on-surface-variant/60 uppercase font-black tracking-widest mt-1">12 Mensajes nuevos</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Resumen de Cuotas Section */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
            <div>
              <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Finanzas Personales</span>
              <h2 className="text-3xl font-extrabold font-headline text-on-surface tracking-tight">Resumen de Cuotas</h2>
              <p className="text-on-surface-variant mt-1 text-sm">Estado detallado de sus aportaciones mensuales.</p>
            </div>
            <button 
              onClick={() => setIsPaymentModalOpen(true)}
              className="px-8 py-4 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-3"
            >
              <span className="material-symbols-outlined text-xl">credit_score</span>
              PAGAR MANTENIMIENTO
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* April 2026 - Pending */}
            <div className="card-lift p-6 md:p-8 !bg-white border-l-4 border-secondary flex flex-col sm:flex-row justify-between items-center gap-6">
              <div className="w-full sm:w-auto">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Periodo Actual</span>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-secondary/10 text-secondary">
                    <span className="w-1 h-1 rounded-full bg-secondary animate-pulse"></span>
                    <span className="text-[9px] font-black uppercase tracking-tighter">Pendiente</span>
                  </div>
                </div>
                <h3 className="text-2xl font-black text-on-surface mb-1 font-headline">Abril 2026</h3>
                <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">Cuota Ordinaria • T1-103</p>
                <div className="mt-4 flex gap-4">
                   <div>
                      <p className="text-[9px] font-black text-on-surface-variant/30 uppercase">Monto Cuota</p>
                      <p className="text-sm font-black text-on-surface">S/ 350.00</p>
                   </div>
                   <div className="w-[1px] h-8 bg-outline-variant/10"></div>
                   <div>
                      <p className="text-[9px] font-black text-on-surface-variant/30 uppercase">Monto Mora</p>
                      <p className="text-sm font-black text-on-surface">S/ 0.00</p>
                   </div>
                </div>
                {/* Attachment Button for Pending Month */}
                <div className="mt-6">
                   <button 
                    onClick={() => setIsUploadModalOpen(true)}
                    className="w-full sm:w-auto px-6 py-3 bg-secondary/10 text-secondary rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-secondary/20 transition-all flex items-center justify-center gap-2 border border-secondary/5"
                   >
                      <span className="material-symbols-outlined text-sm">upload_file</span>
                      ADJUNTAR COMPROBANTE
                   </button>
                </div>
              </div>
              <div className="w-full sm:w-auto flex flex-col items-center sm:items-end justify-center bg-surface-container-low sm:bg-transparent p-6 sm:p-0 rounded-3xl">
                <p className="text-[10px] font-black text-on-surface-variant/40 uppercase mb-1">Total a Pagar</p>
                <p className="text-4xl font-black text-on-surface font-headline leading-none tracking-tighter">S/ 350.00</p>
                <p className="text-[10px] font-bold text-error mt-3 uppercase flex items-center gap-1">
                   <span className="material-symbols-outlined text-sm">schedule</span>
                   Vence en 2 días
                </p>
              </div>
            </div>

            {/* March 2026 - Paid */}
            <div className="card-lift p-6 md:p-8 !bg-surface-container-low/20 border-l-4 border-tertiary-fixed flex flex-col sm:flex-row justify-between items-center gap-6 relative overflow-hidden">
               {/* Background Watermark */}
               <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-9xl text-tertiary-fixed opacity-[0.04] rotate-12 pointer-events-none">verified_user</span>
               
               <div className="w-full sm:w-auto relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Periodo Anterior</span>
                  <span className="px-2 py-0.5 rounded bg-tertiary-fixed/10 text-tertiary-fixed-variant text-[9px] font-black uppercase tracking-tighter">Cancelado</span>
                </div>
                <h3 className="text-2xl font-black text-on-surface mb-1 font-headline">Marzo 2026</h3>
                <div className="flex items-center gap-2 px-3 py-1 bg-tertiary-fixed/10 rounded-lg w-fit">
                   <span className="material-symbols-outlined text-tertiary-fixed text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                   <p className="text-[10px] font-black text-tertiary-fixed-variant uppercase tracking-widest">Vecino Puntual</p>
                </div>
              </div>
              <div className="w-full sm:w-auto flex flex-col items-center sm:items-end justify-center relative z-10">
                <p className="text-[10px] font-black text-on-surface-variant/40 uppercase mb-1">Monto Cancelado</p>
                <p className="text-3xl font-black text-on-surface/40 font-headline leading-none line-through decoration-tertiary-fixed/40 decoration-2 tracking-tighter">S/ 350.00</p>
                <div className="mt-3 flex items-center gap-1.5">
                   <span className="material-symbols-outlined text-tertiary-fixed text-sm">check_circle</span>
                   <p className="text-[10px] font-bold text-tertiary-fixed-variant uppercase">Pagado el 02/03</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Methods Modal */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsPaymentModalOpen(false)}></div>
          
          <div className="relative w-full max-w-2xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
             <div className="flex flex-col md:flex-row h-full">
                {/* Left Side: Instructions */}
                <div className="w-full md:w-5/12 bg-surface-container-low p-6 md:p-8 border-r border-outline-variant/10">
                   <h3 className="text-xl font-black text-on-surface font-headline mb-6">Pagar Mantenimiento</h3>
                   <div className="space-y-6">
                      <div className="flex gap-4">
                         <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-black shrink-0">1</div>
                         <p className="text-xs font-bold text-on-surface-variant leading-relaxed">Seleccione su método de pago preferido de las opciones disponibles.</p>
                      </div>
                      <div className="flex gap-4">
                         <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-black shrink-0">2</div>
                         <p className="text-xs font-bold text-on-surface-variant leading-relaxed">Realice el abono y adjunte su comprobante para validación inmediata.</p>
                      </div>
                      <div className="flex gap-4">
                         <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-black shrink-0">3</div>
                         <p className="text-xs font-bold text-on-surface-variant leading-relaxed">Reciba su ticket digital en su correo y panel de usuario.</p>
                      </div>
                   </div>
                   
                   <div className="mt-12 p-4 bg-tertiary-fixed/5 rounded-2xl border border-tertiary-fixed/10">
                      <p className="text-[10px] font-black text-tertiary-fixed-variant uppercase tracking-widest mb-2">Resumen a Pagar</p>
                      <div className="flex justify-between items-end">
                         <span className="text-xs font-bold text-on-surface-variant">Abril 2026</span>
                         <span className="text-xl font-black text-on-surface tracking-tighter">S/ 350.00</span>
                      </div>
                   </div>
                </div>

                {/* Right Side: Payment Methods */}
                <div className="w-full md:w-7/12 p-6 md:p-8">
                   <div className="flex gap-2 mb-8 bg-surface-container-low p-1.5 rounded-2xl">
                      <button 
                        onClick={() => setActivePaymentMethod('qr')}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activePaymentMethod === 'qr' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant/40'}`}
                      >QR YAPE</button>
                      <button 
                        onClick={() => setActivePaymentMethod('transfer')}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activePaymentMethod === 'transfer' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant/40'}`}
                      >TRANSF.</button>
                      <button 
                        onClick={() => setActivePaymentMethod('card')}
                        className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activePaymentMethod === 'card' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant/40'}`}
                      >TARJETA</button>
                   </div>

                   <div className="min-h-[280px] flex flex-col items-center justify-center text-center">
                      {activePaymentMethod === 'qr' && (
                         <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 w-full">
                            <div className="w-48 h-48 bg-surface-container-low rounded-3xl mx-auto border-2 border-outline-variant/10 flex items-center justify-center relative overflow-hidden group">
                               {/* QR Mockup */}
                               <div className="w-32 h-32 border-4 border-on-surface p-1 flex flex-wrap gap-1">
                                  {Array.from({length: 16}).map((_, i) => (
                                     <div key={i} className={`w-[22%] h-[22%] ${Math.random() > 0.5 ? 'bg-on-surface' : 'bg-transparent'}`}></div>
                                  ))}
                               </div>
                               <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4">
                                  <span className="material-symbols-outlined text-4xl mb-2">qr_code_scanner</span>
                                  <p className="text-[10px] font-black uppercase">Escanear para pagar</p>
                               </div>
                            </div>
                            <div>
                               <p className="text-sm font-black text-on-surface leading-none">987 654 321</p>
                               <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">Nombre: RESCO PERU SAC</p>
                            </div>
                         </div>
                      )}

                      {activePaymentMethod === 'transfer' && (
                         <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                            <div className="space-y-4 text-left">
                               <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                                  <p className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-1">BBVA - Cuenta Corriente Soles</p>
                                  <div className="flex justify-between items-center">
                                     <span className="text-xs font-black text-on-surface">0011-0450-0100045678</span>
                                     <button className="material-symbols-outlined text-primary text-lg hover:scale-110 transition-transform">content_copy</button>
                                  </div>
                               </div>
                               <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                                  <p className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-1">BBVA - CCI (Interbancario)</p>
                                  <div className="flex justify-between items-center">
                                     <span className="text-xs font-black text-on-surface">011-450-000100045678-50</span>
                                     <button className="material-symbols-outlined text-primary text-lg hover:scale-110 transition-transform">content_copy</button>
                                  </div>
                               </div>
                               <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/5">
                                  <p className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest mb-1">Beneficiario</p>
                                  <p className="text-xs font-black text-on-surface uppercase">CONDOMINIO RESIDENCIAL ESMERALDA</p>
                               </div>
                            </div>
                         </div>
                      )}

                      {activePaymentMethod === 'card' && (
                         <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                            <div className="relative h-40 bg-on-surface rounded-2xl p-6 text-white text-left overflow-hidden shadow-xl">
                               <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                               <div className="flex justify-between items-start mb-8">
                                  <span className="material-symbols-outlined text-3xl opacity-50">contactless</span>
                                  <div className="w-10 h-6 bg-white/20 rounded flex items-center justify-center font-black text-[8px] uppercase tracking-tighter">Gold</div>
                               </div>
                               <p className="text-lg font-black tracking-[0.2em] mb-4">**** **** **** 4582</p>
                               <div className="flex justify-between items-end">
                                  <div>
                                     <p className="text-[8px] opacity-40 uppercase font-black">Card Holder</p>
                                     <p className="text-[10px] font-black uppercase">MASTERCARD USER</p>
                                  </div>
                                  <div className="flex -space-x-3">
                                     <div className="w-6 h-6 rounded-full bg-error opacity-80"></div>
                                     <div className="w-6 h-6 rounded-full bg-secondary-container opacity-80"></div>
                                  </div>
                               </div>
                            </div>
                            <button className="w-full py-4 bg-cta-gradient text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl hover:scale-[1.02] transition-all">
                               PROCESAR PAGO SEGURO
                            </button>
                         </div>
                      )}
                   </div>

                   <button 
                    onClick={() => setIsPaymentModalOpen(false)}
                    className="w-full py-4 mt-8 bg-surface-container-low text-on-surface-variant font-black text-[10px] uppercase tracking-[0.2em] rounded-2xl hover:bg-surface-container-high transition-all"
                   >
                      CANCELAR OPERACIÓN
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* Upload Proof Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsUploadModalOpen(false)}></div>
          
          <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300 p-6 md:p-10">
             <div className="text-center mb-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mx-auto mb-4">
                   <span className="material-symbols-outlined text-3xl">upload_file</span>
                </div>
                <h3 className="text-xl font-black text-on-surface font-headline">Subir Comprobante</h3>
                <p className="text-xs text-on-surface-variant font-bold mt-2 uppercase tracking-tight">Periodo: Abril 2026 • Cuota Ordinaria</p>
             </div>

             <div className="border-2 border-dashed border-outline-variant/20 rounded-[2rem] p-12 text-center group hover:border-secondary/40 transition-all cursor-pointer bg-surface-container-low/50">
                <span className="material-symbols-outlined text-4xl text-on-surface-variant/20 mb-4 group-hover:text-secondary/40 transition-all">add_photo_alternate</span>
                <p className="text-sm font-black text-on-surface">Arrastre su imagen aquí</p>
                <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest mt-2">Formatos: JPG, PNG o PDF (Máx. 5MB)</p>
             </div>

             <div className="mt-8 space-y-4">
                <div className="flex flex-col gap-2">
                   <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Número de Operación (Opcional)</label>
                   <input 
                    type="text" 
                    placeholder="Ej: 458922" 
                    className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface transition-all focus:ring-2 focus:ring-secondary/10" 
                   />
                </div>
             </div>

             <div className="mt-10 flex gap-3">
                <button 
                  onClick={() => setIsUploadModalOpen(false)}
                  className="flex-1 py-4 bg-surface-container-low text-on-surface-variant font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-surface-container-high transition-all"
                >
                  Cancelar
                </button>
                <button className="flex-1 py-4 bg-secondary text-white font-black text-[10px] uppercase tracking-widest rounded-2xl shadow-xl shadow-secondary/20 hover:scale-[1.02] transition-all">
                  Enviar Validación
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
