import React, { useState } from 'react';
import { videos } from '../mockData';

const Videos: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Tümü');

  const categories = ['Tümü', 'Akupunktur', 'Yoga', 'Bitkisel Tedaviler', 'Beslenme', 'Meditasyon'];

  const filteredVideos = activeFilter === 'Tümü' 
    ? videos 
    : videos.filter(v => v.category === activeFilter);

  return (
    <div className="flex flex-1 flex-col px-4 max-w-6xl mx-auto w-full py-8 animate-fade-in">
       {/* Header */}
       <div className="flex flex-col gap-4 mb-8">
          <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Video Kütüphanesi</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">Geleneksel ve tamamlayıcı tıp hakkında bilgilendirici videolara göz atın.</p>
       </div>

       {/* Search & Filter */}
       <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
               <span className="material-symbols-outlined text-gray-400">search</span>
             </div>
             <input 
               type="text" 
               className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-xl leading-5 bg-black/5 dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:bg-white dark:focus:bg-gray-800 focus:ring-2 focus:ring-primary transition-colors"
               placeholder="Video, konu veya eğitmen ara..."
             />
          </div>
          <button className="flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-gray-700 dark:text-white bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors gap-2">
             <span className="material-symbols-outlined">filter_list</span>
             Filtrele
          </button>
       </div>

       {/* Category Chips */}
       <div className="flex gap-3 overflow-x-auto pb-4 mb-4 scrollbar-hide">
          {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveFilter(cat)}
               className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                 activeFilter === cat 
                   ? 'bg-primary/20 text-primary-dark dark:text-primary ring-1 ring-primary' 
                   : 'bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-black/10 dark:hover:bg-white/10'
               }`}
             >
               {cat}
             </button>
          ))}
       </div>

       {/* Video Grid */}
       <section>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Öne Çıkan Videolar</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
             {filteredVideos.map((video) => (
                <div key={video.id} className="flex flex-col gap-3 group cursor-pointer">
                   <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-gray-200 dark:bg-gray-800">
                      <img 
                        src={video.thumbnail} 
                        alt={video.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                         <span className="material-symbols-filled text-white text-6xl drop-shadow-lg scale-75 group-hover:scale-100 transition-transform">play_circle</span>
                      </div>
                      <span className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded">
                        {video.duration}
                      </span>
                   </div>
                   <div className="flex flex-col gap-1">
                      <p className="text-sm font-bold text-primary dark:text-primary-light uppercase tracking-wider">{video.category}</p>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight group-hover:text-primary transition-colors">{video.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">{video.description}</p>
                   </div>
                </div>
             ))}
          </div>
       </section>

       {/* Load More */}
       <div className="flex justify-center mt-12 mb-8">
          <button className="px-8 py-3 bg-primary hover:bg-primary-dark text-white font-bold rounded-lg transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
             Daha Fazla Yükle
          </button>
       </div>
    </div>
  );
};

export default Videos;
