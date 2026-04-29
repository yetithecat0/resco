'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

const mockComunicados = [
  { id: '1', titulo: 'Mantenimiento Preventivo de Ascensores', fecha: '27/04/2026', prioridad: 'Alta', categoria: 'Mantenimiento', leidos: '85%', estado: 'Enviado' },
  { id: '2', titulo: 'Actualización de Protocolos de Seguridad', fecha: '25/04/2026', prioridad: 'Normal', categoria: 'Seguridad', leidos: '92%', estado: 'Enviado' },
  { id: '3', titulo: 'Convocatoria a Asamblea General Extraordinaria', fecha: '22/04/2026', prioridad: 'Urgente', categoria: 'Administración', leidos: '78%', estado: 'Programado' },
];

export default function AdminComunicadosPage() {
  const [activeTab, setActiveTab] = useState('list');

  return (
    <div className="flex flex-col">
      <AdminHeader title="Comunicados Masivos" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
               <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Centro de Comunicaciones</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Gestión de Avisos</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Emisión de comunicados oficiales, alertas de emergencia y circulares informativas.</p>
          </div>
          
          <div className="flex gap-3">
             <button 
                onClick={() => setActiveTab('create')}
                className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2"
             >
                <span className="material-symbols-outlined text-lg">campaign</span>
                REDACTAR AVISO
             </button>
          </div>
        </div>

        {activeTab === 'list' ? (
          <div className="space-y-6">
            {/* Stats Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="card-lift p-6 !bg-white">
                    <p className="text-[10px] font-black uppercase text-on-surface-variant/40 mb-2">Tasa de Apertura Promedio</p>
                    <h3 className="text-3xl font-black font-headline text-primary">82.4%</h3>
                </div>
                <div className="card-lift p-6 !bg-white">
                    <p className="text-[10px] font-black uppercase text-on-surface-variant/40 mb-2">Comunicados este mes</p>
                    <h3 className="text-3xl font-black font-headline text-secondary">12</h3>
                </div>
                <div className="card-lift p-6 !bg-white">
                    <p className="text-[10px] font-black uppercase text-on-surface-variant/40 mb-2">Alertas Críticas</p>
                    <h3 className="text-3xl font-black font-headline text-error">02</h3>
                </div>
            </div>

            {/* List of communications */}
            <div className="card-lift overflow-hidden !bg-white">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/5">
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Fecha / Categoría</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Asunto</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-center">Alcance / Apertura</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Estado</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/5">
                  {mockComunicados.map((c) => (
                    <tr key={c.id} className="hover:bg-surface-container-low/30 transition-all group">
                      <td className="px-8 py-6">
                          <p className="text-xs font-bold text-on-surface">{c.fecha}</p>
                          <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant/40">{c.categoria}</span>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{c.titulo}</p>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
                                c.prioridad === 'Urgente' ? 'bg-error/10 text-error' : 
                                c.prioridad === 'Alta' ? 'bg-secondary/10 text-secondary' : 'bg-surface-container-high text-on-surface-variant/60'
                            }`}>
                                Prioridad {c.prioridad}
                            </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-sm font-black text-on-surface">{c.leidos}</span>
                            <div className="w-20 h-1 bg-surface-container-low rounded-full overflow-hidden">
                                <div className="h-full bg-tertiary-fixed" style={{ width: c.leidos }}></div>
                            </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                          c.estado === 'Enviado' ? 'bg-primary/5 text-primary border border-primary/10' : 'bg-secondary/5 text-secondary border border-secondary/10'
                        }`}>
                          {c.estado}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3">
                           <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary/5 hover:text-primary transition-all border border-transparent hover:border-primary/10">
                              <span className="material-symbols-outlined text-[20px]">visibility</span>
                           </button>
                           <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-secondary/5 hover:text-secondary transition-all border border-transparent hover:border-secondary/10">
                              <span className="material-symbols-outlined text-[20px]">analytics</span>
                           </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto card-lift p-10 !bg-white">
            <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black font-headline text-on-surface">Redactar Nuevo Comunicado</h3>
                <button onClick={() => setActiveTab('list')} className="w-10 h-10 rounded-full hover:bg-surface-container-low flex items-center justify-center transition-all">
                    <span className="material-symbols-outlined">close</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Asunto del Comunicado</label>
                        <input type="text" placeholder="Ej. Suspensión de servicio de agua por mantenimiento" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Contenido del Mensaje</label>
                        <textarea rows={8} placeholder="Escriba el cuerpo del mensaje aquí..." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium leading-relaxed" />
                    </div>

                    <div className="flex gap-4">
                        <button className="flex-1 py-5 bg-cta-gradient text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                            ENVIAR COMUNICADO
                        </button>
                        <button className="px-8 py-5 bg-surface-container-low text-on-surface-variant font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-surface-container-high transition-all">
                            GUARDAR BORRADOR
                        </button>
                    </div>
                </div>

                <div className="space-y-8 p-6 bg-surface-container-lowest border border-outline-variant/10 rounded-3xl">
                    <h4 className="text-xs font-black uppercase tracking-widest text-on-surface">Configuración</h4>
                    
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-[9px] font-black uppercase tracking-tighter text-on-surface-variant/40">Destinatarios</label>
                            <select className="w-full px-4 py-3 bg-surface-container-low border-none rounded-xl text-xs font-bold outline-none">
                                <option>Todos los Residentes</option>
                                <option>Solo Propietarios</option>
                                <option>Solo Inquilinos</option>
                                <option>Por Torres</option>
                                <option>Solo Morosos</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[9px] font-black uppercase tracking-tighter text-on-surface-variant/40">Prioridad</label>
                            <div className="flex gap-2">
                                <button className="flex-1 py-2 bg-surface-container-low rounded-lg text-[9px] font-black uppercase border-2 border-transparent hover:border-primary/20">Normal</button>
                                <button className="flex-1 py-2 bg-secondary/10 text-secondary rounded-lg text-[9px] font-black uppercase border-2 border-secondary/20">Alta</button>
                                <button className="flex-1 py-2 bg-error/10 text-error rounded-lg text-[9px] font-black uppercase border-2 border-error/20">Urgente</button>
                            </div>
                        </div>

                        <div className="space-y-2 pt-4 border-t border-outline-variant/5">
                            <label className="text-[9px] font-black uppercase tracking-tighter text-on-surface-variant/40">Canales de Envío</label>
                            <div className="space-y-2">
                                <label className="flex items-center gap-3 p-3 bg-surface-container-low rounded-xl cursor-pointer">
                                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-none bg-white text-primary focus:ring-0" />
                                    <span className="text-[10px] font-bold text-on-surface uppercase">App ResCO</span>
                                </label>
                                <label className="flex items-center gap-3 p-3 bg-surface-container-low rounded-xl cursor-pointer">
                                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-none bg-white text-primary focus:ring-0" />
                                    <span className="text-[10px] font-bold text-on-surface uppercase">Email Masivo</span>
                                </label>
                                <label className="flex items-center gap-3 p-3 bg-surface-container-low rounded-xl cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 rounded border-none bg-white text-primary focus:ring-0" />
                                    <span className="text-[10px] font-bold text-on-surface uppercase">WhatsApp (Opcional)</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
