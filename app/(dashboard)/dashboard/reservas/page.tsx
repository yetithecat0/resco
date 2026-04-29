'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

const areas = [
  { 
    id: '1', 
    name: 'Salón de Usos Múltiples (SUM)', 
    capacity: '50 personas', 
    price: 'S/ 100.00', 
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=400&h=250',
    available: true,
    rules: 'No ruidos molestos después de las 11 PM.'
  },
  { 
    id: '2', 
    name: 'Piscina Panorámica', 
    capacity: '20 personas', 
    price: 'Gratuito', 
    image: '/assets/amenities/piscina.jpeg',
    available: true,
    rules: 'Uso obligatorio de ropa de baño y ducha previa.'
  },
  { 
    id: '3', 
    name: 'Zona de Parrillas (BBQ)', 
    capacity: '10 personas', 
    price: 'S/ 30.00', 
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400&h=250',
    available: false,
    rules: 'Reserva con 48h de anticipación. Limpieza no incluida.'
  },
  { 
    id: '4', 
    name: 'Gimnasio Equipado', 
    capacity: '15 personas', 
    price: 'Gratuito', 
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400&h=250',
    available: true,
    rules: 'Uso máximo de 90 min por residente.'
  },
];

const myReservations = [
  { id: 'R1', area: 'Gimnasio', date: 'Mañana, 07:00 AM', status: 'Confirmado' },
  { id: 'R2', area: 'Zona de Parrillas', date: 'Sáb 02 May, 01:00 PM', status: 'Pendiente Pago' },
];

export default function ReservasPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedArea, setSelectedArea] = useState<any>(null);

  const handleReserveClick = (area: any) => {
    setSelectedArea(area);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Reserva de Áreas Comunes" />

      <div className="pt-20 flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Gestión de Espacios</span>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Disfrute su Condominio</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl">Reserve las instalaciones del edificio de forma rápida y transparente. Revise disponibilidad y reglamentos al instante.</p>
          </div>
          <div className="flex gap-3">
             <button className="px-6 py-2.5 rounded-xl border-2 border-outline-variant/10 text-on-surface-variant font-bold text-sm hover:bg-surface-container-low transition-all">
                Reglamento General
             </button>
             <button className="px-6 py-2.5 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                Mis Solicitudes
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
           {/* Areas Grid */}
           <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {areas.map((area) => (
                <div key={area.id} className="card-lift !bg-white group overflow-hidden flex flex-col">
                   <div className="relative h-44 w-full overflow-hidden">
                      <img 
                        src={area.image} 
                        alt={area.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 right-4">
                         <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-lg ${
                           area.available ? 'bg-tertiary-fixed' : 'bg-error'
                         }`}>
                            {area.available ? 'Disponible' : 'Ocupado'}
                         </span>
                      </div>
                   </div>
                   <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-black text-on-surface group-hover:text-primary transition-colors mb-2">{area.name}</h3>
                      <div className="flex items-center gap-4 mb-4">
                         <div className="flex items-center gap-1.5 text-on-surface-variant">
                            <span className="material-symbols-outlined text-sm">groups</span>
                            <span className="text-[10px] font-bold uppercase tracking-tight">{area.capacity}</span>
                         </div>
                         <div className="flex items-center gap-1.5 text-primary">
                            <span className="material-symbols-outlined text-sm font-black">payments</span>
                            <span className="text-[10px] font-black uppercase tracking-tight">{area.price}</span>
                         </div>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed mb-6 opacity-70 italic line-clamp-2">
                         "{area.rules}"
                      </p>
                      <button 
                        onClick={() => handleReserveClick(area)}
                        disabled={!area.available}
                        className={`mt-auto w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all ${
                          area.available 
                          ? 'bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-white' 
                          : 'bg-surface-container-low text-on-surface-variant/30 cursor-not-allowed'
                        }`}
                      >
                         {area.available ? 'Reservar Espacio' : 'No Disponible'}
                      </button>
                   </div>
                </div>
              ))}
           </div>

           {/* Sidebar: Status & Upcoming */}
           <div className="lg:col-span-4 space-y-6">
              <div className="card-lift p-8 !bg-white">
                 <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant/70 mb-8 flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">calendar_month</span>
                    Mis Reservas
                 </h3>
                 <div className="space-y-4">
                    {myReservations.map((res) => (
                      <div key={res.id} className="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/5 group hover:bg-white transition-all cursor-pointer">
                         <div className="flex justify-between items-start mb-3">
                            <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{res.area}</p>
                            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                              res.status === 'Confirmado' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 'bg-secondary-fixed/10 text-secondary-fixed'
                            }`}>
                               {res.status}
                            </span>
                         </div>
                         <p className="text-xs font-bold text-on-surface-variant/60 flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm">schedule</span>
                            {res.date}
                         </p>
                      </div>
                    ))}
                 </div>
                 <button className="w-full mt-8 py-3 bg-primary/5 text-primary rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                    Ver Historial Completo
                 </button>
              </div>

              <div className="card-lift p-8 !bg-cta-gradient text-white">
                 <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                       <span className="material-symbols-outlined text-2xl">verified_user</span>
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Estado de Cuenta</p>
                       <p className="text-lg font-black leading-tight">Sin Deudas</p>
                    </div>
                 </div>
                 <p className="text-xs opacity-80 leading-relaxed mb-6">
                    Usted se encuentra al día en sus cuotas. Tiene acceso ilimitado a todas las áreas comunes del condominio.
                 </p>
                 <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-full"></div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Reservation Modal */}
      {isModalOpen && selectedArea && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 md:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-2 block">Nueva Solicitud</span>
                  <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">{selectedArea.name}</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="mb-8 p-6 bg-primary/5 rounded-[2rem] border border-primary/10">
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm">
                       <span className="material-symbols-outlined">info</span>
                    </div>
                    <div>
                       <p className="text-[10px] font-black uppercase tracking-widest text-primary/60 mb-1">Costo de Reserva</p>
                       <p className="text-xl font-black text-primary">{selectedArea.price}</p>
                    </div>
                 </div>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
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

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Comentarios Adicionales</label>
                  <textarea rows={3} placeholder="¿Algún requerimiento especial?" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm resize-none"></textarea>
                </div>

                <div className="p-5 bg-surface-container-lowest border border-outline-variant/10 rounded-2xl">
                   <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-secondary text-lg">fact_check</span>
                      <p className="text-[11px] text-on-surface-variant leading-relaxed">
                        Al confirmar, usted acepta el cumplimiento del <span className="font-bold">Reglamento General</span> y autoriza el cargo de <span className="font-bold">{selectedArea.price}</span> en su próximo recibo de mantenimiento.
                      </p>
                   </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 rounded-2xl bg-cta-gradient text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                >
                  CONFIRMAR RESERVA
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
