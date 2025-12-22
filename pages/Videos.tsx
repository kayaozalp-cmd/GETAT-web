
import React, { useState, useEffect } from 'react';
import { videos } from '../mockData.ts';
import { Video } from '../types.ts';

// Define explicit props interface for VideoCard
interface VideoCardProps {
  video: Video;
  isPlaying: boolean;
  onPlay: (id: string) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ 
  video, 
  isPlaying, 
  onPlay 
}) => {
  const [isClicked, setIsClicked] = useState(false);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Trigger pop animation
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 200);
    // Call original onPlay
    onPlay(video.id);
  };

  return (
    <div className="flex flex-col gap-3 group">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-gray-200 dark:bg-gray-800 shadow-xl border border-gray-100 dark:border-gray-800">
        {isPlaying && video.youtubeId ? (
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0"
          ></iframe>
        ) : (
          <div className="relative w-full h-full cursor-pointer" onClick={handlePlayClick}>
            <img 
              src={video.thumbnail} 
              alt={video.title} 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-colors duration-500" />

            {/* Play Button Container */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center gap-5">
                 
                 {/* Enhanced Glassmorphism Play Button with Animation */}
                 <div className={`
                    relative flex h-20 w-20 items-center justify-center rounded-full 
                    bg-white/20 backdrop-blur-xl border-2 border-white/50 shadow-2xl 
                    transition-all duration-300 
                    ${isClicked ? 'scale-90 bg-white/40' : 'group-hover:scale-110 group-hover:bg-white/30'}
                 `}>
                    {/* Inner pulse ring for prominence */}
                    <div className="absolute inset-0 rounded-full bg-white/30 animate-ping opacity-0 group-hover:opacity-40 pointer-events-none" />
                    
                    <span className={`
                        material-symbols-filled text-white text-5xl transition-all duration-300
                        ${isClicked ? 'scale-75' : 'translate-x-1'}
                    `}>
                        play_arrow
                    </span>
                 </div>

                 {/* "Hemen İzle" Label */}
                 <div className="overflow-hidden h-6 flex items-center justify-center">
                    <span className="text-white text-[10px] font-black uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-full group-hover:translate-y-0 drop-shadow-lg">
                        Hemen İzle
                    </span>
                 </div>
              </div>
            </div>

            {/* Duration Badge */}
            <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-black px-2 py-1 rounded-lg border border-white/10">
              {video.duration}
            </span>
          </div>
        )}
      </div>

      {/* Video Info Section */}
      <div className="flex flex-col gap-2 px-2 py-1">
        <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <p className="text-[11px] font-black text-primary dark:text-primary-light uppercase tracking-widest">{video.category}</p>
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug group-hover:text-primary transition-colors line-clamp-2">
            {video.title}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 font-medium opacity-80">
            {video.description}
        </p>
      </div>
    </div>
  );
};

const Videos: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('Tümü');
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const categories = ['Tümü', 'Genel Bilgilendirme', 'Akupunktur', 'Hacamat', 'Fitoterapi', 'Ozon Terapi', 'Mezoterapi', 'Sülük Tedavisi', 'Proloterapi', 'Homeopati', 'Osteopati'];

  const filteredVideos = activeFilter === 'Tümü' 
    ? videos 
    : videos.filter(v => v.category === activeFilter);

  return (
    <div className="flex flex-1 flex-col px-4 max-w-6xl mx-auto w-full py-8 animate-fade-in">
       {/* Header with Title & Stats */}
       <div className="flex flex-col gap-6 mb-12">
          <div className="flex flex-col gap-2">
            <h1 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
                Video <span className="text-primary">Arşivi</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">Uzman görüşleri ve uygulama videoları ile GETAT dünyasını keşfedin.</p>
          </div>
          
          {/* Ministery/Source Note */}
          <div className="flex items-center gap-4 bg-primary/5 dark:bg-primary/10 border border-primary/20 p-5 rounded-2xl">
             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-3xl">verified_user</span>
             </div>
             <div className="flex flex-col">
                <span className="text-xs font-black uppercase tracking-wider text-primary">Resmi Kaynak</span>
                <p className="text-gray-700 dark:text-gray-300 text-sm font-bold">
                    Tüm videolar T.C. Sağlık Bakanlığı resmî youtube kanalı içerikleridir.
                </p>
             </div>
          </div>
       </div>

       {/* Filters & Search */}
       <div className="sticky top-[80px] z-40 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md pb-6 pt-2 -mx-4 px-4 flex flex-col gap-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mask-fade-edges">
             {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveFilter(cat);
                    setPlayingVideoId(null);
                  }}
                  className={`
                    whitespace-nowrap px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all
                    ${activeFilter === cat 
                      ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-800'}
                  `}
                >
                  {cat}
                </button>
             ))}
          </div>

          <div className="relative group">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
               <span className="material-symbols-outlined text-gray-400 group-focus-within:text-primary transition-colors">search</span>
             </div>
             <input 
               type="text" 
               className="block w-full pl-12 pr-4 py-4 border-2 border-transparent rounded-2xl leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:border-primary/30 focus:ring-4 focus:ring-primary/5 shadow-sm transition-all"
               placeholder="Video başlığı veya kategori ara..."
             />
          </div>
       </div>

       {/* Video Grid */}
       <section className="mt-8">
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
               {filteredVideos.map((video) => (
                  <VideoCard 
                    key={video.id} 
                    video={video} 
                    isPlaying={playingVideoId === video.id}
                    onPlay={(id) => setPlayingVideoId(id)}
                  />
               ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">video_library_off</span>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Video Bulunamadı</h3>
                <p className="text-gray-500">Arama kriterlerinize uygun video mevcut değil.</p>
            </div>
          )}
       </section>

       {/* Load More Button */}
       <div className="flex justify-center mt-20 mb-12">
          <button className="group flex items-center gap-3 px-10 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl">
             <span>Daha Fazla Yükle</span>
             <span className="material-symbols-outlined group-hover:translate-y-1 transition-transform">keyboard_double_arrow_down</span>
          </button>
       </div>
    </div>
  );
};

export default Videos;
