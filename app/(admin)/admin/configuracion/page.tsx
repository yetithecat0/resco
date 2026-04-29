'use client';

import AdminHeader from '@/components/admin/header';

export default function AdminConfiguracionPage() {
  return (
    <div className="flex flex-col">
      <AdminHeader title="Ajustes del Sistema" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
               <span className="text-[10px] font-black text-primary uppercase tracking-widest">Configuración Maestra</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Personalización del Entorno</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Gestión de parámetros globales, información institucional y preferencias de operación del sistema.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-8 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all">
                GUARDAR CAMBIOS
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* General Info */}
            <div className="lg:col-span-2 space-y-8">
                <div className="card-lift p-10 !bg-white">
                    <h3 className="text-xl font-black font-headline text-on-surface mb-8 flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">apartment</span>
                        Información del Condominio
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Nombre Institucional</label>
                            <input type="text" defaultValue="Residencial Esmeralda" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Número de RUC</label>
                            <input type="text" defaultValue="20104455881" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface" />
                        </div>
                        <div className="md:col-span-2 space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Dirección Fiscal</label>
                            <input type="text" defaultValue="Av. Brasil 973, Jesús María, Lima - Perú." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Teléfono de Contacto</label>
                            <input type="text" defaultValue="(01) 455-8890" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Email de Administración</label>
                            <input type="text" defaultValue="admin@residencialesmeralda.pe" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface" />
                        </div>
                    </div>
                </div>

                <div className="card-lift p-10 !bg-white">
                    <h3 className="text-xl font-black font-headline text-on-surface mb-8 flex items-center gap-3">
                        <span className="material-symbols-outlined text-secondary">payments</span>
                        Parámetros Financieros
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Día Máximo de Pago (Sin Mora)</label>
                            <input type="number" defaultValue={10} className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Porcentaje de Mora Mensual (%)</label>
                            <input type="number" step="0.1" defaultValue={2.5} className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Side Panel: Branding & Security */}
            <div className="space-y-8">
                <div className="card-lift p-8 !bg-white text-center">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/40 mb-6">Logo Institucional</h4>
                    <div className="w-32 h-32 bg-surface-container-low rounded-3xl mx-auto flex items-center justify-center border-2 border-dashed border-outline-variant/30 mb-6 group cursor-pointer hover:border-primary/30 transition-all">
                        <span className="material-symbols-outlined text-4xl text-on-surface-variant/20 group-hover:text-primary/40">add_a_photo</span>
                    </div>
                    <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">Cambiar Imagen</button>
                </div>

                <div className="card-lift p-8 !bg-on-surface text-white">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-6">Seguridad y Acceso</h4>
                    <div className="space-y-4">
                        <label className="flex items-center justify-between p-4 bg-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-all">
                            <span className="text-xs font-bold">Doble Factor (2FA)</span>
                            <div className="w-10 h-5 bg-tertiary-fixed rounded-full relative">
                                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                            </div>
                        </label>
                        <label className="flex items-center justify-between p-4 bg-white/5 rounded-2xl cursor-pointer hover:bg-white/10 transition-all">
                            <span className="text-xs font-bold">Logs de Actividad</span>
                            <div className="w-10 h-5 bg-tertiary-fixed rounded-full relative">
                                <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                            </div>
                        </label>
                    </div>
                    <button className="w-full py-4 mt-8 bg-white/10 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all">
                        GESTIONAR PERMISOS
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
