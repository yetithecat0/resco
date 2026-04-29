'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

const tickets = [
  { 
    id: 'T-0452', 
    title: 'Fuga de agua en pasadizo piso 5', 
    category: 'Mantenimiento', 
    priority: 'Alta', 
    status: 'En Proceso', 
    date: 'Hace 2h',
    update: 'Técnico en camino'
  },
  { 
    id: 'T-0448', 
    title: 'Luz intermitente en sótano 1', 
    category: 'Electricidad', 
    priority: 'Media', 
    status: 'Pendiente', 
    date: 'Ayer',
    update: 'Asignado a servicios'
  },
  { 
    id: 'T-0440', 
    title: 'Ruido excesivo dpto 804', 
    category: 'Convivencia', 
    priority: 'Baja', 
    status: 'Resuelto', 
    date: '25 Abr',
    update: 'Seguridad intervino'
  },
  { 
    id: 'T-0435', 
    title: 'Falla botón ascensor B', 
    category: 'Técnico', 
    priority: 'Alta', 
    status: 'Resuelto', 
    date: '20 Abr',
    update: 'Repuesto cambiado'
  },
];

export default function TicketsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Gestión de Incidencias" />

      <div className="pt-20 flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Soporte Técnico y Convivencia</span>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Tickets de Atención</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl">Reporte cualquier desperfecto en las áreas comunes o problemas de convivencia. Seguimiento en tiempo real hasta su resolución.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">report_problem</span>
            Reportar Incidencia
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
           <div className="card-lift p-8 !bg-white border-l-4 border-error">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-2">Tickets Abiertos</p>
              <h3 className="text-3xl font-black font-headline text-on-surface">02</h3>
              <p className="text-[10px] text-error font-bold mt-2 uppercase">Requieren atención urgente</p>
           </div>
           <div className="card-lift p-8 !bg-white border-l-4 border-tertiary-fixed">
              <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-2">Resueltos este mes</p>
              <h3 className="text-3xl font-black font-headline text-on-surface">15</h3>
              <p className="text-[10px] text-tertiary-fixed-variant font-bold mt-2 uppercase">Eficiencia del 94%</p>
           </div>
           <div className="card-lift p-8 !bg-cta-gradient text-white">
              <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Tiempo Promedio</p>
              <h3 className="text-3xl font-black font-headline">4.5 h</h3>
              <p className="text-[10px] opacity-60 font-bold mt-2 uppercase tracking-tighter">Resolución de reportes</p>
           </div>
        </div>

        {/* Tickets List */}
        <div className="bg-white rounded-3xl border border-outline-variant/10 overflow-hidden mb-10">
           <table className="w-full text-left">
              <thead>
                 <tr className="bg-surface-container-low/30 border-b border-outline-variant/10">
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Código / Incidencia</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 text-center">Prioridad</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 text-center">Estado</th>
                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 text-right">Última Actualización</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                 {tickets.map((t) => (
                   <tr key={t.id} className="hover:bg-surface-container-low/20 transition-colors group">
                      <td className="px-8 py-5">
                         <div className="flex items-center gap-4">
                            <div className="text-[10px] font-black text-primary bg-primary/5 px-2 py-1 rounded">
                               {t.id}
                            </div>
                            <div>
                               <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{t.title}</p>
                               <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mt-1">{t.category}</p>
                            </div>
                         </div>
                      </td>
                      <td className="px-8 py-5 text-center">
                         <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                           t.priority === 'Alta' ? 'bg-error/10 text-error' : 
                           t.priority === 'Media' ? 'bg-secondary/10 text-secondary' : 
                           'bg-surface-container-high text-on-surface-variant'
                         }`}>
                            {t.priority}
                         </span>
                      </td>
                      <td className="px-8 py-5 text-center">
                         <div className="flex flex-col items-center gap-1">
                            <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                              t.status === 'En Proceso' ? 'bg-primary/10 text-primary' : 
                              t.status === 'Pendiente' ? 'bg-secondary-fixed/10 text-secondary-fixed' : 
                              'bg-tertiary-fixed/10 text-tertiary-fixed-variant'
                            }`}>
                               {t.status}
                            </span>
                            <p className="text-[9px] font-medium text-on-surface-variant/60 italic">"{t.update}"</p>
                         </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                         <span className="text-xs font-medium text-on-surface-variant/70">{t.date}</span>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>

        {/* Feedback Section */}
        <div className="p-8 bg-surface-container-low/50 border border-outline-variant/10 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                 <span className="material-symbols-outlined text-3xl">sentiment_very_satisfied</span>
              </div>
              <div>
                 <h4 className="text-sm font-black text-on-surface mb-1">Su opinión nos ayuda a mejorar</h4>
                 <p className="text-xs text-on-surface-variant leading-relaxed opacity-80">
                    Al cerrar un ticket, no olvide calificar la atención del personal técnico. Esto nos permite mantener el estándar de calidad del condominio.
                 </p>
              </div>
           </div>
           <button className="px-6 py-3 border-2 border-outline-variant/10 rounded-xl text-xs font-black text-on-surface-variant hover:bg-white transition-all uppercase tracking-widest">
              Ver Historial de Calificaciones
           </button>
        </div>
      </div>

      {/* Report Incident Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-2 block">Nuevo Ticket de Soporte</span>
                  <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Reportar Incidencia</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Título de la Incidencia</label>
                  <input type="text" placeholder="Ej: Filtración de agua en techo de cochera" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Categoría</label>
                    <select className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm appearance-none cursor-pointer">
                      <option>Mantenimiento</option>
                      <option>Electricidad</option>
                      <option>Limpieza</option>
                      <option>Seguridad / Convivencia</option>
                      <option>Ascensores</option>
                      <option>Áreas Comunes</option>
                      <option>Otros</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Urgencia</label>
                    <select className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm appearance-none cursor-pointer">
                      <option>Baja</option>
                      <option>Media</option>
                      <option>Alta (Urgente)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Descripción Detallada</label>
                  <textarea rows={4} placeholder="Describa el problema con el mayor detalle posible..." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm resize-none" required></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Evidencia (Fotos / Video)</label>
                  <label className="p-8 border-2 border-dashed border-outline-variant/30 rounded-3xl flex flex-col items-center justify-center gap-3 hover:border-primary/30 transition-all cursor-pointer group">
                    <input 
                      type="file" 
                      accept="image/*,video/*" 
                      multiple 
                      className="hidden" 
                      onChange={handleFileChange}
                    />
                    <span className="material-symbols-outlined text-3xl text-on-surface-variant/30 group-hover:text-primary transition-colors">
                      {selectedFiles.length > 0 ? 'check_circle' : 'add_a_photo'}
                    </span>
                    <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">
                      {selectedFiles.length > 0 
                        ? `${selectedFiles.length} archivos seleccionados` 
                        : 'Subir Foto o Video de la incidencia'}
                    </p>
                  </label>
                  {selectedFiles.length > 0 && (
                    <div className="flex gap-2 mt-2 overflow-x-auto pb-2 no-scrollbar">
                      {selectedFiles.map((file, idx) => (
                        <div key={idx} className="px-3 py-1 bg-primary/10 text-primary rounded-lg text-[9px] font-black whitespace-nowrap">
                          {file.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 rounded-2xl bg-cta-gradient text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                >
                  ENVIAR REPORTE
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
