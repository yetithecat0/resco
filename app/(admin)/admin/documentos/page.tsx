'use client';

import { useState } from 'react';
import AdminHeader from '@/components/admin/header';

const mockFolders = [
  { id: '1', nombre: 'Actas de Junta', count: 12, icon: 'folder_shared', color: 'text-primary' },
  { id: '2', nombre: 'Reglamentos', count: 4, icon: 'policy', color: 'text-secondary' },
  { id: '3', nombre: 'Planos y Licencias', count: 28, icon: 'architecture', color: 'text-tertiary-fixed-variant' },
  { id: '4', nombre: 'Comprobantes SUNAT', count: 156, icon: 'receipt_long', color: 'text-secondary-container' },
];

const mockFiles = [
  { id: '1', nombre: 'Reglamento_Interno_2026.pdf', folder: 'Reglamentos', size: '2.4 MB', fecha: '12/04/2026', type: 'pdf' },
  { id: '2', nombre: 'Acta_Asamblea_Marzo.docx', folder: 'Actas de Junta', size: '850 KB', fecha: '15/03/2026', type: 'doc' },
  { id: '3', nombre: 'Plano_Electrico_Torre4.dwg', folder: 'Planos y Licencias', size: '15.2 MB', fecha: '10/01/2026', type: 'dwg' },
  { id: '4', nombre: 'Factura_Otis_Abril.pdf', folder: 'Comprobantes SUNAT', size: '420 KB', fecha: '25/04/2026', type: 'pdf' },
];

export default function AdminDocumentosPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="flex flex-col">
      <AdminHeader title="Archivo Digital" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/5 border border-secondary/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
               <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Gestión Documental</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Memoria Institucional</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Repositorio centralizado de documentos legales, planos, actas y comprobantes del condominio.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">create_new_folder</span>
                NUEVA CARPETA
             </button>
             <button className="px-6 py-3 rounded-2xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">upload_file</span>
                SUBIR ARCHIVO
             </button>
          </div>
        </div>

        {/* Search & Breadcrumbs */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">
                <span className="text-primary hover:underline cursor-pointer">RAÍZ</span>
                <span className="material-symbols-outlined text-sm">chevron_right</span>
                <span>Todos los archivos</span>
            </div>
            <div className="relative group w-full md:w-96">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
                <input 
                    type="text" 
                    placeholder="Buscar por nombre de archivo..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant/10 rounded-xl text-xs outline-none transition-all shadow-sm focus:ring-2 focus:ring-primary/10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        {/* Folders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {mockFolders.map((f) => (
                <div key={f.id} className="card-lift p-6 !bg-white border border-outline-variant/5 flex items-center gap-5 group cursor-pointer">
                    <div className={`w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center transition-all group-hover:scale-110 ${f.color}`}>
                        <span className="material-symbols-outlined text-2xl">{f.icon}</span>
                    </div>
                    <div>
                        <h4 className="text-sm font-black text-on-surface">{f.nombre}</h4>
                        <p className="text-[10px] font-bold text-on-surface-variant/40 uppercase tracking-widest">{f.count} Archivos</p>
                    </div>
                </div>
            ))}
        </div>

        {/* Files Table */}
        <div className="card-lift overflow-hidden !bg-white border border-outline-variant/5">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/5">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Nombre del Archivo</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Carpeta</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Tamaño</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Fecha de Subida</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {mockFiles.map((file) => (
                  <tr key={file.id} className="hover:bg-surface-container-low/30 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              file.type === 'pdf' ? 'bg-error/5 text-error' : 
                              file.type === 'doc' ? 'bg-primary/5 text-primary' : 'bg-secondary/5 text-secondary'
                          }`}>
                              <span className="material-symbols-outlined text-xl">
                                  {file.type === 'pdf' ? 'picture_as_pdf' : 'description'}
                              </span>
                          </div>
                          <p className="text-sm font-black text-on-surface group-hover:text-primary transition-colors">{file.nombre}</p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                        <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 bg-surface-container-low px-2 py-1 rounded">
                            {file.folder}
                        </span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-bold text-on-surface-variant/60">{file.size}</span>
                    </td>
                    <td className="px-8 py-6">
                        <span className="text-xs font-bold text-on-surface-variant/60">{file.fecha}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-primary/5 hover:text-primary transition-all border border-transparent hover:border-primary/10">
                            <span className="material-symbols-outlined text-[20px]">download</span>
                         </button>
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:bg-secondary/5 hover:text-secondary transition-all border border-transparent hover:border-secondary/10">
                            <span className="material-symbols-outlined text-[20px]">share</span>
                         </button>
                         <button className="w-10 h-10 rounded-xl flex items-center justify-center text-error/60 hover:bg-error/5 hover:text-error transition-all border border-transparent hover:border-error/10">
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
