
import React, { useState } from 'react';
import Home from './pages/Home.tsx';
import Videos from './pages/Videos.tsx';
import Infographics from './pages/Infographics.tsx';
import Practices from './pages/Practices.tsx';
import { ViewState } from './types.ts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home onChangeView={setCurrentView} />;
      case 'videos':
        return <Videos />;
      case 'infographics':
        return <Infographics />;
      case 'practices':
        return <Practices />;
      default:
        return <Home onChangeView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-white font-display flex flex-col">
      
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md px-4 sm:px-10 py-4 transition-all duration-300">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => setCurrentView('home')}>
           <div className="text-primary hover:rotate-180 transition-transform duration-700">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4L44 24L24 44L4 24L24 4Z" fill="currentColor" />
                <path d="M24 12V36" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                <path d="M12 24H36" stroke="white" strokeWidth="4" strokeLinecap="round"/>
              </svg>
           </div>
           <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">GETAT Dijital Kütüphanesi</h2>
        </div>

        <nav className="hidden md:flex items-center gap-8">
           {[
             { id: 'home', label: 'Ana Sayfa' },
             { id: 'videos', label: 'Video Kütüphanesi' },
             { id: 'infographics', label: 'İnfografikler' },
             { id: 'practices', label: 'Şehrimdeki Uygulamalar' },
           ].map((item) => (
             <button 
               key={item.id}
               onClick={() => setCurrentView(item.id as ViewState)}
               className={`text-sm font-black uppercase tracking-widest transition-colors hover:text-primary ${currentView === item.id ? 'text-primary' : 'text-gray-600 dark:text-gray-300'}`}
             >
               {item.label}
             </button>
           ))}
        </nav>

        <button className="md:hidden p-2 text-gray-600 dark:text-white">
           <span className="material-symbols-outlined">menu</span>
        </button>
      </header>

      {renderContent()}

      <footer className="mt-auto border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-10 px-4">
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-500 text-sm font-medium italic">© 2024 GETAT Dijital Platformu. Tüm hakları saklıdır.</div>
            <div className="flex gap-6">
               {['facebook', 'twitter', 'instagram', 'youtube'].map(social => (
                  <a key={social} href="#" className="text-gray-400 hover:text-primary transition-colors">
                     <span className="material-symbols-outlined text-xl">public</span> 
                  </a>
               ))}
            </div>
         </div>
      </footer>
    </div>
  );
};

export default App;
