'use client';

import { useState } from 'react';
import DashboardHeader from '@/components/dashboard/header';

const items = [
  {
    id: '1',
    title: 'Postres Caseros "La Abuela"',
    category: 'Comida',
    price: 'S/ 15.00',
    seller: 'Elena Rodríguez',
    unit: 'Torre 02 - 501',
    description: 'Deliciosos queques de naranja y chocolate, recién horneados. Pedidos con 2h de anticipación.',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'Disponible'
  },
  {
    id: '2',
    title: 'Clases de Yoga a Domicilio',
    category: 'Servicios',
    price: 'S/ 40.00',
    seller: 'Lucía Alarcón',
    unit: 'Torre 04 - 304',
    description: 'Sesiones personalizadas de Hatha Yoga para todos los niveles. Disponibilidad fines de semana.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'Últimos cupos'
  },
  {
    id: '3',
    title: 'Cámara Fotográfica Sony A6000',
    category: 'Electrónica',
    price: 'S/ 1,200.00',
    seller: 'Jorge Villacorta',
    unit: 'Torre 01 - 202',
    description: 'En perfecto estado, incluye lente 16-50mm y batería extra. Poco uso.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'Negociable'
  },
  {
    id: '4',
    title: 'Aceites Esenciales Naturales',
    category: 'Bienestar',
    price: 'S/ 25.00',
    seller: 'Marisol Espinoza',
    unit: 'Torre 02 - 105',
    description: 'Extractos puros de lavanda, menta y eucalipto. Ideal para difusores.',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=200&h=200',
    status: 'Disponible'
  },
];

export default function MarketplacePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <DashboardHeader title="Bazar Vecinal" />

      <div className="pt-20 flex-1">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-10">
          <div>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-secondary mb-2 block">Economía Colaborativa</span>
            <h2 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Marketplace del Condominio</h2>
            <p className="text-on-surface-variant mt-2 max-w-xl leading-relaxed">Descubra productos y servicios ofrecidos por sus propios vecinos. Fomente el comercio local en un entorno seguro.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2.5 rounded-xl bg-cta-gradient text-white font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
            Publicar Anuncio
          </button>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-4 overflow-x-auto pb-4 mb-8 no-scrollbar">
           {['Todos', 'Comida', 'Servicios', 'Electrónica', 'Hogar', 'Bienestar'].map((cat) => (
             <button key={cat} className={`px-5 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all border ${
               cat === 'Todos' 
               ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
               : 'bg-white text-on-surface-variant border-outline-variant/10 hover:border-primary/30'
             }`}>
               {cat}
             </button>
           ))}
        </div>

        {/* Marketplace Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
           {items.map((item) => (
             <div key={item.id} className="card-lift !bg-white group overflow-hidden flex flex-col">
                <div className="relative h-48 w-full overflow-hidden">
                   <img 
                     src={item.image} 
                     alt={item.title} 
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                   />
                   <div className="absolute top-3 left-3">
                      <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[9px] font-black uppercase tracking-widest text-primary shadow-sm">
                         {item.category}
                      </span>
                   </div>
                   <div className="absolute top-3 right-3">
                      <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest text-white shadow-sm ${
                        item.status === 'Disponible' ? 'bg-tertiary-fixed' : 'bg-secondary'
                      }`}>
                         {item.status}
                      </span>
                   </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                   <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-black text-on-surface group-hover:text-primary transition-colors line-clamp-1">{item.title}</h4>
                   </div>
                   <p className="text-xs text-on-surface-variant line-clamp-2 mb-4 leading-relaxed opacity-80">
                      {item.description}
                   </p>
                   
                   <div className="mt-auto">
                      <div className="flex items-center gap-3 mb-4 p-2 bg-surface-container-low rounded-xl">
                         <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-[10px]">
                            {item.seller.split(' ').map(n => n[0]).join('')}
                         </div>
                         <div>
                            <p className="text-[10px] font-black text-on-surface leading-none">{item.seller}</p>
                            <p className="text-[9px] text-on-surface-variant font-bold uppercase mt-1 tracking-tighter">{item.unit}</p>
                         </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                         <span className="text-lg font-black text-primary">{item.price}</span>
                         <button className="p-2.5 rounded-xl bg-surface-container-high text-on-surface-variant hover:bg-primary hover:text-white transition-all">
                            <span className="material-symbols-outlined text-lg">chat_bubble</span>
                         </button>
                      </div>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Marketplace Policy */}
        <div className="p-8 bg-surface-container-low/50 border border-outline-variant/10 rounded-[2rem] flex items-start gap-6 mb-10">
           <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-secondary shadow-sm">
              <span className="material-symbols-outlined">security</span>
           </div>
           <div>
              <h5 className="text-sm font-black text-on-surface mb-1">Guía de Seguridad del Bazar</h5>
              <p className="text-xs text-on-surface-variant leading-relaxed opacity-80 max-w-3xl">
                ResCO Perú no procesa pagos directamente. El Bazar Vecinal es una vitrina para fomentar la economía del edificio. Recomendamos realizar las transacciones en lugares públicos del condominio y verificar el producto antes de pagar.
              </p>
           </div>
        </div>
      </div>

      {/* Post Ad Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-2 block">Nuevo Anuncio</span>
                  <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Vender en el Bazar</h3>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">¿Qué está vendiendo u ofreciendo?</label>
                  <input type="text" placeholder="Ej: Queque de Naranja Casero" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Precio (S/)</label>
                    <input type="text" placeholder="0.00" className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Categoría</label>
                    <select className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-sm appearance-none cursor-pointer">
                      <option>Comida</option>
                      <option>Servicios</option>
                      <option>Electrónica</option>
                      <option>Hogar</option>
                      <option>Bienestar</option>
                      <option>Ropa / Accesorios</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/50 ml-1">Descripción del Producto</label>
                  <textarea rows={4} placeholder="Detalles, ingredientes, estado del producto..." className="w-full px-5 py-4 bg-surface-container-low border-none rounded-2xl outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-sm resize-none" required></textarea>
                </div>

                <div className="p-8 border-2 border-dashed border-outline-variant/30 rounded-3xl flex flex-col items-center justify-center gap-3 hover:border-primary/30 transition-all cursor-pointer group">
                  <span className="material-symbols-outlined text-3xl text-on-surface-variant/30 group-hover:text-primary transition-colors">add_a_photo</span>
                  <p className="text-[10px] font-black uppercase tracking-widest text-on-surface-variant/40">Subir Imagen del Producto</p>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 rounded-2xl bg-cta-gradient text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all mt-4"
                >
                  PUBLICAR EN EL BAZAR
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
