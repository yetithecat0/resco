'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

const residents = [
  { 
    id: '1', name: 'Arturo Gutiérrez', unit: 'TORRE 01 - 103', type: 'Propietario', status: 'Activo', debt: 0, avatar: 'AG',
    overdueFees: 0, riskLevel: 'N/A', commitmentLetter: false, notaryLetter: false, judicialProcess: false, 
    dni: '45892***', amortizationHistory: []
  },
  { 
    id: '2', name: 'Elena Rodríguez', unit: 'Torre 02 - 501', type: 'Inquilino', status: 'Activo', debt: 0, avatar: 'ER',
    overdueFees: 0, riskLevel: 'N/A', commitmentLetter: false, notaryLetter: false, judicialProcess: false, 
    dni: '42105***', amortizationHistory: []
  },
  { 
    id: '3', name: 'Jorge Villacorta', unit: 'Torre 01 - 202', type: 'Propietario', status: 'Moroso', debt: 3450.00, avatar: 'JV',
    overdueFees: 12, riskLevel: 'Crítico', commitmentLetter: true, notaryLetter: true, judicialProcess: false, 
    dni: '09874***', amortizationHistory: [{ year: 2023, amount: 1200 }, { year: 2024, amount: 800 }, { year: 2025, amount: 200 }]
  },
  { 
    id: '4', name: 'Ricardo Palma', unit: 'Torre 03 - 102', type: 'Propietario', status: 'Moroso', debt: 3120.00, avatar: 'RP',
    overdueFees: 10, riskLevel: 'Crítico', commitmentLetter: false, notaryLetter: true, judicialProcess: false, 
    dni: '12345***', amortizationHistory: [{ year: 2024, amount: 500 }, { year: 2025, amount: 300 }]
  },
  { 
    id: '5', name: 'Roberto Sánchez', unit: 'Torre 03 - 402', type: 'Inquilino', status: 'Moroso', debt: 520.00, avatar: 'RS',
    overdueFees: 2, riskLevel: 'Bajo', commitmentLetter: true, notaryLetter: false, judicialProcess: false, 
    dni: '78541***', amortizationHistory: [{ year: 2025, amount: 150 }]
  },
  { 
    id: '6', name: 'Marisol Espinoza', unit: 'Torre 02 - 105', type: 'Propietario', status: 'Moroso', debt: 480.00, avatar: 'ME',
    overdueFees: 2, riskLevel: 'Bajo', commitmentLetter: false, notaryLetter: false, judicialProcess: false, 
    dni: '96325***', amortizationHistory: [{ year: 2025, amount: 100 }]
  },
];

