
import React from 'react';
import { ViewState } from './types.ts';

interface LayoutProps {
  children: React.ReactNode;
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#f8faf8] dark:bg-[#0c130d] text-gray-900 dark:text-white flex flex-col transition-colors duration-500">
      {/* Next.js tarzı şık Header */}
      <header className="sticky top-0 z-[60] bg-white/70 dark:bg-black/70 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20 group-hover:rotate-12 transition-transform">
              <span className="material-symbols-outlined text-white">health_and_safety</span>
            </div>
            <h1 className="text-xl font-black tracking-tighter">GETAT <span className="text-primary">BİLECİK</span></h1>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-gray-100/50 dark:bg-gray-800/50 p-1 rounded-full border border-gray-200/50 dark:border-gray-700/50">
            {[
              { id: 'home', label: 'Ana Sayfa', icon: 'home' },
              { id: 'videos', label: 'Kütüphane', icon: 'video_library' },
              { id: 'infographics', label: 'Görseller', icon: 'image' },
              { id: 'practices', label: 'Harita', icon: 'location_on' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as ViewState)}
                className={`
                  flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all
                  ${currentView === item.id 
                    ? 'bg-white dark:bg-gray-700 text-primary shadow-sm' 
                    : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'}
                `}
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="md:hidden p-2">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0a0f0a] py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-black tracking-tight">GETAT Dijital Rehberi</h2>
            <p className="text-sm text-gray-500 leading-relaxed max-w-md">
              Geleneksel ve tamamlayıcı tıp yöntemlerini keşfetmeniz için tasarlanmış kapsamlı dijital platform. Bilecik şehri resmi verileriyle hazırlanmıştır.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-primary">Yasal Bilgi</h3>
            <p className="text-[10px] text-gray-400 font-medium">
              Bu platformdaki bilgiler bilgilendirme amaçlıdır. Tıbbi tavsiye yerine geçmez. Lütfen uygulamalar için Sağlık Bakanlığı onaylı bir sağlık kuruluşuna ve uzman hekime danışınız.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center">
          <p className="text-xs font-bold text-gray-400">© 2024 GETAT BİLECİK PROJECT</p>
          <div className="flex gap-4">
             <span className="material-symbols-outlined text-gray-400 text-lg">language</span>
             <span className="material-symbols-outlined text-gray-400 text-lg">verified</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
