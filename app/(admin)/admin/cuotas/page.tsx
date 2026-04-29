'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

// Mock data for Cuotas (Payments)
const payments = [
  { id: '1', unit: 'T4 - 103', resident: 'Carlos Mendoza', amount: 350.00, month: 'Abril 2026', status: 'Pagado', date: '25/04/2026', method: 'Transferencia', reference: 'OP-458922' },
  { id: '2', unit: 'T2 - 501', resident: 'Elena Rodríguez', amount: 412.50, month: 'Abril 2026', status: 'Pendiente', date: '-', method: '-', reference: '-' },
  { id: '3', unit: 'T1 - 202', resident: 'Jorge Villacorta', amount: 320.50, month: 'Abril 2026', status: 'Moroso', date: '-', method: '-', reference: '-' },
  { id: '4', unit: 'T4 - 304', resident: 'Lucía Alarcón', amount: 350.00, month: 'Abril 2026', status: 'Pagado', date: '20/04/2026', method: 'Yape', reference: 'YAPE-7721' },
  { id: '5', unit: 'T3 - 402', resident: 'Roberto Sánchez', amount: 450.00, month: 'Abril 2026', status: 'Validación', date: '27/04/2026', method: 'Transferencia', reference: 'OP-99012' },
  { id: '6', unit: 'T2 - 105', resident: 'Marisol Espinoza', amount: 380.00, month: 'Abril 2026', status: 'Pagado', date: '22/04/2026', method: 'Plin', reference: 'PLIN-3341' },
];

