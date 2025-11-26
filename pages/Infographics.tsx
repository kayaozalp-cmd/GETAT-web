import React from 'react';
import { infographics } from '../mockData';

const Infographics: React.FC = () => {
  return (
    <div className="flex flex-1 flex-col px-4 max-w-6xl mx-auto w-full py-8 animate-fade-in">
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
       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {infographics.map((item) => (
             <div key={item.id} className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-xl transition-all duration-300">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                
                <div className="relative flex h-full flex-col justify-end p-5 z-10">
                   <span className="inline-block px-2 py-1 mb-2 text-xs font-bold bg-primary text-white rounded-md w-fit uppercase tracking-wider">{item.category}</span>
                   <h3 className="text-white text-lg font-bold leading-snug line-clamp-3 group-hover:text-primary-light transition-colors">{item.title}</h3>
                </div>

                {/* Overlay Actions */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                   <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white hover:text-primary transition-all transform hover:scale-110">
                      <span className="material-symbols-outlined">visibility</span>
                   </button>
                   <button className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md hover:bg-white hover:text-primary transition-all transform hover:scale-110">
                      <span className="material-symbols-outlined">download</span>
                   </button>
                </div>
             </div>
          ))}
       </div>

       {/* Pagination */}
       <div className="flex justify-center items-center gap-2 mt-10">
          <button className="h-10 w-10 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors">
             <span className="material-symbols-outlined">chevron_left</span>
          </button>
          {[1, 2, 3].map(page => (
             <button key={page} className={`h-10 w-10 flex items-center justify-center rounded-lg font-bold transition-colors ${page === 1 ? 'bg-primary/20 text-primary-dark dark:text-primary' : 'hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
                {page}
             </button>
          ))}
          <span className="text-gray-400">...</span>
          <button className="h-10 w-10 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors">
             <span className="material-symbols-outlined">chevron_right</span>
          </button>
       </div>
    </div>
  );
};

export default Infographics;
