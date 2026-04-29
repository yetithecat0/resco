'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const navItems = [
  { href: '/dashboard', label: 'Resumen general', icon: 'dashboard' },
  { href: '/dashboard/residentes', label: 'Residentes', icon: 'groups' },
  { href: '/dashboard/transparencia', label: 'Transparencia', icon: 'visibility' },
  { href: '/dashboard/votaciones', label: 'Votaciones', icon: 'how_to_vote' },
  { href: '/dashboard/proveedores', label: 'Proveedores', icon: 'store' },
  { href: '/dashboard/marketplace', label: 'Marketplace', icon: 'shopping_basket' },
  { href: '/dashboard/agenda', label: 'Agenda', icon: 'event' },
  { href: '/dashboard/intercomunicador', label: 'Intercomunicador', icon: 'forum' },
  { href: '/dashboard/tickets', label: 'Tickets', icon: 'confirmation_number' },
  { href: '/dashboard/reservas', label: 'Reservas', icon: 'calendar_month' },
];

const secondaryItems = [
  { href: '/dashboard/configuracion', label: 'Configuración', icon: 'settings' },
  { href: '/dashboard/soporte', label: 'Soporte', icon: 'help' },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/dashboard') return pathname === '/dashboard';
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
        fixed left-0 top-0 h-screen w-64 flex flex-col p-4 z-50 
        bg-surface-container-low dark:bg-slate-900 shadow-sm border-r border-outline-variant/5
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo Section */}
        <div className="flex items-center justify-between px-2 mb-8">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-lg overflow-hidden shadow-lg shadow-primary/10 border border-outline-variant/10">
              <Image 
                src="/assets/brand/logo.jpg" 
                alt="ResCO Logo" 
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-lg font-black text-primary dark:text-blue-500 leading-none tracking-tight">ResCO <span className="text-secondary-container text-xs">Perú</span></h1>
              <p className="text-[0.6rem] font-medium tracking-tight text-on-surface-variant/70 uppercase mt-1">
                Residenciales & Condominios
              </p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 text-on-surface-variant">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => { if(window.innerWidth < 1024) onClose?.(); }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 transition-all duration-200 group rounded-md
                  ${active 
                    ? 'bg-surface-container-lowest dark:bg-slate-800 text-primary dark:text-blue-300 shadow-sm font-semibold translate-x-1' 
                    : 'text-on-surface-variant dark:text-slate-500 hover:text-primary hover:bg-surface-container-high dark:hover:bg-slate-800'
                  }
                `}
              >
                <span className={`material-symbols-outlined ${active ? 'text-primary dark:text-blue-300' : 'text-on-surface-variant/70 group-hover:text-primary'}`}>
                  {item.icon}
                </span>
                <span className="text-sm tracking-tight">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Secondary Navigation */}
        <div className="mt-auto pt-4 border-t border-outline-variant/10 space-y-1">
          {secondaryItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => { if(window.innerWidth < 1024) onClose?.(); }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 transition-all duration-200 group rounded-md
                  ${active 
                    ? 'bg-surface-container-lowest dark:bg-slate-800 text-primary dark:text-blue-300 shadow-sm font-semibold' 
                    : 'text-on-surface-variant hover:text-primary'
                  }
                `}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {item.icon}
                </span>
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </aside>
    </>
  );
}