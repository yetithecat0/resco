'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

const mockProveedores = [
  { id: '1', nombre: 'Otis Elevadores S.A.', ruc: '20100045678', rubro: 'Mantenimiento de Ascensores', contacto: 'Ing. Luis Pérez', telefono: '987 654 321', rating: 4.8, status: 'Verificado' },
  { id: '2', nombre: 'Seguridad Halcón SAC', ruc: '20556677889', rubro: 'Vigilancia y Seguridad', contacto: 'Sr. Mario Casas', telefono: '999 888 777', rating: 4.5, status: 'Verificado' },
  { id: '3', nombre: 'Limpieza Brillo Total', ruc: '20443322110', rubro: 'Mantenimiento de Áreas Comunes', contacto: 'Sra. Ana Belén', telefono: '912 345 678', rating: 4.2, status: 'En Evaluación' },
  { id: '4', nombre: 'HidroService Perú', ruc: '20601234567', rubro: 'Bombas y Sistemas Hidráulicos', contacto: 'Ing. Roberto Díaz', telefono: '944 555 666', rating: 4.9, status: 'Verificado' },
  { id: '5', nombre: 'Jardines de Lima', ruc: '20334455667', rubro: 'Paisajismo y Áreas Verdes', contacto: 'Sr. Pedro Solís', telefono: '977 111 222', rating: 3.8, status: 'Bajo Observación' },
];

export default function AdminProveedoresPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProviders = mockProveedores.filter(p => 
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.rubro.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      <AdminHeader title="Gestión de Proveedores" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
               <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Alianzas Estratégicas</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Directorio Homologado</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Control de empresas de servicios, cumplimiento tributario y evaluación de desempeño.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">fact_check</span>
                REGLAS DE HOMOLOGACIÓN
             </button>
             <button className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">person_add</span>
                NUEVO PROVEEDOR
             </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-4 mb-8">
            <div className="flex-1 relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant">search</span>
                <input 
                    type="text" 
                    placeholder="Buscar por nombre de empresa o rubro..."
                    className="w-full pl-12 pr-4 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm outline-none transition-all shadow-sm focus:ring-2 focus:ring-primary/10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <select className="px-6 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm font-black text-on-surface-variant outline-none shadow-sm appearance-none cursor-pointer pr-12 relative">
                <option>Todos los Rubros</option>
                <option>Seguridad</option>
                <option>Limpieza</option>
                <option>Mantenimiento</option>
            </select>
        </div>

        {/* Providers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProviders.map((p) => (
                <div key={p.id} className="card-lift p-8 !bg-white border border-outline-variant/5 flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl font-black ${
                            p.status === 'Verificado' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 
                            p.status === 'Bajo Observación' ? 'bg-error/10 text-error' : 'bg-secondary/10 text-secondary'
                        }`}>
                            {p.nombre.substring(0, 1)}
                        </div>
                        <div className="flex flex-col items-end">
                            <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                                p.status === 'Verificado' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 
                                p.status === 'Bajo Observación' ? 'bg-error/10 text-error' : 'bg-surface-container-high text-on-surface-variant/60'
                            }`}>
                                {p.status}
                            </span>
                            <div className="flex items-center gap-1 mt-2">
                                <span className="material-symbols-outlined text-yellow-500 text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                <span className="text-xs font-black text-on-surface">{p.rating}</span>
                            </div>
                        </div>
                    </div>

                    <h3 className="text-lg font-black text-on-surface font-headline leading-tight mb-1">{p.nombre}</h3>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-6">{p.rubro}</p>

                    <div className="space-y-3 mb-8 flex-1">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-on-surface-variant/40 text-lg">badge</span>
                            <span className="text-xs font-bold text-on-surface-variant/70">RUC: {p.ruc}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-on-surface-variant/40 text-lg">person</span>
                            <span className="text-xs font-bold text-on-surface-variant/70">{p.contacto}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-on-surface-variant/40 text-lg">call</span>
                            <span className="text-xs font-black text-secondary">{p.telefono}</span>
                        </div>
                    </div>

                    <div className="flex gap-2 pt-6 border-t border-outline-variant/10">
                        <button className="flex-1 py-3 bg-surface-container-low text-on-surface font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-surface-container-high transition-all">
                            Ver Contratos
                        </button>
                        <button className="w-12 py-3 bg-primary/5 text-primary rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                            <span className="material-symbols-outlined text-lg">mail</span>
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
