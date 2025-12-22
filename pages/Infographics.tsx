
import React, { useState } from 'react';
import { infographics } from '../mockData.ts';

const Infographics: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="flex flex-1 flex-col px-4 max-w-6xl mx-auto w-full py-8 animate-fade-in relative">
       <div className="flex flex-wrap justify-between gap-4 mb-8">
         <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">İnfografik Kütüphanesi</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">Geleneksel ve tamamlayıcı tıp konularını anlaşılır görsellerle keşfedin.</p>
         </div>
       </div>

       {/* Controls */}
       <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
             <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
               <span className="material-symbols-outlined">search</span>
             </span>
             <input type="text" className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border-none rounded-xl shadow-sm focus:ring-2 focus:ring-primary text-gray-900 dark:text-white" placeholder="İnfografiklerde ara..." />
          </div>
          <div className="relative min-w-[200px]">
             <select className="w-full pl-4 pr-10 py-3 bg-white dark:bg-gray-800 border-none rounded-xl shadow-sm focus:ring-2 focus:ring-primary text-gray-900 dark:text-white appearance-none cursor-pointer">
                <option>Yeni Eklenenler</option>
                <option>En Popüler</option>
             </select>
             <span className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                <span className="material-symbols-outlined">expand_more</span>
             </span>
          </div>
       </div>

       {/* Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {infographics.map((item) => (
             <div 
               key={item.id} 
               onClick={() => setSelectedImage(item.image)}
               className="group relative aspect-video overflow-hidden rounded-[2rem] cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 border-4 border-white dark:border-gray-800"
             >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                <div className="relative flex h-full flex-col justify-end p-8 z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                   <span className="inline-block px-4 py-1.5 mb-3 text-[10px] font-black bg-primary text-white rounded-full w-fit uppercase tracking-widest shadow-lg">{item.category}</span>
                   <h3 className="text-white text-xl font-black leading-tight group-hover:text-primary transition-colors drop-shadow-lg">{item.title}</h3>
                </div>

                {/* Overlay Actions */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/40 backdrop-blur-[4px] opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                   <div className="flex flex-col items-center gap-3">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-primary shadow-2xl transform scale-50 group-hover:scale-100 transition-all duration-500 delay-100">
                         <span className="material-symbols-outlined text-3xl">zoom_in</span>
                      </div>
                      <span className="text-white text-xs font-black uppercase tracking-[0.2em] drop-shadow-md">Görseli Büyüt</span>
                   </div>
                </div>
             </div>
          ))}
       </div>

       {/* Lightbox / Modal */}
       {selectedImage && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-10 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
             <button 
               className="absolute top-6 right-6 h-12 w-12 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full text-white transition-all transform hover:rotate-90"
               onClick={() => setSelectedImage(null)}
             >
                <span className="material-symbols-outlined text-3xl">close</span>
             </button>
             
             <div className="relative w-full h-full flex items-center justify-center p-4">
                <img 
                  src={selectedImage} 
                  alt="Enlarged view" 
                  className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_100px_rgba(17,212,50,0.15)] animate-scale-in"
                  onClick={(e) => e.stopPropagation()}
                />
             </div>

             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-xs font-medium uppercase tracking-[0.3em] flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">info</span>
                Kapatmak için herhangi bir yere tıklayın
             </div>
          </div>
       )}

       {/* Simple Footer Text */}
       <div className="mt-20 py-10 text-center border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm font-bold text-gray-400">Toplam {infographics.length} görsel listelendi.</p>
       </div>
    </div>
  );
};

export default Infographics;
