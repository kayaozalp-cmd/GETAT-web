
import React, { useState } from 'react';
import { videos } from './mockData.ts';

const Videos: React.FC = () => {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 animate-fade-in">
      <div className="flex flex-col gap-4 mb-16">
        <h2 className="text-5xl font-black tracking-tighter">Video <span className="text-primary">Arşivi</span></h2>
        <p className="text-xl text-gray-500 font-medium">Uzman görüşleri ve uygulama rehberleri.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {videos.map(video => (
          <div key={video.id} className="group flex flex-col gap-4">
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow-lg">
              {playingId === video.id ? (
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <div className="cursor-pointer" onClick={() => setPlayingId(video.id)}>
                  <img src={video.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={video.title} />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    <span className="material-symbols-filled text-white text-6xl shadow-2xl">play_circle</span>
                  </div>
                </div>
              )}
            </div>
            <div className="px-2">
              <span className="text-[10px] font-black text-primary uppercase tracking-widest">{video.category}</span>
              <h3 className="text-xl font-black mt-1 line-clamp-2">{video.title}</h3>
              <p className="text-sm text-gray-500 mt-2 line-clamp-2">{video.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
