'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

const suppliers = [
  { 
    id: '1', 
    name: 'Halcones Seguridad SAC', 
    category: 'Seguridad', 
    rating: 4.8, 
    status: 'Verificado', 
    phone: '+51 987 654 321',
    email: 'contacto@halcones.pe',
    description: 'Empresa líder en vigilancia física y electrónica para condominios residenciales.',
    tags: ['24/7', 'Cámaras', 'GPS']
  },
  { 
    id: '2', 
    name: 'Limpieza Brillante E.I.R.L', 
    category: 'Mantenimiento', 
    rating: 4.5, 
    status: 'En Proceso', 
    phone: '+51 912 345 678',
    email: 'servicios@lbrillante.pe',
    description: 'Servicio especializado de limpieza de áreas comunes y mantenimiento de jardines.',
    tags: ['Ecológico', 'Diario']
  },
  { 
    id: '3', 
    name: 'Ascensores Otis Perú', 
    category: 'Técnico', 
    rating: 4.9, 
    status: 'Verificado', 
    phone: '+51 01 444 5566',
    email: 'soporte@otis.pe',
    description: 'Mantenimiento preventivo y correctivo de sistemas de transporte vertical.',
    tags: ['Certificado', 'Emergencias']
  },
  { 
    id: '4', 
    name: 'Pintura & Estilo', 
    category: 'Construcción', 
    rating: 4.2, 
    status: 'Verificado', 
    phone: '+51 933 221 100',
    email: 'obras@pinturaestilo.pe',
    description: 'Especialistas en acabados de fachada y restauración de estructuras de concreto.',
    tags: ['Garantía', 'Cotización Gratis']
  },
];

export default function ProveedoresPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Directorio de Proveedores" />

      <div className="pt-20 flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Red de Confianza</span>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Proveedores Homologados</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl">Acceda a una red de profesionales independientes verificado por nuestra administración y recomendada por nuestros propios vecinos. calidad y cumplimiento garantizado para su departamento.</p>
          </div>
          <div className="flex gap-3">
             <button 
              onClick={() => setIsModalOpen(true)}
              className="px-6 py-2.5 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
             >
                <span className="material-symbols-outlined text-lg">fact_check</span>
                Proponer Profesional
             </button>
          </div>
        </div>

        {/* Search and Category Filter */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
           <div className="md:col-span-2 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant">search</span>
              <input 
                type="text" 
                placeholder="Buscar por nombre o especialidad..." 
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-outline-variant/10 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
              />
           </div>
           <select className="px-4 py-3.5 bg-white border border-outline-variant/10 rounded-2xl text-sm font-bold text-on-surface-variant outline-none shadow-sm cursor-pointer">
              <option>Todas las categorías</option>
              <option>Seguridad</option>
              <option>Mantenimiento</option>
              <option>Técnico</option>
              <option>Construcción</option>
           </select>
           <select className="px-4 py-3.5 bg-white border border-outline-variant/10 rounded-2xl text-sm font-bold text-on-surface-variant outline-none shadow-sm cursor-pointer">
              <option>Mejor valorados</option>
              <option>Más recientes</option>
              <option>Verificados primero</option>
           </select>
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
           {suppliers.map((s) => (
             <div key={s.id} className="card-lift p-8 !bg-white group">
                <div className="flex justify-between items-start mb-6">
                   <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary/5 transition-colors">
                         <span className="material-symbols-outlined text-3xl">storefront</span>
                      </div>
                      <div>
                         <h4 className="text-lg font-black text-on-surface leading-tight">{s.name}</h4>
                         <span className="text-[10px] font-black text-secondary-container uppercase tracking-widest">{s.category}</span>
                      </div>
                   </div>
                   <div className="text-right">
                      <div className="flex items-center gap-1 text-tertiary-fixed mb-1">
                         <span className="material-symbols-outlined text-sm font-black" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                         <span className="text-sm font-black">{s.rating}</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest ${
                        s.status === 'Verificado' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 'bg-secondary-fixed/10 text-secondary-fixed'
                      }`}>
                        {s.status}
                      </span>
                   </div>
                </div>

                <p className="text-sm text-on-surface-variant leading-relaxed mb-6 line-clamp-2">
                   {s.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                   {s.tags.map(tag => (
                     <span key={tag} className="px-2 py-1 bg-surface-container-low rounded-lg text-[10px] font-bold text-on-surface-variant/70">
                        #{tag}
                     </span>
                   ))}
                </div>

                <div className="pt-6 border-t border-outline-variant/5 flex items-center justify-between">
                   <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
                         <span className="material-symbols-outlined text-sm">call</span>
                         {s.phone}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
                         <span className="material-symbols-outlined text-sm">mail</span>
                         {s.email}
                      </div>
                   </div>
                   <button className="px-5 py-2.5 bg-surface-container-high text-on-surface-variant rounded-xl font-black text-[10px] hover:bg-primary hover:text-white transition-all uppercase tracking-widest">
                      Ver Perfil
                   </button>
                </div>
             </div>
           ))}
        </div>

        {/* Call to Action for Providers */}
        <div className="bg-cta-gradient p-12 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 mb-10 overflow-hidden relative">
           <div className="relative z-10">
              <h3 className="text-3xl font-black font-headline mb-4">¿Es usted un proveedor de confianza?</h3>
              <p className="text-white/80 max-w-xl text-lg leading-relaxed">
                Únase a la red de proveedores de ResCO Perú y conecte con miles de administradores y juntas directivas en todo el país.
              </p>
           </div>
           <button className="relative z-10 px-8 py-4 bg-white text-primary font-black rounded-2xl hover:scale-105 transition-all shadow-2xl">
              SOLICITAR HOMOLOGACIÓN
           </button>
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
        </div>
      </div>

      {/* Proposal Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-2 block">Recomendación Vecinal</span>
                  <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Proponer Profesional</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Nombre Completo</label>
                    <input type="text" placeholder="Ej: Juan Pérez" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">DNI / RUC</label>
                    <input type="text" placeholder="8 dígitos" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Teléfono de Contacto</label>
                    <input type="tel" placeholder="+51 9..." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Distrito</label>
                    <input type="text" placeholder="Ej: Miraflores" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Tipo de Servicio</label>
                  <select className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm appearance-none cursor-pointer">
                    <option>Electricidad / Gasfitería</option>
                    <option>Limpieza / Mantenimiento</option>
                    <option>Seguridad / Vigilancia</option>
                    <option>Pintura / Albañilería</option>
                    <option>Otros servicios técnicos</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Comentario / Reseña Personal</label>
                  <textarea rows={4} placeholder="¿Por qué recomienda a este profesional? Cuéntenos su experiencia..." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm resize-none" required></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 rounded-2xl bg-cta-gradient text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                >
                  ENVIAR PROPUESTA
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
