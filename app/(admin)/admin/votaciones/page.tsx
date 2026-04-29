'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

// Mock data for Votaciones
const activeVotaciones = [
  { 
    id: '1', 
    titulo: 'Pintado de Fachada 2026', 
    status: 'Activa', 
    votos: 142, 
    totalUnidades: 192, 
    quorum: 73.9, 
    fin: '30/04/2026',
    opciones: [
      { label: 'Azul Real', votos: 45, color: '#2980b9' },
      { label: 'Beige Arena', votos: 68, color: '#d4c5a1' },
      { label: 'Verde Esmeralda', votos: 29, color: '#27ae60' }
    ]
  },
  { 
    id: '2', 
    titulo: 'Cambio de Administrador', 
    status: 'Cerrada', 
    votos: 180, 
    totalUnidades: 192, 
    quorum: 93.7, 
    fin: '15/03/2026',
    opciones: [
      { label: 'Aprobado', votos: 150, color: '#00d98b' },
      { label: 'Rechazado', votos: 30, color: '#ba1a1a' }
    ]
  }
];

export default function AdminVotacionesPage() {
  const [activeTab, setActiveTab] = useState('list'); // 'list', 'create', 'results'
  const [selectedVotacion, setSelectedVotacion] = useState(activeVotaciones[0]);

  return (
    <div className="flex flex-col">
      <AdminHeader title="Procesos Electorales" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-fixed/5 border border-tertiary-fixed/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed animate-pulse"></span>
               <span className="text-[10px] font-black text-tertiary-fixed-variant uppercase tracking-widest">Democracia Digital</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Decisiones en Comunidad</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Gestione asambleas virtuales, votaciones de junta y consultas vecinales con quórum legal.</p>
          </div>
          
          <div className="flex gap-3">
             <button 
                onClick={() => setActiveTab('create')}
                className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2"
             >
                <span className="material-symbols-outlined text-lg">add_circle</span>
                NUEVA VOTACIÓN
             </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-8 border-b border-outline-variant/10 mb-8">
            <button 
                onClick={() => setActiveTab('list')}
                className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === 'list' ? 'text-primary' : 'text-on-surface-variant/40 hover:text-on-surface-variant'}`}
            >
                Procesos Activos
                {activeTab === 'list' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"></div>}
            </button>
            <button 
                onClick={() => setActiveTab('results')}
                className={`pb-4 text-xs font-black uppercase tracking-widest transition-all relative ${activeTab === 'results' ? 'text-primary' : 'text-on-surface-variant/40 hover:text-on-surface-variant'}`}
            >
                Resultados y Quórum
                {activeTab === 'results' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"></div>}
            </button>
        </div>

        {activeTab === 'list' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeVotaciones.map((v) => (
                    <div key={v.id} className="card-lift p-8 !bg-white border border-outline-variant/5">
                        <div className="flex justify-between items-start mb-6">
                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${v.status === 'Activa' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 'bg-on-surface-variant/10 text-on-surface-variant'}`}>
                                {v.status}
                            </span>
                            <span className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">Fin: {v.fin}</span>
                        </div>
                        <h3 className="text-xl font-black text-on-surface font-headline mb-2">{v.titulo}</h3>
                        <p className="text-sm text-on-surface-variant mb-6">Elección oficial de la junta de propietarios para la mejora de infraestructura.</p>
                        
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                                <span className="text-on-surface-variant/60">Quórum Alcanzado</span>
                                <span className="text-primary">{v.quorum}%</span>
                            </div>
                            <div className="w-full h-2 bg-surface-container-low rounded-full overflow-hidden">
                                <div className="h-full bg-primary" style={{ width: `${v.quorum}%` }}></div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center pt-6 border-t border-outline-variant/10">
                            <span className="text-[10px] font-bold text-on-surface-variant/40 uppercase">{v.votos} votos registrados</span>
                            <button 
                                onClick={() => { setSelectedVotacion(v); setActiveTab('results'); }}
                                className="text-xs font-black text-primary hover:underline transition-all uppercase tracking-widest"
                            >
                                Ver Detalle
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        )}

        {activeTab === 'results' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Results List */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="card-lift p-8 !bg-white">
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant mb-8">Conteo de Votos</h4>
                        <div className="space-y-8">
                            {selectedVotacion.opciones.map((opt, i) => {
                                const perc = (opt.votos / selectedVotacion.votos * 100).toFixed(1);
                                return (
                                    <div key={i} className="space-y-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm font-black text-on-surface">{opt.label}</span>
                                            <span className="text-xs font-bold text-on-surface-variant/60">{opt.votos} ({perc}%)</span>
                                        </div>
                                        <div className="w-full h-3 bg-surface-container-low rounded-lg overflow-hidden">
                                            <div className="h-full" style={{ width: `${perc}%`, backgroundColor: opt.color }}></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="mt-10 pt-6 border-t border-outline-variant/10 flex justify-between items-center">
                            <span className="text-[10px] font-black uppercase text-on-surface-variant/40">Total Votos</span>
                            <span className="text-lg font-black text-on-surface">{selectedVotacion.votos}</span>
                        </div>
                    </div>

                    <button className="w-full py-4 bg-on-surface text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3">
                        <span className="material-symbols-outlined">picture_as_pdf</span>
                        GENERAR ACTA PDF
                    </button>
                </div>

                {/* Participation Map (Mocked) */}
                <div className="lg:col-span-2 card-lift p-8 !bg-white">
                    <div className="flex justify-between items-center mb-8">
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-on-surface-variant">Mapa de Participación</h4>
                        <div className="flex gap-2">
                            <button className="px-3 py-1 rounded-lg bg-primary text-white text-[10px] font-black">TORRE 1</button>
                            <button className="px-3 py-1 rounded-lg bg-surface-container-low text-on-surface-variant text-[10px] font-black hover:bg-surface-container-high transition-all">TORRE 2</button>
                            <button className="px-3 py-1 rounded-lg bg-surface-container-low text-on-surface-variant text-[10px] font-black hover:bg-surface-container-high transition-all">TORRE 3</button>
                        </div>
                    </div>
                    
                    {/* Grid of units (simplified) */}
                    <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                        {Array.from({ length: 32 }).map((_, i) => {
                            const voted = Math.random() > 0.3;
                            return (
                                <div 
                                    key={i} 
                                    className={`aspect-square rounded-xl flex flex-col items-center justify-center border transition-all cursor-pointer group relative ${voted ? 'bg-tertiary-fixed/5 border-tertiary-fixed/20' : 'bg-surface-container-low border-outline-variant/10 hover:border-primary/30'}`}
                                >
                                    <span className="text-[10px] font-black text-on-surface-variant">{101 + i}</span>
                                    {voted ? (
                                        <span className="material-symbols-outlined text-tertiary-fixed text-sm mt-1">check_circle</span>
                                    ) : (
                                        <div className="opacity-0 group-hover:opacity-100 absolute inset-0 bg-primary/90 rounded-xl flex items-center justify-center text-white transition-opacity">
                                            <span className="material-symbols-outlined text-lg">chat</span>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-8 flex gap-6 justify-center">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-tertiary-fixed shadow-[0_0_8px_#00d98b]"></div>
                            <span className="text-[10px] font-black uppercase text-on-surface-variant/60 tracking-widest">Ya Votó</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-surface-container-low border border-outline-variant/10"></div>
                            <span className="text-[10px] font-black uppercase text-on-surface-variant/60 tracking-widest">Pendiente</span>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'create' && (
            <div className="max-w-3xl mx-auto card-lift p-10 !bg-white">
                <div className="flex justify-between items-center mb-10">
                    <h3 className="text-2xl font-black font-headline text-on-surface">Configurar Nueva Votación</h3>
                    <button onClick={() => setActiveTab('list')} className="w-10 h-10 rounded-full hover:bg-surface-container-low flex items-center justify-center transition-all">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="space-y-8">
                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Título del Proceso</label>
                        <input type="text" placeholder="Ej. Aprobación de Presupuesto Extraordinario" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Descripción y Base Legal</label>
                        <textarea rows={4} placeholder="Indique los motivos y el quórum requerido según reglamento..." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Fecha de Cierre</label>
                            <input type="date" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Quórum Requerido (%)</label>
                            <input type="number" defaultValue={50.1} className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Opciones de Respuesta</label>
                        <div className="space-y-3">
                            <div className="flex gap-3">
                                <input type="text" defaultValue="Opción A" className="flex-1 px-5 py-3 bg-surface-container-low border-none rounded-xl outline-none font-bold focus:ring-2 focus:ring-primary/10" />
                                <button className="w-12 h-12 rounded-xl bg-error/5 text-error flex items-center justify-center hover:bg-error hover:text-white transition-all"><span className="material-symbols-outlined">delete</span></button>
                            </div>
                            <div className="flex gap-3">
                                <input type="text" defaultValue="Opción B" className="flex-1 px-5 py-3 bg-surface-container-low border-none rounded-xl outline-none font-bold focus:ring-2 focus:ring-primary/10" />
                                <button className="w-12 h-12 rounded-xl bg-error/5 text-error flex items-center justify-center hover:bg-error hover:text-white transition-all"><span className="material-symbols-outlined">delete</span></button>
                            </div>
                            <button className="w-full py-3 border-2 border-dashed border-outline-variant/30 rounded-xl text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 hover:border-primary/30 hover:text-primary transition-all">
                                + AÑADIR OPCIÓN
                            </button>
                        </div>
                    </div>

                    <button className="w-full py-5 bg-cta-gradient text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all mt-6">
                        PUBLICAR PROCESO ELECTORAL
                    </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
