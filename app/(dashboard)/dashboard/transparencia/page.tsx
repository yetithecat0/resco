'use client';

import DashboardHeader from '@/components/dashboard/header';

const documents = [
  { id: '1', name: 'Estado de Cuenta - BCP Abril', type: 'Banco', date: '25 Abr 2026', size: '1.2 MB', status: 'Verificado' },
  { id: '2', name: 'Factura Enel - Alumbrado Público', type: 'Servicio', date: '22 Abr 2026', size: '450 KB', status: 'Pagado' },
  { id: '3', name: 'Contrato Seguridad "Halcones"', type: 'Contrato', date: '15 Abr 2026', size: '2.8 MB', status: 'Vigente' },
  { id: '4', name: 'Recibo Sedapal - Marzo 2026', type: 'Servicio', date: '10 Abr 2026', size: '380 KB', status: 'Pagado' },
  { id: '5', name: 'Mantenimiento de Ascensores Otis', type: 'Mantenimiento', date: '05 Abr 2026', size: '1.5 MB', status: 'Completado' },
];

export default function TransparenciaPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Centro de Transparencia" />

      <div className="pt-20 flex-1">
        <div className="mb-10">
          <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Finanzas y Cumplimiento</span>
          <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Transparencia Total</h2>
          <p className="text-on-surface-variant mt-2 max-w-xl">Acceso auditado a cada movimiento financiero, contrato y factura del condominio. Generando confianza a través de la visibilidad.</p>
        </div>

        {/* Financial Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="card-lift p-8 !bg-white border-l-4 border-primary">
            <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-2">Saldo en Caja Chica</p>
            <h3 className="text-3xl font-black font-headline text-primary">S/ 12,450.80</h3>
            <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-tertiary-fixed">
              <span className="material-symbols-outlined text-sm">check_circle</span>
              CONCILIADO AL 27/04
            </div>
          </div>
          <div className="card-lift p-8 !bg-white">
            <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-2">Gastos del Mes (Abril)</p>
            <h3 className="text-3xl font-black font-headline text-on-surface">S/ 8,120.00</h3>
            <p className="text-[10px] text-on-surface-variant/60 mt-2 uppercase tracking-tight">12 Facturas registradas</p>
          </div>
          <div className="card-lift p-8 !bg-cta-gradient text-white">
            <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Próxima Auditoría</p>
            <h3 className="text-2xl font-black font-headline">15 de Mayo</h3>
            <button className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-black transition-all border border-white/20">
              VER CALENDARIO
            </button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto no-scrollbar">
            {['Todos', 'Bancos', 'Servicios', 'Contratos', 'Actas'].map((filter) => (
              <button key={filter} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                filter === 'Todos' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
              }`}>
                {filter}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-72">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-sm">search</span>
            <input 
              type="text" 
              placeholder="Buscar documento..." 
              className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border-none rounded-xl text-xs outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>
        </div>

        {/* Document List */}
        <div className="space-y-3 mb-10">
          {documents.map((doc) => (
            <div key={doc.id} className="card-lift p-5 !bg-white flex flex-col md:flex-row items-center justify-between gap-4 group hover:border-primary/20">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary/5 transition-colors">
                  <span className="material-symbols-outlined text-2xl">description</span>
                </div>
                <div>
                  <h4 className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{doc.name}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">{doc.type}</span>
                    <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                    <span className="text-[10px] font-bold text-on-surface-variant/60">{doc.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-8 w-full md:w-auto">
                <div className="hidden lg:block text-right">
                  <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-tighter mb-0.5">Tamaño</p>
                  <p className="text-xs font-bold text-on-surface">{doc.size}</p>
                </div>
                <div className="text-right">
                  <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${
                    doc.status === 'Verificado' || doc.status === 'Pagado' || doc.status === 'Vigente' 
                    ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' 
                    : 'bg-secondary-fixed/10 text-secondary-fixed'
                  }`}>
                    {doc.status}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined text-lg">visibility</span>
                  </button>
                  <button className="w-10 h-10 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:bg-secondary hover:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined text-lg">download</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verification Badge */}
        <div className="p-8 bg-surface-container-lowest border border-outline-variant/10 rounded-3xl flex flex-col md:flex-row items-center gap-8 mb-10">
          <div className="w-20 h-20 rounded-full bg-tertiary-fixed/5 flex items-center justify-center border-4 border-tertiary-fixed/10">
            <span className="material-symbols-outlined text-4xl text-tertiary-fixed font-black">verified</span>
          </div>
          <div>
            <h3 className="text-xl font-black font-headline text-on-surface mb-2">Integridad de Datos Garantizada</h3>
            <p className="text-sm text-on-surface-variant leading-relaxed max-w-2xl">
              Toda la documentación financiera está protegida con sellado de tiempo digital. Los residentes pueden solicitar una auditoría externa si encuentran discrepancias en los comprobantes descargables.
            </p>
          </div>
          <button className="px-6 py-3 bg-on-surface text-surface rounded-xl font-black text-xs hover:opacity-90 transition-all ml-auto">
            REPORTAR ERROR
          </button>
        </div>
      </div>
    </div>
  );
}