export default function AdminCuotasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPayment, setSelectedPayment] = useState<typeof payments[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredPayments = payments.filter(p => 
    p.unit.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.resident.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openTicket = (payment: typeof payments[0]) => {
    setSelectedPayment(payment);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col">
      <AdminHeader title="Gestión de Cuotas y Finanzas" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
               <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Control Financiero</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Recaudación Mensual</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Monitoreo de ingresos, validación de comprobantes y gestión de morosidad.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">description</span>
                LIBRO BANCOS
             </button>
             <button className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">payments</span>
                GENERAR CUOTAS MAYO
             </button>
          </div>
        </div>

        {/* Stats Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="card-lift p-8 !bg-primary text-white">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-2">Total Recaudado (Abril)</p>
                <h3 className="text-4xl font-black font-headline tracking-tighter">S/ 42,580</h3>
                <div className="mt-6 flex items-center gap-2">
                    <span className="text-[10px] font-bold bg-white/10 px-2 py-1 rounded tracking-widest uppercase">84% de la meta</span>
                    <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-tertiary-fixed w-[84%]"></div>
                    </div>
                </div>
            </div>
            <div className="card-lift p-8 !bg-white border border-outline-variant/5">
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">Pendiente por Cobrar</p>
                <h3 className="text-4xl font-black text-secondary font-headline tracking-tighter">S/ 8,420</h3>
                <p className="text-[10px] font-bold text-on-surface-variant/40 mt-4 uppercase">12 Unidades pendientes</p>
            </div>
            <div className="card-lift p-8 !bg-white border border-outline-variant/5">
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.2em] mb-2">Morosidad Acumulada</p>
                <h3 className="text-4xl font-black text-error font-headline tracking-tighter">S/ 12,150</h3>
                <p className="text-[10px] font-bold text-error/60 mt-4 uppercase">Deudas &gt; 3 meses</p>
            </div>
        </div>

        {/* Filters & Search */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="md:col-span-2 relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant">search</span>
                <input 
                    type="text" 
                    placeholder="Buscar por unidad o residente..."
                    className="w-full pl-12 pr-4 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm outline-none transition-all shadow-sm focus:ring-2 focus:ring-primary/10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="relative group">
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant pointer-events-none">calendar_today</span>
                <select className="w-full px-4 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm font-bold text-on-surface-variant outline-none shadow-sm appearance-none cursor-pointer">
                    <option>Mes: Abril 2026</option>
                    <option>Mes: Marzo 2026</option>
                    <option>Mes: Febrero 2026</option>
                </select>
            </div>
            <div className="relative group">
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant pointer-events-none">filter_list</span>
                <select className="w-full px-4 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm font-bold text-on-surface-variant outline-none shadow-sm appearance-none cursor-pointer">
                    <option>Estado: Todos</option>
                    <option>Pagado</option>
                    <option>Pendiente</option>
                    <option>Validación</option>
                    <option>Moroso</option>
                </select>
            </div>
        </div>

        {/* Payments Table */}
        <div className="card-lift overflow-hidden !bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/5">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Unidad / Residente</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Monto</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Estado</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Fecha Pago</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Método</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {filteredPayments.map((p) => (
                  <tr key={p.id} className="hover:bg-surface-container-low/30 transition-all group">
                    <td className="px-8 py-6">
                        <p className="text-sm font-black text-on-surface">{p.unit}</p>
                        <p className="text-[10px] text-on-surface-variant/50 font-bold uppercase mt-1">{p.resident}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-black text-primary">S/ {p.amount.toFixed(2)}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        p.status === 'Pagado' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 
                        p.status === 'Pendiente' ? 'bg-secondary/10 text-secondary' : 
                        p.status === 'Validación' ? 'bg-secondary-container/10 text-on-secondary-container' : 
                        'bg-error/10 text-error'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                        <span className="text-xs font-bold text-on-surface-variant/60">{p.date}</span>
                    </td>
                    <td className="px-8 py-6">
                        <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">{p.method}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                         {p.status === 'Validación' && (
                            <button className="px-4 py-2 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-tertiary-fixed/20 hover:scale-105 transition-all">
                                Validar
                            </button>
                         )}
                         <button 
                          onClick={() => openTicket(p)}
                          className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary/5 hover:text-primary transition-all border border-transparent hover:border-primary/10"
                         >
                            <span className="material-symbols-outlined text-[20px]">visibility</span>
                         </button>
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-secondary/5 hover:text-secondary transition-all border border-transparent hover:border-secondary/10">
                            <span className="material-symbols-outlined text-[20px]">print</span>
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Payment Ticket Modal */}
      {isModalOpen && selectedPayment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
             {/* Ticket Header Decor */}
             <div className="h-3 bg-cta-gradient w-full"></div>
             
             <div className="p-10">
                {/* Brand & Status */}
                <div className="flex justify-between items-start mb-10">
                   <div>
                      <h4 className="text-lg font-black text-primary leading-tight">ResCO <span className="text-secondary-container text-xs">PRO</span></h4>
                      <p className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest mt-1">Comprobante de Recepción</p>
                   </div>
                   <div className="flex flex-col items-end">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        selectedPayment.status === 'Pagado' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 'bg-secondary-container/10 text-on-secondary-container'
                      }`}>
                        {selectedPayment.status}
                      </span>
                      <p className="text-[10px] font-bold text-on-surface-variant/30 mt-2">ID: {selectedPayment.id}99283</p>
                   </div>
                </div>

                {/* Main Ticket Body */}
                <div className="space-y-8 relative">
                   {/* Unit & Resident */}
                   <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/5">
                      <div className="flex items-center gap-4 mb-4">
                         <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex flex-col items-center justify-center text-primary border border-outline-variant/5">
                            <span className="text-[10px] font-black leading-none">{selectedPayment.unit.split(' - ')[0]}</span>
                            <span className="text-sm font-black">{selectedPayment.unit.split(' - ')[1]}</span>
                         </div>
                         <div>
                            <p className="text-sm font-black text-on-surface">{selectedPayment.resident}</p>
                            <p className="text-[10px] font-bold text-on-surface-variant/50 uppercase tracking-tighter">Referencia: {selectedPayment.reference}</p>
                         </div>
                      </div>
                      <div className="h-[1px] bg-outline-variant/10 w-full border-dashed border-t mb-4"></div>
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] font-black text-on-surface-variant/40 uppercase tracking-widest">Concepto</span>
                         <span className="text-xs font-black text-on-surface">Mantenimiento {selectedPayment.month}</span>
                      </div>
                   </div>

                   {/* Amount Section */}
                   <div className="text-center py-6">
                      <p className="text-[10px] font-black text-on-surface-variant/30 uppercase tracking-[0.3em] mb-2">Monto Total Recibido</p>
                      <h3 className="text-5xl font-black text-on-surface font-headline tracking-tighter">
                         <span className="text-2xl align-top mt-1 mr-1">S/</span>
                         {selectedPayment.amount.toFixed(2)}
                      </h3>
                   </div>

                   {/* Payment Details */}
                   <div className="grid grid-cols-2 gap-4 pt-6 border-t border-outline-variant/10">
                      <div>
                         <p className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-widest mb-1">Fecha de Operación</p>
                         <p className="text-xs font-black text-on-surface">{selectedPayment.date}</p>
                      </div>
                      <div className="text-right">
                         <p className="text-[9px] font-black text-on-surface-variant/30 uppercase tracking-widest mb-1">Método de Pago</p>
                         <p className="text-xs font-black text-on-surface">{selectedPayment.method}</p>
                      </div>
                   </div>

                   {/* Digital Signature / QR Mock */}
                   <div className="flex items-center justify-between pt-10">
                      <div className="opacity-20 grayscale scale-75 -ml-4">
                         <div className="w-16 h-16 border-4 border-on-surface flex flex-col gap-1 p-1">
                            <div className="flex-1 bg-on-surface"></div>
                            <div className="flex-1 flex gap-1"><div className="flex-1 bg-on-surface"></div><div className="flex-1 bg-on-surface"></div></div>
                         </div>
                      </div>
                      <div className="text-right">
                         <div className="inline-block border-2 border-tertiary-fixed/30 rounded-xl px-4 py-1 rotate-[-12deg] opacity-60">
                            <span className="text-[10px] font-black text-tertiary-fixed-variant uppercase tracking-[0.2em]">VALIDADO</span>
                         </div>
                         <p className="text-[8px] font-bold text-on-surface-variant/30 mt-4 uppercase">Verificado por ResCO Security Engine</p>
                      </div>
                   </div>
                </div>

                {/* Actions */}
                <div className="mt-12 flex gap-3">
                   <button 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 py-4 bg-surface-container-low text-on-surface font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-surface-container-high transition-all"
                   >
                      Cerrar
                   </button>
                   <button className="flex-1 py-4 bg-on-surface text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-sm">print</span>
                      Imprimir
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
