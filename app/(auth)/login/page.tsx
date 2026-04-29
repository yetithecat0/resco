'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (role: 'residente' | 'admin') => {
    setIsLoading(true);
    // Set demo cookie with role
    document.cookie = `demo-access=true; role=${role}; path=/; max-age=3600`;
    
    setTimeout(() => {
      if (role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/dashboard');
      }
    }, 800);
  };

  return (
    <div className="card-lift p-10 !bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl">
      <div className="flex flex-col items-center mb-10">
        <div className="relative w-20 h-20 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 mb-6 group hover:scale-105 transition-transform border-4 border-white">
          <Image 
            src="/assets/brand/logo.jpg" 
            alt="ResCO Perú Logo" 
            fill
            className="object-cover"
          />
        </div>
        <h1 className="font-headline text-3xl font-black text-primary tracking-tight">Bienvenido</h1>
        <p className="text-on-surface-variant text-sm font-bold mt-2 opacity-70 italic tracking-tight">ResCO Perú • Gestión Residencial</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70 ml-1">Correo Electrónico</label>
          <div className="relative group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-lg">mail</span>
            <input 
              type="email" 
              placeholder="nombre@ejemplo.com"
              className="w-full pl-11 pr-4 py-3.5 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-secondary/30 transition-all outline-none"
              defaultValue="demo@rescooperu.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center ml-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Contraseña</label>
          </div>
          <div className="relative group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-lg">lock</span>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full pl-11 pr-4 py-3.5 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-secondary/30 transition-all outline-none"
              defaultValue="password123"
            />
          </div>
        </div>

        <button 
          className="w-full py-4 rounded-xl bg-surface-container-high text-primary font-black text-sm hover:bg-surface-container-highest transition-all border border-outline-variant/10"
        >
          Iniciar Sesión
        </button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline-variant/10"></div>
          </div>
          <div className="relative flex justify-center text-[10px]">
            <span className="px-4 bg-white text-on-surface-variant/40 font-black uppercase tracking-widest">O accede de forma rápida</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
           <button 
             onClick={() => handleLogin('residente')}
             disabled={isLoading}
             className={`w-full py-4 rounded-xl bg-surface-container-high text-primary font-black text-xs hover:bg-surface-container-highest active:scale-95 transition-all flex items-center justify-center gap-3 border border-outline-variant/10 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
           >
              <span className="material-symbols-outlined text-lg">person</span>
              ACCESO VECINO (DEMO)
           </button>
           
           <button 
             onClick={() => handleLogin('admin')}
             disabled={isLoading}
             className={`w-full py-4 rounded-xl bg-cta-gradient text-white font-black text-xs shadow-xl shadow-primary/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-3 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
           >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                 <>
                   <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
                   INGRESO ADMINISTRACIÓN
                 </>
              )}
           </button>
        </div>
      </div>

      <p className="text-center text-[10px] text-on-surface-variant/40 font-black uppercase tracking-[0.2em] mt-10">
        ResCO Perú • Gestión Residencial Autorizada
      </p>
    </div>
  );
}
