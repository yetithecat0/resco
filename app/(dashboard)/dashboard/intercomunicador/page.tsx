'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

const accessHistory = [
  { id: '1', type: 'Visitante', name: 'Roberto Gómez', date: 'Hoy, 10:45 AM', detail: 'DNI: 45892XXX', status: 'Ingreso' },
  { id: '2', type: 'Delivery', name: 'Rappi - Pizza Hut', date: 'Ayer, 08:20 PM', detail: 'Pedido #4521', status: 'Entregado' },
  { id: '3', type: 'Servicio', name: 'Claro Perú', date: '25 Abr, 11:00 AM', detail: 'Mantenimiento Fibra', status: 'Salida' },
  { id: '4', type: 'Visitante', name: 'Ana María Prada', date: '24 Abr, 04:15 PM', detail: 'DNI: 09223XXX', status: 'Ingreso' },
];

const recentMessages = [
  { id: 1, from: 'Administración', text: 'Se ha programado limpieza de tanques...', time: 'Hace 1h' },
  { id: 2, from: 'Seguridad', text: 'Su pedido de farmacia ha llegado a portería.', time: 'Hace 3h' },
];

const emergencyContacts = [
  { name: 'Serenazgo Jesús María', number: '01 614-1212', icon: 'security' },
  { name: 'Policia Nacional del Perú', number: '105', icon: 'local_police' },
  { name: 'Bomberos del Perú', number: '116', icon: 'fire_truck' },
  { name: 'Línea 100 (Emergencia Mujer)', number: '100', icon: 'support_agent' },
  { name: 'SAMU (Atención Médica)', number: '106', icon: 'medical_services' },
  { name: 'Estafas Electrónicas (Divindat)', number: '1818', icon: 'phonelink_lock' },
  { name: 'Susalud (Orientación Salud)', number: '113', icon: 'health_and_safety' },
  { name: 'EsSalud en Línea', number: '01 411-8000', icon: 'contact_phone' },
  { name: 'Cruz Roja Peruana', number: '01 266-0481', icon: 'medical_information' },
  { name: 'Defensa Civil (Indeci)', number: '110', icon: 'campaign' },
];

