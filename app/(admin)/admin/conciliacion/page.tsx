'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

// Mock data for Bank Transactions
const bankTransactions = [
  { id: '1', date: '25/04/2026', desc: 'TRANSFERENCIA INMEDIATA - C. MENDOZA', amount: 350.00, status: 'Conciliado', match: 'T4 - 103' },
  { id: '2', date: '25/04/2026', desc: 'DEP. EFECTIVO AGENTE BCP', amount: 412.50, status: 'Pendiente', match: '-' },
  { id: '3', date: '24/04/2026', desc: 'TRANSFERENCIA BCP - M. RIVAS', amount: 412.50, status: 'Pendiente', match: '-' },
  { id: '4', date: '24/04/2026', desc: 'PAGO SERVICIO CONDOMINIO - DPTO 304', amount: 350.00, status: 'Conciliado', match: 'T4 - 304' },
  { id: '5', date: '23/04/2026', desc: 'TRANSFERENCIA BBVA - L. ALARCON', amount: 350.00, status: 'Conciliado', match: 'T4 - 304' },
  { id: '6', date: '22/04/2026', desc: 'DEP. CAJERO MULTIFUNCION', amount: 380.00, status: 'Pendiente', match: '-' },
];

export default function AdminConciliacionPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="flex flex-col">
      <AdminHeader title="Conciliación Bancaria" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
               <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Tesorería</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Cruce de Información</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Contraste de estados de cuenta bancarios contra registros de pagos del sistema.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">cloud_upload</span>
                SUBIR EXTRACTO BCP
             </button>
             <button className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">magic_button</span>
                AUTOCONCILIAR
             </button>
          </div>
        </div>

        {/* Conciliation Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
            <div className="card-lift p-6 flex flex-col justify-between border-l-4 border-tertiary-fixed !bg-white">
                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mb-4">Transacciones Match</span>
                <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-black font-headline">142</h3>
                    <span className="text-xs font-bold text-tertiary-fixed-variant mb-1">92% del total</span>
                </div>
            </div>
            <div className="card-lift p-6 flex flex-col justify-between border-l-4 border-error !bg-white">
                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mb-4">Por Conciliar</span>
                <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-black font-headline text-error">12</h3>
                    <span className="text-xs font-bold text-error mb-1">S/ 4,820.00</span>
                </div>
            </div>
            <div className="card-lift p-6 flex flex-col justify-between border-l-4 border-secondary !bg-white">
                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mb-4">Diferencias Saldo</span>
                <div className="flex items-end justify-between">
                    <h3 className="text-3xl font-black font-headline">03</h3>
                    <span className="text-xs font-bold text-secondary mb-1">Ajuste requerido</span>
                </div>
            </div>
            <div className="card-lift p-6 flex flex-col justify-between border-l-4 border-on-surface !bg-white">
                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mb-4">Última Carga</span>
                <div className="flex items-end justify-between">
                    <h3 className="text-lg font-black font-headline">27 ABR</h3>
                    <span className="text-[10px] font-bold text-on-surface-variant/40 mb-1">14:20 PM</span>
                </div>
            </div>
        </div>

        {/* Transactions Table */}
        <div className="card-lift overflow-hidden !bg-white">
          <div className="bg-surface-container-low px-8 py-4 border-b border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
             <h4 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">Extracto Bancario Reciente</h4>
             <div className="flex gap-4">
                 <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Filtrar por fecha</button>
                 <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Exportar Excel</button>
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low/50 border-b border-outline-variant/5">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Fecha</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Descripción Bancaria</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Monto</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Estado</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Vínculo ResCO</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {bankTransactions.map((t) => (
                  <tr key={t.id} className="hover:bg-surface-container-low/30 transition-all group">
                    <td className="px-8 py-6">
                        <span className="text-xs font-bold text-on-surface-variant/60">{t.date}</span>
                    </td>
                    <td className="px-8 py-6">
                        <p className="text-[11px] font-black text-on-surface uppercase tracking-tight leading-relaxed max-w-xs">{t.desc}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-sm font-black text-primary">S/ {t.amount.toFixed(2)}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${t.status === 'Conciliado' ? 'bg-tertiary-fixed shadow-[0_0_8px_#00d98b]' : 'bg-error shadow-[0_0_8px_#ba1a1a]'}`}></div>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${t.status === 'Conciliado' ? 'text-tertiary-fixed-variant' : 'text-error'}`}>
                            {t.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                        {t.match !== '-' ? (
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black bg-primary/5 text-primary px-2 py-1 rounded border border-primary/10">{t.match}</span>
                                <span className="material-symbols-outlined text-tertiary-fixed text-sm">verified</span>
                            </div>
                        ) : (
                            <button className="text-[10px] font-black text-secondary hover:underline uppercase tracking-widest">Asignar manual</button>
                        )}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                         <button className="w-9 h-9 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary/5 hover:text-primary transition-all border border-transparent hover:border-primary/10">
                            <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                         </button>
                         {t.status === 'Pendiente' && (
                            <button className="w-9 h-9 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-secondary/5 hover:text-secondary transition-all border border-transparent hover:border-secondary/10">
                                <span className="material-symbols-outlined text-[18px]">link</span>
                            </button>
                         )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
