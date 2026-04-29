'use client';

import AdminHeader from '@/components/admin/header';

const mockLogs = [
  { id: '1', usuario: 'Admin Principal', accion: 'Generación de Cuotas - Abril 2026', modulo: 'Cuotas', fecha: '28/04/2026', hora: '09:15 AM', ip: '192.168.1.1' },
  { id: '2', usuario: 'Admin Principal', accion: 'Actualización de datos: Unidad T4-103', modulo: 'Residentes', fecha: '28/04/2026', hora: '08:30 AM', ip: '192.168.1.1' },
  { id: '3', usuario: 'Conserjería T1', accion: 'Registro de nuevo ticket de mantenimiento', modulo: 'Mantenimiento', fecha: '27/04/2026', hora: '11:45 PM', ip: '192.168.1.45' },
  { id: '4', usuario: 'Admin Principal', accion: 'Envío de Comunicado Masivo #124', modulo: 'Comunicados', fecha: '27/04/2026', hora: '04:20 PM', ip: '192.168.1.1' },
  { id: '5', usuario: 'Soporte Técnico', accion: 'Modificación de permisos de usuario: Carlos M.', modulo: 'Configuración', fecha: '27/04/2026', hora: '10:10 AM', ip: '200.48.1.12' },
];

export default function AdminAuditoriaPage() {
  return (
    <div className="flex flex-col">
      <AdminHeader title="Logs de Auditoría" />

      <div className="pt-20 flex-1">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-on-surface/5 border border-on-surface/10 mb-4">
               <span className="w-1.5 h-1.5 rounded-full bg-on-surface"></span>
               <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">Trazabilidad Total</span>
            </div>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Historial de Operaciones</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl font-medium">Registro cronológico de todas las acciones realizadas por los administradores y personal operativo.</p>
          </div>
          
          <div className="flex gap-3">
             <button className="px-6 py-3 rounded-2xl bg-white border border-outline-variant/10 text-on-surface font-black text-xs hover:bg-surface-container-low transition-all shadow-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-lg">download_for_offline</span>
                DESCARGAR LOGS
             </button>
          </div>
        </div>

        {/* Audit Table */}
        <div className="card-lift overflow-hidden !bg-white border border-outline-variant/5">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant/5">
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Usuario</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Acción Realizada</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Módulo</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Fecha / Hora</th>
                  <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant/50">Dirección IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {mockLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-surface-container-low/30 transition-all group">
                    <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-[10px] font-black text-primary">
                                {log.usuario.substring(0, 2).toUpperCase()}
                            </div>
                            <span className="text-xs font-black text-on-surface">{log.usuario}</span>
                        </div>
                    </td>
                    <td className="px-8 py-6">
                        <p className="text-xs font-bold text-on-surface-variant leading-tight">{log.accion}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-2 py-1 bg-surface-container-low text-[9px] font-black uppercase tracking-widest text-on-surface-variant/60 rounded">
                        {log.modulo}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                        <div className="flex flex-col">
                            <span className="text-xs font-black text-on-surface">{log.fecha}</span>
                            <span className="text-[10px] font-bold text-on-surface-variant/40">{log.hora}</span>
                        </div>
                    </td>
                    <td className="px-8 py-6">
                        <code className="text-[10px] font-bold text-on-surface-variant/30">{log.ip}</code>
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
