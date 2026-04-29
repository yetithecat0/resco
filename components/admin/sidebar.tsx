'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const adminNavItems = [
  { href: '/admin', label: 'Panel de Control', icon: 'analytics' },
  { href: '/admin/unidades', label: 'Unidades y Residentes', icon: 'domain' },
  { href: '/admin/cuotas', label: 'Gestión de Cuotas', icon: 'payments' },
  { href: '/admin/conciliacion', label: 'Conciliación Bancaria', icon: 'account_balance' },
  { href: '/admin/votaciones', label: 'Procesos Electorales', icon: 'how_to_vote' },
  { href: '/admin/comunicados', label: 'Comunicados Masivos', icon: 'campaign' },
  { href: '/admin/mantenimiento', label: 'Plan de Mantenimiento', icon: 'engineering' },
  { href: '/admin/proveedores', label: 'Gestión de Proveedores', icon: 'handshake' },
  { href: '/admin/documentos', label: 'Archivo Digital', icon: 'folder_managed' },
];

const settingItems = [
  { href: '/admin/configuracion', label: 'Ajustes del Sistema', icon: 'settings' },
  { href: '/admin/auditoria', label: 'Logs de Auditoría', icon: 'policy' },
];

interface AdminSidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-on-surface/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed left-0 top-0 h-screen w-72 flex flex-col p-4 z-50 
        bg-white shadow-[4px_0_24px_-10px_rgba(0,0,0,0.05)] border-r border-outline-variant/10
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Section - Premium Light */}
        <div className="flex items-center justify-between px-3 mb-10 mt-2">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-xl overflow-hidden shadow-md border border-outline-variant/10">
              <Image 
                src="/assets/brand/logo.jpg" 
                alt="ResCO Logo" 
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-xl font-black text-primary leading-none tracking-tight">ResCO <span className="text-secondary-container text-sm">PRO</span></h1>
              <p className="text-[0.6rem] font-bold tracking-[0.15em] text-on-surface-variant/40 uppercase mt-1">
                Panel Administrativo
              </p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 text-on-surface-variant">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto pr-2 custom-scrollbar">
          <div className="px-4 mb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-on-surface-variant/30">Módulos de Gestión</span>
          </div>
          {adminNavItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => { if(window.innerWidth < 1024) onClose?.(); }}
                className={`
                  flex items-center gap-4 px-4 py-3.5 transition-all duration-300 group rounded-xl
                  ${active 
                    ? 'bg-primary/5 text-primary border border-primary/10 font-bold translate-x-1' 
                    : 'text-on-surface-variant/60 hover:text-primary hover:bg-surface-container-low'
                  }
                `}
              >
                <span className={`material-symbols-outlined text-xl ${active ? 'text-primary' : 'text-on-surface-variant/40 group-hover:text-primary'}`}>
                  {item.icon}
                </span>
                <span className="text-xs tracking-wide uppercase font-black">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Admin Footer Navigation */}
        <div className="mt-auto pt-6 border-t border-outline-variant/10 space-y-1.5">
          {settingItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => { if(window.innerWidth < 1024) onClose?.(); }}
                className={`
                  flex items-center gap-4 px-4 py-3.5 transition-all duration-300 group rounded-xl
                  ${active 
                    ? 'bg-primary/5 text-primary font-bold' 
                    : 'text-on-surface-variant/60 hover:text-primary hover:bg-surface-container-low'
                  }
                `}
              >
                <span className="material-symbols-outlined text-xl text-on-surface-variant/40 group-hover:text-primary">
                  {item.icon}
                </span>
                <span className="text-xs font-black uppercase tracking-widest">{item.label}</span>
              </Link>
            );
          })}
          
          {/* User Quick Info */}
          <div className="mt-4 p-4 rounded-2xl bg-surface-container-low border border-outline-variant/10 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-[10px] font-bold shadow-lg shadow-primary/20">AM</div>
            <div className="overflow-hidden">
                <p className="text-[10px] font-black text-on-surface truncate">Admin Principal</p>
                <p className="text-[8px] font-bold text-on-surface-variant/40 uppercase tracking-tighter">Super Usuario</p>
                <p className="text-[7px] font-bold text-primary/40 uppercase tracking-tight mt-0.5">Res. Esmeralda Av. Brasil 973</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
