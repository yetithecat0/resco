'use client';

import DashboardHeader from '@/components/dashboard/header';

export default function ConfiguracionPage() {
  return (
    <div className="relative flex flex-col min-h-screen">
      <DashboardHeader title="Configuración del Sistema" />

      {/* Placeholder Background (Blurred) */}
      <div className="pt-20 flex-1 px-8 filter blur-md pointer-events-none select-none opacity-40">
        <div className="max-w-4xl space-y-10">
           <section>
              <h3 className="text-xl font-black mb-4">Perfil del Condominio</h3>
              <div className="grid grid-cols-2 gap-6">
                 <div className="h-12 bg-surface-container-high rounded-xl"></div>
                 <div className="h-12 bg-surface-container-high rounded-xl"></div>
              </div>
           </section>
           <section>
              <h3 className="text-xl font-black mb-4">Notificaciones</h3>
              <div className="space-y-4">
                 <div className="h-8 w-64 bg-surface-container-high rounded-lg"></div>
                 <div className="h-8 w-48 bg-surface-container-high rounded-lg"></div>
              </div>
           </section>
        </div>
      </div>

      {/* Modal Overlay */}
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-on-surface/20 backdrop-blur-sm">
        <div className="max-w-md w-full p-10 bg-white rounded-[3rem] border border-outline-variant/10 shadow-2xl animate-in fade-in zoom-in duration-300">
           <div className="text-center">
              <div className="w-20 h-20 bg-primary/5 rounded-3xl flex items-center justify-center text-primary mx-auto mb-8 shadow-inner">
                 <span className="material-symbols-outlined text-4xl">settings</span>
              </div>
              
              <h2 className="text-3xl font-black font-headline text-on-surface mb-4 tracking-tight">Acceso Restringido</h2>
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary-container/10 border border-secondary-container/20 mb-8">
                 <div className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></div>
                 <span className="text-[10px] font-black text-secondary-container uppercase tracking-widest">Modo Prueba Activo</span>
              </div>
              
              <p className="text-on-surface-variant text-base leading-relaxed mb-8">
                 El módulo de configuración personalizada se encuentra desactivado durante esta fase.
                 <br />
                 <span className="font-bold text-primary">Por favor, contacte al proveedor.</span>
              </p>
              
              <div className="flex flex-col gap-3">
                 <button 
                   className="w-full py-4 bg-cta-gradient text-white rounded-2xl font-black text-xs shadow-xl shadow-primary/20 opacity-50 cursor-not-allowed"
                 >
                    CONTACTAR SOPORTE
                 </button>
                 <button 
                   onClick={() => window.history.back()}
                   className="w-full py-4 bg-surface-container-high text-on-surface-variant rounded-2xl font-black text-xs hover:bg-surface-container-highest transition-all"
                 >
                    REGRESAR AL PANEL
                 </button>
              </div>

              {/* Contact Info Block */}
              <div className="flex items-center justify-center gap-3 mt-10 p-5 bg-surface-container-low rounded-2xl border border-outline-variant/10">
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#25D366]">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.393 0 12.03c0 2.12.553 4.189 1.602 6.04L0 24l6.117-1.605a11.847 11.847 0 005.933 1.58h.005c6.631 0 12.027-5.396 12.029-12.03.003-3.217-1.248-6.242-3.517-8.511" fill="currentColor"/>
                 </svg>
                 <p className="text-[10px] font-black text-on-surface tracking-tight uppercase">Yeti: <span className="text-primary font-black">+51 940 424 843</span></p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
