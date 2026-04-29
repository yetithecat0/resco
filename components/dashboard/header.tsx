'use client';

import { useSidebar } from './sidebar-context';

interface DashboardHeaderProps {
  title: string;
}

export default function DashboardHeader({ title }: DashboardHeaderProps) {
  const { toggle } = useSidebar();

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 z-40 flex justify-between items-center px-4 md:px-8 h-16 bg-white dark:bg-slate-950 border-b border-outline-variant/5">
      {/* Left Section: Menu Toggle + Search */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggle}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        <div className="relative group hidden md:block">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant group-focus-within:text-primary transition-colors text-[20px]" style={{ fontVariationSettings: "'opsz' 20" }}>search</span>
          <input 
            className="pl-10 pr-4 py-1.5 bg-surface-container-low dark:bg-slate-900 border-none rounded-md text-sm w-48 lg:w-64 focus:ring-2 focus:ring-secondary/50 outline-none transition-all placeholder:text-on-surface-variant/50" 
            placeholder="Buscar información..." 
            type="text" 
          />
        </div>
      </div>

      {/* Actions and Profile */}
      <div className="flex items-center gap-3 md:gap-6">
        {/* Quick Actions */}
        <div className="flex items-center gap-1 md:gap-3">
          <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-bright dark:hover:bg-slate-800 transition-colors text-on-surface-variant relative">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'opsz' 24" }}>notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
          </button>
          <button className="hidden sm:flex w-10 h-10 items-center justify-center rounded-full hover:bg-surface-bright dark:hover:bg-slate-800 transition-colors text-on-surface-variant">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'opsz' 24" }}>apps</span>
          </button>
        </div>

        {/* Vertical Divider */}
        <div className="h-8 w-[1px] bg-outline-variant/20"></div>

        {/* User Profile */}
        <div className="flex items-center gap-2 md:gap-3 group cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-[12px] md:text-sm font-bold text-on-surface leading-tight">Arturo Gutiérrez</p>
            <p className="text-[9px] md:text-[0.6875rem] text-on-surface-variant tracking-wider uppercase font-semibold">TORRE 01 - 103</p>
            <p className="text-[8px] md:text-[0.6rem] text-primary/60 font-bold uppercase tracking-tight leading-none mt-1">Res. Esmeralda Av. Brasil 973</p>
          </div>
          <div className="relative shrink-0">
            <img 
              alt="Perfil del usuario" 
              className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover border-2 border-surface-container-high group-hover:border-primary transition-colors" 
              src="/assets/profiles/arturo_v2.jpg"
            />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tertiary-fixed rounded-full border-2 border-surface"></div>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="hidden md:block h-8 w-[1px] bg-outline-variant/20"></div>

        {/* Logout Button */}
        <button 
          onClick={() => window.location.href = '/'}
          className="flex items-center gap-2 px-2 md:px-3 py-1.5 rounded-lg bg-error/5 text-error hover:bg-error hover:text-white transition-all duration-300 font-bold text-[10px] md:text-xs"
        >
          <span className="material-symbols-outlined text-sm">logout</span>
          <span className="hidden lg:block">Cerrar sesión</span>
        </button>
      </div>
    </header>
  );
}
