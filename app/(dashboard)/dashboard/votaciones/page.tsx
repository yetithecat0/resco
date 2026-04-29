'use client';

import DashboardHeader from '@/components/dashboard/header';

const activeVotes = [
  { 
    id: '1', 
    title: 'Aprobación Presupuesto Pintado Fachada', 
    description: 'Se propone el pintado total de las torres 1 y 2 con pintura elastomérica de alta resistencia.',
    endDate: '30 Abr 2026',
    quorum: 65,
    participation: 48,
    type: 'Presupuesto',
    priority: 'Alta',
    hasVoted: true
  },
  { 
    id: '2', 
    title: 'Cambio de Empresa de Seguridad', 
    description: 'Evaluación de propuesta técnica de "Seguridad Total S.A." frente al servicio actual.',
    endDate: '05 May 2026',
    quorum: 50,
    participation: 22,
    type: 'Gestión',
    priority: 'Media'
  }
];

const pastVotes = [
  { id: '3', title: 'Reglamento de Mascotas en Áreas Comunes', result: 'Aprobado', date: '15 Mar 2026', votes: 112 },
  { id: '4', title: 'Instalación de Paneles Solares en Azotea', result: 'Rechazado', date: '02 Mar 2026', votes: 89 },
];

export default function VotacionesPage() {
  return (
    <div className="flex flex-col">
      <DashboardHeader title="Democracia Digital" />

      <div className="pt-20 flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Participación Ciudadana</span>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Votaciones y Acuerdos</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl">Su voz es fundamental para el crecimiento del condominio. Participe en las decisiones colectivas con validez legal garantizada.</p>
          </div>
          <div></div>
        </div>

        {/* Active Votes Section */}
        <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant/70 mb-6 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse"></span>
          Consultas Activas
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {activeVotes.map((vote) => (
            <div key={vote.id} className="card-lift p-8 !bg-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6">
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  vote.priority === 'Alta' ? 'bg-error/10 text-error' : 'bg-secondary/10 text-secondary'
                }`}>
                  Prioridad {vote.priority}
                </span>
              </div>
              
              <div className="mb-8">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{vote.type}</span>
                <h4 className="text-2xl font-black font-headline text-on-surface mt-2 mb-4 pr-20">{vote.title}</h4>
                <p className="text-on-surface-variant text-sm leading-relaxed">{vote.description}</p>
              </div>

              {/* Progress and Quorum */}
              <div className="space-y-6 mb-8">
                <div>
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-xs font-bold text-on-surface">Participación Actual</span>
                    <span className="text-lg font-black text-primary">{vote.participation}%</span>
                  </div>
                  <div className="h-3 w-full bg-surface-container-low rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-cta-gradient transition-all duration-1000 ease-out" 
                      style={{ width: `${vote.participation}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-surface-container-low/50 rounded-2xl border border-outline-variant/10">
                   <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-secondary text-2xl">groups</span>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Quórum Requerido</p>
                        <p className="text-xs font-bold text-on-surface">{vote.quorum}% para validez</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Cierra en</p>
                      <p className="text-xs font-black text-error uppercase tracking-tighter">{vote.endDate}</p>
                   </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  disabled={(vote as any).hasVoted}
                  className={`flex-1 py-4 font-black text-sm rounded-xl transition-all flex items-center justify-center gap-2 ${
                    (vote as any).hasVoted 
                      ? 'bg-tertiary-fixed/20 text-tertiary-fixed-variant cursor-default border border-tertiary-fixed/20' 
                      : 'bg-primary text-white hover:brightness-110 shadow-lg shadow-primary/20'
                  }`}
                >
                  <span className="material-symbols-outlined text-lg">
                    {(vote as any).hasVoted ? 'check_circle' : 'how_to_vote'}
                  </span>
                  {(vote as any).hasVoted ? 'VOTO EMITIDO' : 'EMITIR VOTO'}
                </button>
                <button className="w-14 h-14 rounded-xl border-2 border-outline-variant/10 flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-all">
                  <span className="material-symbols-outlined">info</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Historical Votes Section */}
        <h3 className="text-sm font-black uppercase tracking-widest text-on-surface-variant/70 mb-6">Historial de Acuerdos</h3>
        <div className="bg-white rounded-3xl border border-outline-variant/10 overflow-hidden mb-10 shadow-sm">
           <table className="w-full text-left">
              <thead>
                <tr className="bg-surface-container-low/30 border-b border-outline-variant/10">
                   <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Consulta / Título</th>
                   <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 text-center">Estado</th>
                   <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 text-center">Participación</th>
                   <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 text-right">Fecha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {pastVotes.map((v) => (
                  <tr key={v.id} className="hover:bg-surface-container-low/20 transition-colors">
                    <td className="px-8 py-5">
                       <p className="text-sm font-black text-on-surface">{v.title}</p>
                    </td>
                    <td className="px-8 py-5 text-center">
                       <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                         v.result === 'Aprobado' ? 'bg-tertiary-fixed/10 text-tertiary-fixed-variant' : 'bg-error/10 text-error'
                       }`}>
                         {v.result}
                       </span>
                    </td>
                    <td className="px-8 py-5 text-center">
                       <span className="text-xs font-bold text-on-surface-variant">{v.votes} Vecinos</span>
                    </td>
                    <td className="px-8 py-5 text-right">
                       <span className="text-xs font-medium text-on-surface-variant/70">{v.date}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );
}
