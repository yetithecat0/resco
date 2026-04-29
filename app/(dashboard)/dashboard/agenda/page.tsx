'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

const weekData = [
  {
    name: 'Lunes',
    date: '27 Abr',
    events: [
      { time: '08:00', title: 'Limpieza Cisternas', area: 'Sótano 2', color: 'bg-secondary' },
      { time: '14:00', title: 'Revisión Extintores', area: 'Torre 1', color: 'bg-error' }
    ]
  },
  {
    name: 'Martes',
    date: '28 Abr',
    events: [
      { time: '09:00', title: 'Mantenimiento Jardín', area: 'Entrada Principal', color: 'bg-tertiary-fixed' },
      { time: '16:00', title: 'Entrega de Recibos', area: 'Recepción', color: 'bg-primary' }
    ]
  },
  {
    name: 'Miércoles',
    date: '29 Abr',
    events: [
      { time: '10:00', title: 'Prueba de Alarmas', area: 'Todo el Edificio', color: 'bg-error' },
      { time: '18:30', title: 'Clase de Aeróbicos', area: 'SUM', color: 'bg-secondary-container' }
    ]
  },
  {
    name: 'Jueves',
    date: '30 Abr',
    isToday: true,
    events: [
      { time: '10:00', title: 'Asamblea General', area: 'Salón Principal', color: 'bg-primary' },
      { time: '15:00', title: 'Corte de Agua Programado', area: 'Torre 4', color: 'bg-error' },
      { time: '19:00', title: 'Cine Vecinal', area: 'Terraza', color: 'bg-secondary-container' }
    ]
  },
  {
    name: 'Viernes',
    date: '01 May',
    events: [
      { time: '09:00', title: 'Fumigación', area: 'Sótanos y Áreas Verdes', color: 'bg-tertiary-fixed' },
      { time: '17:00', title: 'Taller de Pintura Kids', area: 'Zona Niños', color: 'bg-secondary-container' }
    ]
  },
  {
    name: 'Sábado',
    date: '02 May',
    events: [
      { time: '08:00', title: 'Mant. Ascensores', area: 'Todas las Torres', color: 'bg-secondary' },
      { time: '11:00', title: 'Yoga Matutino', area: 'Terraza', color: 'bg-secondary-container' },
      { time: '20:00', title: 'Noche de Karaoke', area: 'SUM', color: 'bg-secondary-container' }
    ]
  },
  {
    name: 'Domingo',
    date: '03 May',
    events: [
      { time: '10:00', title: 'Misa Comunitaria', area: 'Área Social', color: 'bg-tertiary-fixed' }
    ]
  }
];