export default function IntercomunicadorPage() {
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Intercomunicador Digital" />

      <div className="pt-20 flex-1">
        <div className="mb-10">
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Centro de Control de Unidad</span>
          <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Intercomunicador y Accesos</h2>
          <p className="text-on-surface-variant mt-2 max-w-xl">Gestión inmediata de seguridad, comunicación directa con administración y control de visitas en tiempo real.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           {/* Main Actions Column */}
           <div className="lg:col-span-8 space-y-8">
              {/* Primary Action Buttons */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <button className="card-lift p-8 !bg-white border-b-4 border-primary group flex flex-col items-center text-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                       <span className="material-symbols-outlined text-4xl">phone_in_talk</span>
                    </div>
                    <div>
                       <h3 className="font-black text-on-surface text-lg">Llamar a Conserjería</h3>
                       <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mt-1">Línea Directa 24/7</p>
                    </div>
                 </button>

                 <button className="card-lift p-8 !bg-white border-b-4 border-secondary group flex flex-col items-center text-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                       <span className="material-symbols-outlined text-4xl">forum</span>
                    </div>
                    <div>
                       <h3 className="font-black text-on-surface text-lg">Chat Administración</h3>
                       <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest mt-1">Consultas y Reclamos</p>
                    </div>
                 </button>

                 <button 
                  onClick={() => setIsEmergencyModalOpen(true)}
                  className="p-8 bg-[#ba1a1a] rounded-xl border-b-4 border-[#93000a] group flex flex-col items-center text-center gap-4 hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(186,26,26,0.3)] hover:shadow-[0_12px_40px_-12px_rgba(186,26,26,0.4)]"
                 >
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#ba1a1a] transition-all duration-300 shadow-xl shadow-black/10">
                       <span className="material-symbols-outlined text-4xl font-black">emergency_home</span>
                    </div>
                    <div className="text-white">
                       <h3 className="font-black text-lg">PÁNICO Y EMERGENCIAS</h3>
                       <p className="text-[10px] font-black uppercase tracking-widest mt-1 opacity-80">Alerta Inmediata</p>
                    </div>
                 </button>
              </div>

              {/* Secondary: Recent Messages List */}
              <div className="card-lift p-8 !bg-white">
                 <div className="flex justify-between items-center mb-8">
                    <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant/70 flex items-center gap-2">
                       <span className="material-symbols-outlined text-lg">mail</span>
                       Mensajes Recientes
                    </h3>
                    <button className="text-xs font-black text-primary hover:underline">Ver todos</button>
                 </div>
                 <div className="space-y-4">
                    {recentMessages.map((msg) => (
                      <div key={msg.id} className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/5 flex items-start justify-between group cursor-pointer hover:bg-surface-container-high transition-all">
                         <div className="flex items-start gap-4">
                            <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shadow-[0_0_8px_rgba(var(--primary-rgb),0.5)]"></div>
                            <div>
                               <p className="text-xs font-black text-on-surface mb-1">{msg.from}</p>
                               <p className="text-sm text-on-surface-variant leading-relaxed line-clamp-1">{msg.text}</p>
                            </div>
                         </div>
                         <span className="text-[10px] font-bold text-on-surface-variant/40 whitespace-nowrap">{msg.time}</span>
                      </div>
                    ))}
                 </div>
              </div>
           </div>

           {/* Access History Sidebar */}
           <div className="lg:col-span-4 space-y-6">
              <div className="card-lift p-8 !bg-white h-full">
                 <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant/70 mb-8 flex items-center gap-2">
                    <span className="material-symbols-outlined text-lg">history</span>
                    Historial de Accesos
                 </h3>
                 <div className="space-y-8 relative">
                    {/* Vertical line connector */}
                    <div className="absolute left-[19px] top-2 bottom-2 w-[1px] bg-outline-variant/20"></div>

                    {accessHistory.map((item) => (
                      <div key={item.id} className="relative pl-12">
                         <div className={`absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-sm border-2 border-white ${
                           item.type === 'Visitante' ? 'bg-primary/10 text-primary' : 
                           item.type === 'Delivery' ? 'bg-secondary/10 text-secondary' : 
                           'bg-tertiary-fixed/10 text-tertiary-fixed-variant'
                         }`}>
                            <span className="material-symbols-outlined text-lg">
                               {item.type === 'Visitante' ? 'person' : item.type === 'Delivery' ? 'local_shipping' : 'engineering'}
                            </span>
                         </div>
                         <div className="flex flex-col">
                            <div className="flex justify-between items-start mb-1">
                               <p className="text-sm font-black text-on-surface">{item.name}</p>
                               <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                 item.status === 'Ingreso' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 'bg-surface-container-high text-on-surface-variant'
                               }`}>
                                  {item.status}
                               </span>
                            </div>
                            <p className="text-[11px] font-bold text-on-surface-variant/60">{item.detail}</p>
                            <p className="text-[10px] font-medium text-on-surface-variant/40 mt-1 uppercase tracking-tighter">{item.date}</p>
                         </div>
                      </div>
                    ))}
                 </div>
                 
                 <button className="w-full mt-10 py-3 bg-surface-container-low text-on-surface-variant rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-on-surface hover:text-surface transition-all">
                    Descargar Registro Mensual
                 </button>
              </div>
           </div>
        </div>
      </div>

      {/* Emergency Modal */}
      {isEmergencyModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsEmergencyModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-10">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-error text-white flex items-center justify-center shadow-lg shadow-error/20">
                    <span className="material-symbols-outlined text-3xl">emergency</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-error mb-1 block">Atención Inmediata</span>
                    <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Contactos de Emergencia</h3>
                  </div>
                </div>
                <button 
                  onClick={() => setIsEmergencyModalOpen(false)}
                  className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2 no-scrollbar">
                {emergencyContacts.map((contact, index) => (
                  <a 
                    key={index}
                    href={`tel:${contact.number}`}
                    className="p-5 rounded-2xl bg-surface-container-low border border-outline-variant/10 flex items-center justify-between group hover:bg-error hover:border-error transition-all duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-error shadow-sm group-hover:bg-white/20 group-hover:text-white transition-all">
                        <span className="material-symbols-outlined">{contact.icon}</span>
                      </div>
                      <div>
                        <p className="text-xs font-black text-on-surface group-hover:text-white mb-0.5 leading-tight">{contact.name}</p>
                        <p className="text-sm font-black text-error group-hover:text-white/90">{contact.number}</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant group-hover:text-white opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">call</span>
                  </a>
                ))}
              </div>

              <div className="mt-8 p-6 bg-error/5 rounded-3xl border border-error/10 flex items-center gap-4">
                 <span className="material-symbols-outlined text-error">info</span>
                 <p className="text-[11px] font-medium text-error leading-relaxed">
                    Recuerde que el uso indebido de las líneas de emergencia está sujeto a sanciones. Utilice estos números solo en situaciones críticas.
                 </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
