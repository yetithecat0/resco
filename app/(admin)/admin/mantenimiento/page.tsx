'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

const mockMantenimientos = [
  { id: '1', equipo: 'Ascensores Otis (4)', ultima: '15/03/2026', proxima: '15/05/2026', estado: 'Programado', proveedor: 'Otis Elevadores S.A.', prioridad: 'Crítica' },
  { id: '2', equipo: 'Bombas de Agua (Tanque Elevado)', ultima: '10/04/2026', proxima: '10/10/2026', estado: 'Al día', proveedor: 'HidroService Perú', prioridad: 'Alta' },
  { id: '3', equipo: 'Grupo Electrógeno 250kVA', ultima: '05/01/2026', proxima: '05/07/2026', estado: 'Vencido', proveedor: 'PowerGen SAC', prioridad: 'Crítica' },
  { id: '4', equipo: 'Sistema Contra Incendios', ultima: '20/02/2026', proxima: '20/08/2026', estado: 'Al día', proveedor: 'FireSafety Perú', prioridad: 'Alta' },
  { id: '5', equipo: 'Piscina y Áreas Húmedas', ultima: '25/04/2026', proxima: '02/05/2026', estado: 'En Proceso', proveedor: 'AquaClean', prioridad: 'Media' },
];

export default function AdminMantenimientoPage() {
  return (
    <div className="flex flex-col">
      <AdminHeader title="Plan de Mantenimiento" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
               <span className="text-[10px] font-black text-primary uppercase tracking-widest">Activos e Infraestructura</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Control Preventivo</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Cronograma de servicios técnicos, gestión de proveedores y vida útil de equipos críticos.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">calendar_month</span>
                VER CALENDARIO
             </button>
             <button className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">add_task</span>
                PROGRAMAR SERVICIO
             </button>
          </div>
        </div>

        {/* Maintenance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {[
                { label: 'Servicios Programados', val: '08', col: 'text-primary' },
                { label: 'En Ejecución', val: '02', col: 'text-secondary' },
                { label: 'Vencidos / Críticos', val: '01', col: 'text-error' },
                { label: 'Costo Est. Mes', val: 'S/ 12.4k', col: 'text-tertiary-fixed-variant' },
            ].map((stat, i) => (
                <div key={i} className="card-lift p-6 !bg-white">
                    <p className="text-[10px] font-black uppercase text-on-surface-variant/40 mb-2 tracking-widest">{stat.label}</p>
                    <h3 className={`text-3xl font-black font-headline ${stat.col}`}>{stat.val}</h3>
                </div>
            ))}
        </div>

        {/* Maintenance Table */}
        <div className="card-lift overflow-hidden !bg-white border border-outline-variant/5">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/5">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Equipo / Sistema</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Proveedor</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Última / Próxima</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-center">Estado</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {mockMantenimientos.map((m) => (
                  <tr key={m.id} className="hover:bg-surface-container-low/30 transition-all group">
                    <td className="px-8 py-6">
                        <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{m.equipo}</p>
                        <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded mt-1 inline-block ${
                            m.prioridad === 'Crítica' ? 'bg-error/10 text-error' : 'bg-secondary/10 text-secondary'
                        }`}>
                            Prioridad {m.prioridad}
                        </span>
                    </td>
                    <td className="px-8 py-6">
                        <p className="text-xs font-bold text-on-surface-variant">{m.proveedor}</p>
                    </td>
                    <td className="px-8 py-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-on-surface-variant/40">Ult: {m.ultima}</span>
                            <span className="text-xs font-black text-on-surface mt-1">Prox: {m.proxima}</span>
                        </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        m.estado === 'Al día' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 
                        m.estado === 'Vencido' ? 'bg-error/10 text-error' : 
                        m.estado === 'Programado' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                      }`}>
                        {m.estado}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary/5 hover:text-primary transition-all border border-transparent hover:border-primary/10" title="Ver Historial">
                            <span className="material-symbols-outlined text-[20px]">history</span>
                         </button>
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-secondary/5 hover:text-secondary transition-all border border-transparent hover:border-secondary/10" title="Editar Programación">
                            <span className="material-symbols-outlined text-[20px]">edit_calendar</span>
                         </button>
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-tertiary-fixed/5 hover:text-tertiary-fixed-variant transition-all border border-transparent hover:border-tertiary-fixed/10" title="Subir Informe Técnico">
                            <span className="material-symbols-outlined text-[20px]">upload_file</span>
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
    </div>
  );
}