export default function AgendaPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Agenda Semanal" />

      <div className="pt-20 flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Vista General de la Semana</span>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Calendario de Actividades</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl leading-relaxed">Cronograma completo de eventos, mantenimientos y servicios para toda la semana en curso.</p>
          </div>
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
             <button className="flex-1 md:flex-none px-6 py-2.5 rounded-xl border-2 border-outline-variant/10 text-on-surface-variant font-bold text-sm hover:bg-surface-container-low transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-lg">filter_list</span>
                Filtrar
             </button>
             <button 
              onClick={() => setIsModalOpen(true)}
              className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
             >
                <span className="material-symbols-outlined text-lg">add_circle</span>
                Solicitar Evento
             </button>
          </div>
        </div>

        {/* Weekly Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
           {weekData.map((day) => (
             <div 
               key={day.name} 
               className={`flex flex-col min-h-[450px] rounded-3xl border transition-all ${
                 day.isToday 
                 ? 'bg-surface-bright border-primary/30 shadow-xl shadow-primary/5 ring-1 ring-primary/10' 
                 : 'bg-white border-outline-variant/10'
               }`}
             >
                {/* Day Header */}
                <div className={`p-5 border-b border-outline-variant/5 text-center ${day.isToday ? 'bg-primary/5' : ''} rounded-t-3xl`}>
                   <p className={`text-[10px] font-black uppercase tracking-[0.2em] mb-1 ${day.isToday ? 'text-primary' : 'text-on-surface-variant/50'}`}>
                      {day.name}
                   </p>
                   <p className={`text-xl font-black font-headline ${day.isToday ? 'text-primary' : 'text-on-surface'}`}>
                      {day.date}
                   </p>
                </div>

                {/* Events Container */}
                <div className="flex-1 p-3 space-y-3">
                   {day.events.length > 0 ? (
                     day.events.map((event, idx) => (
                       <div 
                         key={idx} 
                         className="p-3 rounded-2xl bg-surface-container-low border border-outline-variant/5 hover:border-primary/20 hover:bg-white transition-all cursor-pointer group"
                       >
                          <div className="flex items-center gap-2 mb-2">
                             <div className={`w-1.5 h-1.5 rounded-full ${event.color}`}></div>
                             <span className="text-[10px] font-black text-on-surface-variant opacity-60">{event.time}</span>
                          </div>
                          <h5 className="text-[11px] font-black text-on-surface group-hover:text-primary transition-colors leading-tight mb-1">
                             {event.title}
                          </h5>
                          <div className="flex items-center gap-1.5 opacity-60">
                             <span className="material-symbols-outlined text-[12px]">location_on</span>
                             <span className="text-[9px] font-bold uppercase tracking-tight">{event.area}</span>
                          </div>
                       </div>
                     ))
                   ) : (
                     <div className="h-full flex flex-col items-center justify-center opacity-20 py-10">
                        <span className="material-symbols-outlined text-3xl mb-2">event_busy</span>
                        <p className="text-[10px] font-black uppercase tracking-widest">Sin eventos</p>
                     </div>
                   )}
                </div>

                {/* Day Footer/Quick Action */}
                <div className="p-3">
                   <button className="w-full py-2 bg-surface-container-high rounded-xl text-[9px] font-black uppercase tracking-widest text-on-surface-variant hover:bg-primary hover:text-white transition-all">
                      Detalles día
                   </button>
                </div>
             </div>
           ))}
        </div>

        {/* Legend & Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2 flex flex-wrap gap-4 items-center p-6 bg-surface-container-low/50 rounded-[2rem] border border-outline-variant/10">
              <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mr-2">Tipo de Actividad:</span>
              {[
                { label: 'Administración', color: 'bg-primary' },
                { label: 'Mantenimiento', color: 'bg-secondary' },
                { label: 'Urgencias', color: 'bg-error' },
                { label: 'Bienestar', color: 'bg-tertiary-fixed' },
                { label: 'Social', color: 'bg-secondary-container' },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-full border border-outline-variant/10 shadow-sm">
                   <div className={`w-2 h-2 rounded-full ${c.color}`}></div>
                   <span className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant">{c.label}</span>
                </div>
              ))}
           </div>
           
           <div className="card-lift p-6 !bg-cta-gradient text-white flex items-center justify-between">
              <div>
                 <h4 className="text-sm font-black uppercase tracking-widest mb-1">Actividades Hoy</h4>
                 <p className="text-2xl font-black font-headline">03 Pendientes</p>
              </div>
              <span className="material-symbols-outlined text-4xl opacity-50">pending_actions</span>
           </div>
        </div>
      </div>

      {/* Request Event Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-2 block">Nueva Solicitud</span>
                  <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Solicitar Evento</h3>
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
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Nombre del Evento</label>
                  <input type="text" placeholder="Ej: Cumpleaños de Sofía" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Fecha</label>
                    <input type="date" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Hora de Inicio</label>
                    <input type="time" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Área Común</label>
                    <select className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm appearance-none cursor-pointer">
                      <option>SUM (Salón de Usos Múltiples)</option>
                      <option>Terraza / Zona de Parrillas</option>
                      <option>Piscina (Área social)</option>
                      <option>Sala de Cine</option>
                      <option>Gimnasio (Clase grupal)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Número de Invitados</label>
                    <input type="number" placeholder="0" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Comentarios / Requerimientos</label>
                  <textarea rows={3} placeholder="Sillas adicionales, parlantes, catering, etc..." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm resize-none"></textarea>
                </div>

                <div className="flex items-start gap-3 p-4 bg-secondary/5 rounded-2xl border border-secondary/10">
                   <span className="material-symbols-outlined text-secondary text-sm">info</span>
                   <p className="text-[10px] font-bold text-on-surface-variant/70 leading-relaxed">
                     Sujeto a disponibilidad y reglamento interno. La administración confirmará su solicitud en un plazo máximo de 24 horas.
                   </p>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 rounded-2xl bg-cta-gradient text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                >
                  ENVIAR SOLICITUD
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
