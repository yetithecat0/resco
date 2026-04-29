'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

export default function ResidentePage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'activity' | 'documents'>('overview');

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Panel del Residente" />

      {/* Content Area - Adjusted for the fixed header height (h-16) */}
      <div className="mt-12 flex-1">
        {/* Page Header */}
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">Panel del Residente</h2>
            <p className="font-body text-on-surface-variant mt-1">Bienvenido vecino, el resumen de su propiedad está listo.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest rounded-md shadow-sm border border-outline-variant/5">
            <div className="data-pulse"></div>
            <span className="text-[10px] font-bold text-on-surface uppercase tracking-widest">Sistema en Vivo</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex border-b border-outline-variant/10">
          {[
            { id: 'overview', label: 'Resumen' },
            { id: 'payments', label: 'Cuotas' },
            { id: 'activity', label: 'Actividad' },
            { id: 'documents', label: 'Documentos' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`
                px-6 py-3 text-sm font-bold transition-all relative
                ${activeTab === tab.id 
                  ? 'text-primary' 
                  : 'text-on-surface-variant hover:text-primary'}
              `}
            >
              {tab.label}
              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-7xl">
          {/* Debt Summary Card */}
          <div className="col-span-12 md:col-span-4 card-lift p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-6">
                <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant/60">Resumen de Cuotas</span>
                <span className="material-symbols-outlined text-primary-container">account_balance_wallet</span>
              </div>
              <h3 className="text-4xl font-headline font-black text-primary">S/ 158.00</h3>
              <p className="text-xs text-on-surface-variant mt-3 leading-relaxed">
                Saldo pendiente para <strong>Abril 2026</strong>. Por favor cancelar antes del 30 de cada mes.
              </p>
            </div>
            
            <div className="mt-8 pt-6 border-t border-outline-variant/10">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider">Último Pago</span>
                <span className="px-2 py-0.5 bg-tertiary-fixed text-on-tertiary-fixed text-[9px] font-black uppercase tracking-tighter rounded">Vecino Puntual</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-black text-on-surface">S/ 167.30</span>
                <span className="text-[10px] font-bold text-tertiary-fixed-variant uppercase">Cancelado</span>
              </div>
            </div>
            
            <button className="mt-8 w-full py-4 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all">
              Pagar Mantenimiento
            </button>
          </div>

          {/* Activity/Tickets Card */}
          <div className="col-span-12 md:col-span-4 card-lift p-8 flex flex-col">
            <div className="flex justify-between items-start mb-8">
              <span className="text-[10px] font-black tracking-widest uppercase text-on-surface-variant/60">Tickets de Gestión</span>
              <span className="material-symbols-outlined text-secondary">confirmation_number</span>
            </div>
            <div className="space-y-6">
              {[
                { id: '8821-B', title: 'Mantenimiento de Ascensor', icon: 'build', status: 'En curso' },
                { id: '8845-C', title: 'Cámaras de Seguridad', icon: 'videocam', status: 'Iniciado' }
              ].map((ticket) => (
                <div key={ticket.id} className="flex flex-col gap-3">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center">
                      <span className="material-symbols-outlined text-xl text-primary">{ticket.icon}</span>
                    </div>
                    <div>
                      <p className="text-sm font-black text-on-surface leading-tight">{ticket.title}</p>
                      <p className="text-[10px] text-on-surface-variant">Ticket #{ticket.id}</p>
                    </div>
                  </div>
                  <div className="bg-surface-container-low px-3 py-2 rounded-lg flex items-center justify-between border border-outline-variant/10">
                    <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase">Estado</span>
                    <span className="px-2 py-0.5 bg-secondary-container/20 text-on-secondary-container text-[9px] font-black uppercase tracking-wider rounded">{ticket.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Card */}
          <div className="col-span-12 md:col-span-4 bg-cta-gradient rounded-xl p-8 flex flex-col text-white shadow-2xl relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-[10px] font-black tracking-widest uppercase opacity-70">Próximos Eventos</p>
                  <h3 className="text-xl font-headline font-black mt-1">Vida en Comunidad</h3>
                </div>
                <span className="material-symbols-outlined text-3xl">self_improvement</span>
              </div>
              <div className="mt-auto space-y-4">
                {[
                  { title: 'Tarde de Yoga', subtitle: 'Sábado 17:00 • Terraza', icon: 'spa' },
                  { title: 'Taller de Arte', subtitle: 'Domingo 11:00 • SUM', icon: 'palette' }
                ].map((event, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/5">
                    <span className="material-symbols-outlined text-xl">{event.icon}</span>
                    <div>
                      <p className="text-sm font-black leading-tight">{event.title}</p>
                      <p className="text-[10px] opacity-70 uppercase tracking-tighter font-bold">{event.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Large News Row */}
          <div className="col-span-12 card-lift overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-2/5 h-56 md:h-auto relative">
              <div className="absolute inset-0 bg-slate-200 animate-pulse"></div>
              {/* Note: In a real app we'd use next/image here */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-black uppercase tracking-widest rounded-md shadow-lg">Noticia</span>
              </div>
            </div>
            <div className="flex-1 p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-[10px] font-black text-secondary-container tracking-widest uppercase">Administración</span>
                <div className="w-1 h-1 rounded-full bg-outline-variant/30"></div>
                <span className="text-[10px] font-bold text-on-surface-variant uppercase">Hace 2 días</span>
              </div>
              <h3 className="text-2xl font-headline font-black text-primary mb-4">Remodelación de Áreas Verdes inicia el próximo lunes</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed max-w-2xl">
                Nuestro proyecto de renovación busca incrementar las áreas verdes en un 40%. Se habilitarán rutas alternas de acceso durante los trabajos.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <button className="flex items-center gap-2 text-primary font-black text-sm group">
                  Leer comunicado completo
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-all">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAB */}
      <button className="fixed bottom-10 right-10 w-14 h-14 rounded-full bg-cta-gradient text-white shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group">
        <span className="material-symbols-outlined font-black">add</span>
        <span className="absolute right-full mr-4 px-3 py-1.5 bg-on-surface text-white text-[10px] font-black uppercase tracking-widest rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Nuevo Ticket</span>
      </button>

      <style jsx global>{`
        .data-pulse {
          width: 8px;
          height: 8px;
          background-color: #8ef7c3;
          border-radius: 50%;
          position: relative;
        }
        .data-pulse::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background-color: inherit;
          border-radius: 50%;
          animation: pulse-ripple 2s infinite ease-out;
        }
        @keyframes pulse-ripple {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(3); opacity: 0; }
        }
      `}</style>
    </div>
  );
}