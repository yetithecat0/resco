'use client';

import { useRouter } from 'next/navigation';
import { useAdminSidebar } from './sidebar-context';

export default function AdminHeader({ title }: { title: string }) {
  const router = useRouter();
  const { toggle } = useAdminSidebar();

  const handleLogout = () => {
    // Clear demo cookies
    document.cookie = "demo-access=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push('/');
  };

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-72 z-40 flex justify-between items-center px-4 md:px-8 h-20 bg-white/80 backdrop-blur-md border-b border-outline-variant/10">
      {/* Admin Title Section + Mobile Menu */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggle}
          className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-primary/5 text-primary hover:bg-primary/10 transition-all"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h2 className="text-lg md:text-xl font-black text-primary tracking-tight font-headline truncate max-w-[150px] md:max-w-none">{title}</h2>
      </div>

      {/* Admin Actions */}
      <div className="flex items-center gap-3 md:gap-6">
        {/* Quick Search */}
        <div className="relative group hidden lg:block">
           <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant group-focus-within:text-primary transition-colors text-[20px]">search</span>
           <input 
             className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-xl text-xs w-64 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
             placeholder="Buscar unidad, residente o ticket..." 
             type="text" 
           />
        </div>

        {/* Vertical Divider */}
        <div className="hidden sm:block h-8 w-[1px] bg-outline-variant/20"></div>

        {/* Admin Profile */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-[12px] md:text-sm font-black text-on-surface leading-tight">Administración 2026</p>
            <p className="text-[9px] text-tertiary-fixed font-black uppercase tracking-[0.1em] mt-1">Súper Usuario</p>
            <p className="text-[8px] text-primary/40 font-bold uppercase tracking-tight leading-none mt-1 truncate">Res. Esmeralda Av. Brasil 973</p>
          </div>
          <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl md:rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary shadow-inner shrink-0">
             <span className="material-symbols-outlined text-xl md:text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>work</span>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="hidden md:block h-8 w-[1px] bg-outline-variant/20"></div>

        {/* Logout */}
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-xl bg-error/5 text-error hover:bg-error hover:text-white transition-all duration-300 font-black text-[9px] md:text-[10px] uppercase tracking-widest"
        >
          <span className="material-symbols-outlined text-lg">logout</span>
          <span className="hidden xl:block">Cerrar Sesión</span>
        </button>
      </div>
    </header>
  );
}