export default function ResidentesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResident, setSelectedResident] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredResidents = residents.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.unit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openModal = (resident: any) => {
    setSelectedResident(resident);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Gestión de Residentes" />

      <div className="pt-20 flex-1">
        {/* Header with Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">CONOCE A TUS VECINOS</span>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Directorio de Residentes</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl leading-relaxed font-medium">Optimice la salud financiera de su comunidad mediante el monitoreo estratégico y transparente del cumplimiento de cuotas. Esta herramienta faculta la colaboración entre residentes y administración para fomentar una cultura de pago puntual, mitigando los índices de morosidad y asegurando la sostenibilidad del patrimonio común.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-6 py-2.5 rounded-md text-primary font-bold text-sm border border-outline-variant/20 hover:bg-surface-container-low transition-all">
              Exportar CSV
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total Residentes', val: '124', icon: 'groups', col: 'text-primary' },
            { label: 'Unidades Ocupadas', val: '98%', icon: 'home', col: 'text-secondary' },
            { label: 'Morosidad Promedio', val: '14.2%', icon: 'warning', col: 'text-error' },
            { label: 'Recaudación Abril', val: 'S/ 24.5k', icon: 'payments', col: 'text-tertiary-fixed-variant' },
          ].map((stat, i) => (
            <div key={i} className="card-lift p-6 flex flex-col justify-between !bg-white">
               <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">{stat.label}</span>
                  <span className={`material-symbols-outlined ${stat.col}`}>{stat.icon}</span>
               </div>
               <span className="text-3xl font-black font-headline text-on-surface">{stat.val}</span>
            </div>
          ))}
        </div>

        {/* Table/List Filter */}
        <div className="bg-surface-container-low p-4 rounded-t-xl border-x border-t border-outline-variant/10 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-sm">search</span>
              <input 
                type="text" 
                placeholder="Buscar por nombre, torre o unidad..."
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border-none rounded-lg text-sm focus:ring-2 focus:ring-secondary/30 transition-all outline-none font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
               <select className="flex-1 md:w-40 px-3 py-2.5 bg-surface-container-lowest border-none rounded-lg text-sm font-bold text-on-surface-variant outline-none">
                 <option>Todos los roles</option>
                 <option>Propietario</option>
                 <option>Inquilino</option>
               </select>
               <select className="flex-1 md:w-40 px-3 py-2.5 bg-surface-container-lowest border-none rounded-lg text-sm font-bold text-on-surface-variant outline-none">
                 <option>Todos los estados</option>
                 <option>Activo</option>
                 <option>Moroso</option>
               </select>
            </div>
        </div>

        {/* Resident Table */}
        <div className="bg-surface-container-lowest rounded-b-xl shadow-sm border border-outline-variant/10 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/50 border-b border-outline-variant/10">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Residente</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Unidad</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Tipo</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Estado</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {filteredResidents.map((resident) => (
                <tr key={resident.id} className="hover:bg-surface-container-low/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-black text-xs shadow-inner">
                        {resident.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{resident.name}</p>
                        <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-tighter">DNI: {resident.dni}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-on-surface-variant">{resident.unit}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      resident.type === 'Propietario' ? 'bg-primary/5 text-primary' : 'bg-secondary/5 text-secondary'
                    }`}>
                      {resident.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className={`w-1.5 h-1.5 rounded-full ${
                         resident.status === 'Activo' ? 'bg-tertiary-fixed shadow-[0_0_8px_#00d98b]' : 'bg-error shadow-[0_0_8px_#ba1a1a]'
                       }`}></div>
                       <span className={`text-xs font-bold ${
                         resident.status === 'Activo' ? 'text-tertiary-fixed-variant' : 'text-error'
                       }`}>
                         {resident.status} {resident.debt > 0 ? `(S/ ${resident.debt.toLocaleString()})` : ''}
                       </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                       <button 
                        onClick={() => openModal(resident)}
                        disabled={resident.status === 'Activo'}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                          resident.status === 'Moroso' 
                            ? 'bg-primary/5 text-primary hover:bg-primary/10 shadow-sm' 
                            : 'text-on-surface-variant/20 cursor-not-allowed opacity-50'
                        }`}
                       >
                          <span className="material-symbols-outlined text-xl">visibility</span>
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {isModalOpen && selectedResident && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="bg-primary p-8 text-white relative">
               <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all"
               >
                 <span className="material-symbols-outlined">close</span>
               </button>
               <div className="flex items-center gap-6">
                 <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center text-3xl font-black">
                   {selectedResident.avatar}
                 </div>
                 <div>
                   <h3 className="text-3xl font-black font-headline tracking-tight">{selectedResident.name}</h3>
                   <div className="flex items-center gap-3 mt-2">
                     <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-black uppercase tracking-widest">{selectedResident.unit}</span>
                     <span className="px-3 py-1 rounded-full bg-error/20 text-error-container text-[10px] font-black uppercase tracking-widest border border-error/30">Morosidad Crítica</span>
                   </div>
                 </div>
               </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
               {/* Grid Stats */}
               <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                 <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/10">
                   <p className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-widest mb-1">Deuda Total</p>
                   <p className="text-2xl font-black text-error">S/ {selectedResident.debt.toLocaleString()}</p>
                 </div>
                 <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/10">
                   <p className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-widest mb-1">Cuotas Pendientes</p>
                   <p className="text-2xl font-black text-primary">{selectedResident.overdueFees} meses</p>
                 </div>
                 <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/10 col-span-2 md:col-span-1">
                   <p className="text-[10px] font-black text-on-surface-variant/60 uppercase tracking-widest mb-1">Nivel de Riesgo</p>
                   <p className={`text-2xl font-black ${selectedResident.riskLevel === 'Crítico' ? 'text-error' : 'text-secondary'}`}>{selectedResident.riskLevel}</p>
                 </div>
               </div>

               {/* Legal Status */}
               <div className="space-y-4">
                 <h4 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant/40 border-b border-outline-variant/10 pb-2">Estado Legal y Compromisos</h4>
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                   {[
                     { label: 'Carta de Compromiso', active: selectedResident.commitmentLetter, icon: 'assignment_turned_in' },
                     { label: 'Carta Notarial', active: selectedResident.notaryLetter, icon: 'gavel' },
                     { label: 'Proceso Judicial', active: selectedResident.judicialProcess, icon: 'account_balance' },
                   ].map((item, i) => (
                     <div key={i} className={`flex items-center gap-3 p-4 rounded-2xl border transition-all ${
                       item.active ? 'bg-tertiary-fixed/5 border-tertiary-fixed/20' : 'bg-surface-container-lowest border-outline-variant/10 opacity-40'
                     }`}>
                       <span className={`material-symbols-outlined ${item.active ? 'text-tertiary-fixed-variant' : 'text-on-surface-variant'}`}>{item.icon}</span>
                       <span className="text-[11px] font-black uppercase tracking-tight leading-tight">{item.label}</span>
                     </div>
                   ))}
                 </div>
               </div>

               {/* Amortization History */}
               <div className="space-y-4">
                 <h4 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant/40 border-b border-outline-variant/10 pb-2">Historial de Amortización</h4>
                 <div className="space-y-3">
                   {selectedResident.amortizationHistory.length > 0 ? (
                     selectedResident.amortizationHistory.map((h: any, i: number) => (
                       <div key={i} className="flex justify-between items-center p-4 bg-surface-container-low rounded-xl">
                         <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                             <span className="material-symbols-outlined text-sm font-bold">calendar_today</span>
                           </div>
                           <span className="text-sm font-black text-on-surface">Periodo {h.year}</span>
                         </div>
                         <span className="text-sm font-bold text-tertiary-fixed-variant">+ S/ {h.amount.toLocaleString()}</span>
                       </div>
                     ))
                   ) : (
                     <p className="text-sm text-center py-6 text-on-surface-variant/40 font-bold italic underline decoration-dotted">No se registran amortizaciones previas</p>
                   )}
                 </div>
               </div>

               {/* Actions */}
               <div className="flex gap-4 pt-4">
                 <button className="flex-1 py-4 rounded-2xl bg-on-surface text-white font-black text-xs uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
                   <span className="material-symbols-outlined text-lg">download</span>
                   EXP. ESTADO CUENTA
                 </button>
                 <button className="flex-1 py-4 rounded-2xl border-2 border-primary/10 text-primary font-black text-xs uppercase tracking-widest hover:bg-surface-container-low transition-all flex items-center justify-center gap-2">
                   <span className="material-symbols-outlined text-lg">mail</span>
                   ENVIAR NOTIFICACIÓN
                 </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
