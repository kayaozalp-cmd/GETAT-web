
import React, { useState } from 'react';
import { infographics } from './mockData.ts';

const Infographics: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="flex flex-1 flex-col px-6 max-w-7xl mx-auto w-full py-12 animate-fade-in relative">
       {/* Header Section */}
       <div className="flex flex-col gap-4 mb-12">
          <div className="flex items-center gap-3 text-primary mb-2">
            <span className="material-symbols-outlined">analytics</span>
            <span className="text-xs font-black uppercase tracking-[0.3em]">Görsel Arşiv</span>
          </div>
          <h1 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter leading-none">
            İnfografik <span className="text-primary">Kütüphanesi</span>
          </h1>
          <p className="text-xl text-gray-500 font-medium max-w-2xl">
            Geleneksel ve tamamlayıcı tıp yöntemlerini, resmi verilerle hazırlanmış görsel rehberler üzerinden inceleyin.
          </p>
       </div>

       {/* Infographics Grid */}
       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {infographics.map((item) => (
            <div 
              key={item.id} 
              onClick={() => setSelectedImage(item.image)}
              className="group relative aspect-video overflow-hidden rounded-[2.5rem] cursor-pointer shadow-2xl hover:shadow-primary/10 transition-all duration-700 border-4 border-white dark:border-gray-800 bg-white dark:bg-gray-900"
            >
               <img 
                 src={item.image} 
                 alt={item.title} 
                 className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-1000 group-hover:scale-110"
               />
               
               {/* Overlay with glass effect */}
               <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="bg-white/90 dark:bg-black/80 px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 transform scale-90 group-hover:scale-100 transition-transform duration-500">
                    <span className="material-symbols-outlined text-primary">zoom_in</span>
                    <span className="text-xs font-black uppercase tracking-widest text-gray-900 dark:text-white">Büyütmek için tıkla</span>
                  </div>
               </div>
            </div>
          ))}
       </div>

       {/* Lightbox / Full Screen Modal */}
       {selectedImage && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 md:p-10 transition-all duration-500 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
             {/* Close Button */}
             <button 
               className="absolute top-8 right-8 h-14 w-14 flex items-center justify-center bg-white/10 hover:bg-primary rounded-full text-white transition-all transform hover:rotate-90 z-[110]"
               onClick={() => setSelectedImage(null)}
             >
                <span className="material-symbols-outlined text-3xl">close</span>
             </button>
             
             {/* Main Image Container */}
             <div className="relative w-full h-full flex items-center justify-center">
                <img 
                  src={selectedImage} 
                  alt="Enlarged view" 
                  className="max-w-full max-h-full object-contain rounded-xl shadow-[0_0_100px_rgba(17,212,50,0.2)] animate-scale-in"
                  onClick={(e) => e.stopPropagation()}
                />
             </div>

             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-[10px] font-black uppercase tracking-[0.5em] flex items-center gap-3 pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse"></span>
                Kapatmak için dışarıya tıklayın
                <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-pulse"></span>
             </div>
          </div>
       )}

       {/* Footer Count Info */}
       <div className="mt-24 py-12 text-center border-t border-gray-100 dark:border-gray-800">
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
            Toplam {infographics.length} dijital içerik görüntüleniyor
          </p>
       </div>
    </div>
  );
};

export default Infographics;
