'use client';

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-secondary-container selection:text-primary">
      {/* Navbar with improved blur and contrast */}
      <nav className="fixed top-0 w-full z-50 glass-panel h-20 flex items-center px-6 md:px-16 justify-between border-b border-outline-variant">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-xl overflow-hidden shadow-lg shadow-primary/10 border border-outline-variant/10">
            <Image 
              src="/assets/brand/logo.jpg" 
              alt="ResCO Perú Logo" 
              fill
              className="object-cover"
            />
          </div>
          <span className="font-headline font-black text-lg md:text-xl tracking-tight text-primary uppercase">ResCO <span className="text-secondary-container">Perú</span></span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Funciones</Link>
          <Link href="#transparency" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Transparencia</Link>
          <Link href="#pricing" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Planes</Link>
          <Link href="#contact" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Contacto</Link>
          <div className="h-6 w-[1px] bg-outline-variant mx-2"></div>
          <Link href="/login" className="text-sm font-bold text-primary hover:opacity-70 transition-all">
            Iniciar Sesión
          </Link>
          <Link href="/login" className="px-6 py-2.5 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
            Probar Gratis
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-primary/5 text-primary"
        >
          <span className="material-symbols-outlined">{isMobileMenuOpen ? 'close' : 'menu'}</span>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[49] md:hidden">
          <div className="absolute inset-0 bg-on-surface/20 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-20 left-0 w-full bg-white border-b border-outline-variant p-8 animate-in slide-in-from-top duration-300">
            <div className="flex flex-col gap-6">
              <Link href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-on-surface">Funciones</Link>
              <Link href="#transparency" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-on-surface">Transparencia</Link>
              <Link href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-on-surface">Planes</Link>
              <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-black text-on-surface">Contacto</Link>
              <div className="h-[1px] w-full bg-outline-variant"></div>
              <Link href="/login" className="w-full py-4 rounded-xl bg-cta-gradient text-white font-black text-center shadow-xl shadow-primary/20">
                Iniciar Sesión
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section with Mesh Background */}
      <section className="relative pt-44 pb-32 px-8 md:px-16 overflow-hidden bg-hero-mesh">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm border border-outline-variant mb-8">
              <div className="w-2 h-2 rounded-full bg-tertiary-fixed animate-pulse"></div>
              <span className="text-[10px] font-black text-on-surface uppercase tracking-widest">Liderando la gestión inmobiliaria</span>
            </div>
            
            <h1 className="font-headline text-5xl md:text-7xl font-black text-primary leading-[1.05] tracking-tight mb-8">
              La era de la <br />
              <span className="inline-block text-transparent bg-clip-text bg-cta-gradient pb-2">
                Administración Inteligente
              </span>
            </h1>
            
            <p className="font-body text-xl text-on-surface-variant max-w-lg mb-12 leading-relaxed opacity-90">
              Software especializado para edificios y condominios en Perú. Gestione cuotas, votaciones y comunicados con transparencia total y precisión técnica.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Link href="/login" className="h-16 px-10 rounded-xl bg-cta-gradient text-white font-black text-xl flex items-center justify-center shadow-2xl shadow-primary/40 hover:brightness-110 hover:-translate-y-1 transition-all">
                Empezar Ahora
              </Link>
              <button className="h-16 px-8 rounded-xl border-2 border-primary/10 bg-white text-primary font-black text-lg flex items-center justify-center gap-3 hover:bg-surface-container-low hover:border-primary/20 transition-all shadow-sm">
                Ver Demo
                <span className="material-symbols-outlined text-2xl">play_circle</span>
              </button>
            </div>
            
            <div className="mt-16 flex items-center gap-8 border-t border-outline-variant pt-8">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-2">Cumplimiento</span>
                <div className="flex gap-4">
                  <span className="text-sm font-black text-on-surface">Ley N° 27157</span>
                  <span className="text-sm font-black text-on-surface">DS 035-2006</span>
                </div>
              </div>
              <div className="w-[1px] h-10 bg-outline-variant"></div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60 mb-2">Estado</span>
                <span className="text-sm font-black text-tertiary-fixed flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed"></span>
                  Sistemas Activos
                </span>
              </div>
            </div>
          </div>
          
          <div className="relative lg:h-[600px] flex items-center justify-center">
            {/* Minimalist Bento Hero Graphic with Elevation */}
            <div className="relative grid grid-cols-6 grid-rows-6 gap-6 w-full h-[540px]">
              {/* Card 1: Finance */}
              <div className="col-span-4 row-span-3 card-lift p-8 flex flex-col justify-between !bg-white">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Estado Financiero</span>
                  <div className="w-8 h-8 rounded-full bg-tertiary-fixed/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary-fixed text-lg">trending_up</span>
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-4xl font-headline font-black text-primary">S/ 45,280</p>
                  <p className="text-[10px] font-bold text-on-surface-variant/60 mt-1 uppercase tracking-widest">Recaudación Abril 2026</p>
                </div>
                <div className="mt-6 h-20 w-full bg-surface-container-low rounded-xl overflow-hidden flex items-end gap-1.5 p-3">
                  {[30, 50, 40, 80, 60, 90, 45, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-secondary-container rounded-t-md hover:bg-primary transition-colors cursor-pointer" style={{ height: `${h}%` }}></div>
                  ))}
                </div>
              </div>
              
              {/* Card 2: Voting (The "Pop" Card) */}
              <div className="col-span-2 row-span-2 bg-cta-gradient rounded-2xl p-6 text-white flex flex-col justify-center items-center shadow-2xl relative overflow-hidden transition-transform hover:scale-105">
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-white/20 rounded-full blur-xl"></div>
                <span className="material-symbols-outlined text-4xl mb-2">how_to_vote</span>
                <span className="text-2xl font-black">98%</span>
                <span className="text-[9px] uppercase tracking-widest font-black opacity-80">Quórum Alcanzado</span>
              </div>
              
              {/* Card 3: Intercom */}
              <div className="col-span-2 row-span-4 card-lift p-8 flex flex-col items-center justify-center gap-5 !bg-white">
                <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center shadow-inner">
                  <span className="material-symbols-outlined text-4xl text-primary font-bold">forum</span>
                </div>
                <div className="text-center">
                  <p className="text-[10px] font-black uppercase tracking-[0.15em] text-on-surface-variant/70 mb-2">Intercomunidado</p>
                  <div className="px-3 py-1 bg-secondary-container/10 rounded-full">
                    <p className="text-xs font-black text-secondary-container uppercase">Digitalizado</p>
                  </div>
                </div>
              </div>
              
              {/* Card 4: Document */}
              <div className="col-span-4 row-span-3 card-lift p-8 !bg-white flex flex-col justify-center">
                <div className="flex items-center gap-5 mb-6">
                   <div className="w-12 h-12 rounded-2xl bg-secondary-fixed/30 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-2xl">description</span>
                   </div>
                   <div>
                     <p className="text-sm font-black text-on-surface">Acta de Asamblea</p>
                     <p className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-widest">Disponible • Hace 1h</p>
                   </div>
                </div>
                <div className="space-y-3">
                   <div className="h-2 w-full bg-surface-container-low rounded-full"></div>
                   <div className="h-2 w-2/3 bg-surface-container-low rounded-full opacity-60"></div>
                </div>
              </div>
            </div>
            
            {/* Background Decorative Blobs */}
            <div className="absolute -z-10 top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[120px]"></div>
            <div className="absolute -z-10 bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px]"></div>
          </div>
        </div>
      </section>

      {/* Feature Bento Grid with Improved Spacing */}
      <section id="features" className="py-32 bg-surface-container-low px-8 md:px-16 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-20 text-center max-w-3xl mx-auto">
            <h2 className="font-headline text-4xl md:text-6xl font-black text-primary mb-6 tracking-tight">Potencia su comunidad</h2>
            <p className="font-body text-on-surface-variant text-xl leading-relaxed opacity-80">Módulos especializados para erradicar la falta de transparencia y optimizar el tiempo de los administradores.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
             <div className="md:col-span-7 card-lift p-8 md:p-12 flex flex-col justify-between group overflow-hidden relative !bg-white">
               <div className="relative z-10">
                 <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center mb-8">
                    <span className="material-symbols-outlined text-primary text-3xl">account_balance</span>
                 </div>
                 <h3 className="text-3xl font-headline font-black text-primary mb-6">Centro de Transparencia</h3>
                 <p className="text-on-surface-variant text-lg leading-relaxed max-w-md opacity-90">Acceso instantáneo a estados de cuenta bancarios, facturas de proveedores y contratos. Sin papeles, sin dudas.</p>
               </div>
               <div className="mt-12 relative z-10">
                 <button className="text-primary font-black text-base flex items-center gap-3 group-hover:translate-x-2 transition-all">
                    Explorar Módulo <span className="material-symbols-outlined">arrow_forward</span>
                 </button>
               </div>
               <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
             </div>
             
             <div className="md:col-span-5 bg-cta-gradient rounded-3xl p-8 md:p-12 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div>
                  <span className="material-symbols-outlined text-5xl mb-10">democracy</span>
                  <h3 className="text-3xl font-headline font-black mb-6">Votación Digital</h3>
                  <p className="text-white/80 text-lg leading-relaxed">Tome decisiones colectivas con validez legal. Quórum calculado automáticamente según porcentajes de alícuotas.</p>
               </div>
               <div className="mt-12">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map(v => (
                         <div key={v} className="w-10 h-10 rounded-full border-2 border-primary bg-white/20 flex items-center justify-center backdrop-blur-sm">
                            <span className="material-symbols-outlined text-sm">person</span>
                         </div>
                      ))}
                    </div>
                    <span className="text-sm font-black uppercase tracking-widest">+120 Vecinos Activos</span>
                  </div>
               </div>
             </div>
             
             <div className="md:col-span-4 card-lift p-6 md:p-10 flex flex-col items-start gap-6 !bg-white">
               <div className="w-16 h-1 bg-cta-gradient rounded-full"></div>
               <h3 className="text-2xl font-headline font-black text-primary">Agenda Inteligente</h3>
               <p className="text-on-surface-variant leading-relaxed">Reserva de áreas comunes, control de mudanzas y visitas desde un solo lugar.</p>
             </div>
             
             <div className="md:col-span-4 card-lift p-6 md:p-10 flex flex-col items-start gap-6 !bg-white">
               <div className="w-12 h-12 bg-secondary-container/10 rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary text-3xl">construction</span>
               </div>
               <h3 className="text-2xl font-headline font-black text-primary">Mantenimiento PRO</h3>
               <p className="text-on-surface-variant leading-relaxed">Gestión de tickets externos y preventivos para elevar la plusvalía del edificio.</p>
             </div>
             
             <div className="md:col-span-4 card-lift p-6 md:p-10 flex flex-col items-start gap-6 !bg-white">
               <div className="w-12 h-12 bg-tertiary-fixed/10 rounded-2xl flex items-center justify-center">
                  <span className="material-symbols-outlined text-tertiary-fixed text-3xl">shopping_basket</span>
               </div>
               <h3 className="text-2xl font-headline font-black text-primary">Bazar Vecinal</h3>
               <p className="text-on-surface-variant leading-relaxed">Fomente la economía local dentro del condominio con nuestro marketplace seguro.</p>
             </div>
          </div>
        </div>
        
        {/* BG Decoration for Section */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px] -translate-x-1/2"></div>
      </section>

      {/* Transparency Section - High Impact Bento */}
      <section id="transparency" className="py-32 bg-surface px-8 md:px-16 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
           <div className="order-2 lg:order-1 relative">
             {/* Visual representation of Transparency */}
             <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 card-lift p-8 !bg-white">
                   <div className="flex justify-between items-center mb-6">
                      <span className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/60">Reporte Mensual Verificado</span>
                      <div className="flex items-center gap-2 px-3 py-1 bg-tertiary-fixed/10 rounded-full">
                         <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed"></span>
                         <span className="text-[9px] font-black text-tertiary-fixed uppercase">Auditado</span>
                      </div>
                   </div>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center">
                         <div className="h-3 w-1/2 bg-surface-container-low rounded-full"></div>
                         <span className="text-sm font-black text-primary">S/ 12,450.00</span>
                      </div>
                      <div className="flex justify-between items-center">
                         <div className="h-3 w-1/3 bg-surface-container-low rounded-full opacity-60"></div>
                         <span className="text-sm font-black text-on-surface-variant/70">S/ 8,120.00</span>
                      </div>
                   </div>
                </div>
                <div className="col-span-1 card-lift p-6 !bg-white flex flex-col items-center text-center">
                   <span className="material-symbols-outlined text-4xl text-secondary mb-3">verified_user</span>
                   <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Blockchain</p>
                   <p className="text-xs font-bold text-on-surface mt-1">Integridad de Datos</p>
                </div>
                <div className="col-span-1 card-lift p-6 !bg-white flex flex-col items-center text-center">
                   <span className="material-symbols-outlined text-4xl text-primary mb-3">cloud_done</span>
                   <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/70">Sincronización</p>
                   <p className="text-xs font-bold text-on-surface mt-1">En Tiempo Real</p>
                </div>
             </div>
             {/* Decorative blob */}
             <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-secondary/5 rounded-full blur-[80px]"></div>
           </div>

           <div className="order-1 lg:order-2">
              <h2 className="font-headline text-4xl md:text-6xl font-black text-primary mb-8 tracking-tight leading-none">
                Confianza construida con <span className="text-secondary-container">Hechos</span>
              </h2>
              <p className="font-body text-xl text-on-surface-variant leading-relaxed mb-10 opacity-90">
                Se acabó la incertidumbre en las juntas. Nuestra plataforma permite a cada residente visualizar en qué se utiliza cada sol del mantenimiento, con auditoría en tiempo real y respaldo digital.
              </p>
              <ul className="space-y-4">
                 {[
                   'Trazabilidad bancaria de cada cuota',
                   'Descarga instantánea de facturas de proveedores',
                   'Historial inmutable de actas y acuerdos',
                   'Alertas de morosidad automática'
                 ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4 group">
                       <div className="w-6 h-6 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                          <span className="material-symbols-outlined text-sm font-bold">check</span>
                       </div>
                       <span className="text-sm font-bold text-on-surface">{item}</span>
                    </li>
                 ))}
              </ul>
           </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-surface-container-low px-8 md:px-16 overflow-hidden relative">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
               <h2 className="font-headline text-4xl md:text-6xl font-black text-primary mb-6 tracking-tight">Planes a su Medida</h2>
               <p className="font-body text-on-surface-variant text-xl opacity-80">Sin costos ocultos. Inversión transparente para su comunidad.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Plan 1 */}
               <div className="card-lift p-10 !bg-white flex flex-col group">
                  <div className="mb-8">
                     <h3 className="text-lg font-black text-on-surface-variant uppercase tracking-[0.2em] mb-4">Esencial</h3>
                     <div className="flex items-end gap-1">
                        <span className="text-4xl font-headline font-black text-primary">S/ 149</span>
                        <span className="text-on-surface-variant/60 font-bold mb-1">/mes</span>
                     </div>
                     <p className="text-xs text-on-surface-variant/70 mt-4 leading-relaxed">Ideal para edificios de hasta 10 unidades habitacionales.</p>
                  </div>
                  <div className="flex-1 space-y-4 mb-10">
                     {['Gestión de Residentes', 'Reportes Financieros', 'Comunicados Básicos', 'Soporte vía Ticket'].map((f, i) => (
                        <div key={i} className="flex items-center gap-3">
                           <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                           <span className="text-sm font-medium text-on-surface-variant">{f}</span>
                        </div>
                     ))}
                  </div>
                  <button className="w-full py-4 rounded-xl border-2 border-primary/10 text-primary font-black text-sm hover:bg-surface-container-low transition-all">Seleccionar Plan</button>
               </div>
               
               {/* Plan 2 - Popular */}
               <div className="card-lift p-6 md:p-10 !bg-white border-2 border-primary/5 flex flex-col relative md:scale-105 shadow-2xl shadow-primary/10 z-10">
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-cta-gradient px-4 py-1.5 rounded-full shadow-lg">
                     <span className="text-[10px] font-black text-white uppercase tracking-widest">Recomendado</span>
                  </div>
                  <div className="mb-8">
                     <h3 className="text-lg font-black text-primary uppercase tracking-[0.2em] mb-4">Profesional</h3>
                     <div className="flex items-end gap-1">
                        <span className="text-4xl font-headline font-black text-primary">S/ 299</span>
                        <span className="text-on-surface-variant/60 font-bold mb-1">/mes</span>
                     </div>
                     <p className="text-xs text-on-surface-variant/70 mt-4 leading-relaxed">Para condominios medianos (hasta 50 unidades).</p>
                  </div>
                  <div className="flex-1 space-y-4 mb-10">
                     {['Transparencia Avanzada', 'Votación Digital ILIMITADA', 'Bazar Vecinal PRO', 'Soporte Prioritario 24/7'].map((f, i) => (
                        <div key={i} className="flex items-center gap-3">
                           <span className="material-symbols-outlined text-secondary-container text-lg">verified</span>
                           <span className="text-sm font-bold text-on-surface">{f}</span>
                        </div>
                     ))}
                  </div>
                  <button className="w-full py-4 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:brightness-110 transition-all">Empezar Ahora</button>
               </div>

               {/* Plan 3 */}
               <div className="card-lift p-10 !bg-white flex flex-col group">
                  <div className="mb-8">
                     <h3 className="text-lg font-black text-on-surface-variant uppercase tracking-[0.2em] mb-4">Edificios Grandes</h3>
                     <div className="flex items-end gap-1">
                        <span className="text-4xl font-headline font-black text-primary">S/ 549</span>
                        <span className="text-on-surface-variant/60 font-bold mb-1">/mes</span>
                     </div>
                     <p className="text-xs text-on-surface-variant/70 mt-4 leading-relaxed">Unidades ilimitadas y soporte multi-sede.</p>
                  </div>
                  <div className="flex-1 space-y-4 mb-10">
                     {['Todo lo Profesional', 'API para Contabilidad', 'Módulo de Reserva PRO', 'Conserjería Digital'].map((f, i) => (
                        <div key={i} className="flex items-center gap-3">
                           <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                           <span className="text-sm font-medium text-on-surface-variant">{f}</span>
                        </div>
                     ))}
                  </div>
                  <button className="w-full py-4 rounded-xl border-2 border-primary/10 text-primary font-black text-sm hover:bg-surface-container-low transition-all">Contáctanos</button>
               </div>
            </div>
         </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-surface px-8 md:px-16 relative overflow-hidden">
         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
               <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-4 block">Hablemos</span>
               <h2 className="font-headline text-4xl md:text-6xl font-black text-primary mb-8 tracking-tight leading-none">¿Listo para transformar su comunidad?</h2>
               <p className="font-body text-xl text-on-surface-variant leading-relaxed mb-12 opacity-90">
                  Nuestro equipo de expertos está listo para asesorarle en la implementación de ResCO Perú en su edificio o condominio.
               </p>
               
               <div className="space-y-8">
                  <div className="flex gap-6 items-start group">
                     <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                        <span className="material-symbols-outlined">call</span>
                     </div>
                     <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mb-1">Teléfono Directo</p>
                        <p className="text-lg font-black text-on-surface">+51 940 424 843</p>
                     </div>
                  </div>
                  <div className="flex gap-6 items-start group">
                     <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-white transition-all">
                        <span className="material-symbols-outlined">mail</span>
                     </div>
                     <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mb-1">Correo Electrónico</p>
                        <p className="text-lg font-black text-on-surface">contacto@rescooperu.com</p>
                     </div>
                  </div>
                  <div className="flex gap-6 items-start group">
                     <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed/5 flex items-center justify-center text-tertiary-fixed shrink-0 group-hover:bg-tertiary-fixed group-hover:text-white transition-all">
                        <span className="material-symbols-outlined">location_on</span>
                     </div>
                     <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40 mb-1">Oficina Central</p>
                        <p className="text-lg font-black text-on-surface">Av. Brasil 973, Jesús María, Lima</p>
                     </div>
                  </div>
               </div>
            </div>
            
            <div className="card-lift p-6 md:p-10 !bg-white border border-outline-variant/10 shadow-2xl relative z-10">
               <form 
                action="https://formspree.io/f/xnjlenzy" 
                method="POST" 
                className="space-y-6"
               >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Nombre Completo</label>
                        <input 
                          name="full-name"
                          type="text" 
                          required
                          placeholder="Ej: Juan Pérez" 
                          className="w-full px-6 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface focus:ring-2 focus:ring-primary/10 transition-all" 
                        />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Correo Corporativo</label>
                        <input 
                          name="email"
                          type="email" 
                          required
                          placeholder="juan@edificio.com" 
                          className="w-full px-6 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface focus:ring-2 focus:ring-primary/10 transition-all" 
                        />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Mensaje o Consulta</label>
                     <textarea 
                      name="message"
                      rows={4} 
                      required
                      placeholder="¿Cómo podemos ayudarle?" 
                      className="w-full px-6 py-4 bg-surface-container-low border-none rounded-2xl outline-none font-bold text-on-surface focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                     ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-5 rounded-2xl bg-cta-gradient text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
                  >
                     Enviar Solicitud
                  </button>
               </form>
            </div>
         </div>
         
         {/* Decorative elements */}
         <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
      </section>

      {/* Improved Footer */}
      <footer className="bg-primary pt-32 pb-12 text-white px-8 md:px-16 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-4 mb-10">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden shadow-xl border border-white/10">
                  <Image 
                    src="/assets/brand/logo.jpg" 
                    alt="ResCO Perú Logo" 
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="font-headline font-black text-2xl tracking-tighter uppercase">ResCO <span className="text-secondary-container">Perú</span></span>
              </div>
              <p className="text-white/60 text-lg max-w-sm leading-relaxed mb-10">
                Solución integral para la administración de edificios bajo normativa legal peruana. Transformamos comunidades en espacios eficientes.
              </p>
              <div className="flex gap-4">
                 {[1, 2, 3].map(i => (
                    <button key={i} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-all border border-white/10">
                      <span className="material-symbols-outlined text-xl">share</span>
                    </button>
                 ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-headline font-black mb-8 text-xs uppercase tracking-[0.3em] text-secondary-container">Recursos</h4>
              <ul className="space-y-5 text-white/50 text-sm font-bold">
                <li><Link href="#" className="hover:text-white transition-colors">Términos y condiciones</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Privacidad de datos</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Ley N° 27157</Link></li>
                <li><Link href="#" className="text-white/30 cursor-default">RUC: 20608492813</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-headline font-black mb-8 text-xs uppercase tracking-[0.3em] text-secondary-container">Sede Central</h4>
              <div className="space-y-6 text-white/50 text-sm font-bold">
                <div className="flex items-start gap-3">
                   <span className="material-symbols-outlined text-secondary-container text-xl">location_on</span>
                   <p>Av. Brasil 973, Jesús María<br />Lima, Perú</p>
                </div>
                <div className="flex items-center gap-3">
                   <span className="material-symbols-outlined text-secondary-container text-xl">call</span>
                   <p>+51 940 424 843</p>
                </div>
                <div className="flex items-center gap-3">
                   <span className="material-symbols-outlined text-secondary-container text-xl">mail</span>
                   <p>soporte@rescooperu.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <p className="text-[10px] text-white/30 uppercase tracking-[0.4em] font-black mb-2">© 2026 ResCO Perú • Residenciales & Condominios Organizados</p>
              <p className="text-[9px] text-white/20 uppercase tracking-[0.2em] font-bold">Desarrollado por Yeti en DW - Automatizaciones</p>
            </div>
            <div className="flex items-center gap-4">
               <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
                 <span className="text-[9px] text-white/60 font-black uppercase tracking-widest">Sistemas Operativos</span>
               </div>
               <div className="w-2 h-2 rounded-full bg-tertiary-fixed shadow-[0_0_10px_#00d98b]"></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
