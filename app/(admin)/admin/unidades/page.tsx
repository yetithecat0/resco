'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

// Mock data for Units and Residents
const units = [
  { id: '1', torre: 'T4', dpto: '103', owner: 'Carlos Mendoza', resident: 'Carlos Mendoza', type: 'Propietario', status: 'Activo', debt: 0 },
  { id: '2', torre: 'T2', dpto: '501', owner: 'Marta Rivas', resident: 'Elena Rodríguez', type: 'Inquilino', status: 'Activo', debt: 0 },
  { id: '3', torre: 'T1', dpto: '202', owner: 'Jorge Villacorta', resident: 'Jorge Villacorta', type: 'Propietario', status: 'Moroso', debt: 320.50 },
  { id: '4', torre: 'T4', dpto: '304', owner: 'Lucía Alarcón', resident: 'Lucía Alarcón', type: 'Propietario', status: 'Activo', debt: 0 },
  { id: '5', torre: 'T3', dpto: '402', owner: 'Inmobiliaria S.A.', resident: 'Roberto Sánchez', type: 'Inquilino', status: 'Moroso', debt: 158.00 },
  { id: '6', torre: 'T2', dpto: '105', owner: 'Marisol Espinoza', resident: 'Marisol Espinoza', type: 'Propietario', status: 'Activo', debt: 0 },
  { id: '7', torre: 'T1', dpto: '101', owner: 'Pedro Castillo', resident: 'Pedro Castillo', type: 'Propietario', status: 'Inactivo', debt: 0 },
];

export default function AdminUnidadesPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUnits = units.filter(u => 
    u.owner.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.resident.toLowerCase().includes(searchTerm.toLowerCase()) ||
    `${u.torre}-${u.dpto}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col">
      <AdminHeader title="Gestión de Unidades y Residentes" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
               <span className="text-[10px] font-black text-primary uppercase tracking-widest">Base de Datos Maestra</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Inventario de Propiedades</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Control total de unidades habitacionales, propietarios y residentes vinculados.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">upload_file</span>
                IMPORTAR EXCEL
             </button>
             <button className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">add_home</span>
                NUEVA UNIDAD
             </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="md:col-span-2 relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
                <input 
                    type="text" 
                    placeholder="Buscar por torre, unidad, propietario o residente..."
                    className="w-full pl-12 pr-4 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm focus:ring-2 focus:ring-primary/10 outline-none transition-all shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="relative group">
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant pointer-events-none">expand_more</span>
                <select className="w-full px-4 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm font-bold text-on-surface-variant outline-none shadow-sm appearance-none cursor-pointer">
                    <option>Todas las Torres</option>
                    <option>Torre 1</option>
                    <option>Torre 2</option>
                    <option>Torre 3</option>
                    <option>Torre 4</option>
                </select>
            </div>
            <div className="relative group">
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant pointer-events-none">expand_more</span>
                <select className="w-full px-4 py-4 bg-white border border-outline-variant/10 rounded-2xl text-sm font-bold text-on-surface-variant outline-none shadow-sm appearance-none cursor-pointer">
                    <option>Estado: Todos</option>
                    <option>Activo</option>
                    <option>Moroso</option>
                    <option>Inactivo</option>
                </select>
            </div>
        </div>

        {/* Units Table */}
        <div className="card-lift overflow-hidden !bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/5">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Unidad</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Propietario / Residente</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Vínculo</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Estado Financiero</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {filteredUnits.map((unit) => (
                  <tr key={unit.id} className="hover:bg-surface-container-low/30 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/5 rounded-xl flex flex-col items-center justify-center border border-primary/10">
                              <span className="text-[10px] font-black text-primary leading-none">{unit.torre}</span>
                              <span className="text-sm font-black text-primary">{unit.dpto}</span>
                          </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div>
                          <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{unit.resident}</p>
                          <p className="text-[10px] text-on-surface-variant/50 font-bold uppercase tracking-tight mt-1 flex items-center gap-1">
                              <span className="material-symbols-outlined text-[12px]">person_check</span>
                              Prop: {unit.owner}
                          </p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                        unit.type === 'Propietario' ? 'bg-secondary/5 text-secondary border border-secondary/10' : 'bg-tertiary-fixed/5 text-tertiary-fixed-variant border border-tertiary-fixed/10'
                      }`}>
                        {unit.type}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                             <div className={`w-2 h-2 rounded-full ${
                               unit.status === 'Activo' ? 'bg-tertiary-fixed shadow-[0_0_8px_rgba(0,217,139,0.4)]' : 
                               unit.status === 'Moroso' ? 'bg-error shadow-[0_0_8px_rgba(186,26,26,0.4)]' : 'bg-on-surface-variant/30'
                             }`}></div>
                             <span className={`text-[11px] font-black uppercase tracking-widest ${
                               unit.status === 'Activo' ? 'text-tertiary-fixed-variant' : 
                               unit.status === 'Moroso' ? 'text-error' : 'text-on-surface-variant/50'
                             }`}>
                               {unit.status}
                             </span>
                          </div>
                          {unit.debt > 0 && (
                              <span className="text-[10px] font-bold text-error mt-0.5">Deuda: S/ {unit.debt.toFixed(2)}</span>
                          )}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary/5 hover:text-primary transition-all border border-transparent hover:border-primary/10" title="Gestionar Residente">
                            <span className="material-symbols-outlined text-[20px]">manage_accounts</span>
                         </button>
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-secondary/5 hover:text-secondary transition-all border border-transparent hover:border-secondary/10" title="Ver Estado de Cuenta">
                            <span className="material-symbols-outlined text-[20px]">receipt_long</span>
                         </button>
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-error/60 hover:bg-error/5 hover:text-error transition-all border border-transparent hover:border-error/10" title="Eliminar Registro">
                            <span className="material-symbols-outlined text-[20px]">delete</span>
                         </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
