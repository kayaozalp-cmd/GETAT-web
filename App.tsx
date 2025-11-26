import React, { useState } from 'react';
import Home from './pages/Home';
import Videos from './pages/Videos';
import Infographics from './pages/Infographics';
import MapPage from './pages/MapPage';
import { ViewState } from './types';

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
      case 'map':
        return <MapPage />;
      default:
        return <Home onChangeView={setCurrentView} />;
    }
  };

  // Map view has its own embedded layout for sidebar, so we might want to hide the top navbar
  // OR we keep a top navbar for consistency. 
  // The provided design shows a sidebar for the map, and a topbar for the library.
  // I will hide the main App Navbar when in Map mode to respect the sidebar design of the map.
  const isMapMode = currentView === 'map';

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-gray-900 dark:text-white font-display flex flex-col">
      
      {!isMapMode && (
        <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md px-4 sm:px-10 py-4 transition-all duration-300">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setCurrentView('home')}>
             <div className="text-primary hover:rotate-180 transition-transform duration-700">
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 4L44 24L24 44L4 24L24 4Z" fill="currentColor" />
                  <path d="M24 12V36" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                  <path d="M12 24H36" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                </svg>
             </div>
             <h2 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">Dijital Kütüphane</h2>
          </div>

          <nav className="hidden md:flex items-center gap-8">
             {[
               { id: 'home', label: 'Ana Sayfa' },
               { id: 'videos', label: 'Video Kütüphanesi' },
               { id: 'infographics', label: 'İnfografikler' },
               { id: 'map', label: 'Harita' }, // Added to navigate to map
             ].map((item) => (
               <button 
                 key={item.id}
                 onClick={() => setCurrentView(item.id as ViewState)}
                 className={`text-sm font-medium transition-colors hover:text-primary ${currentView === item.id ? 'text-primary' : 'text-gray-600 dark:text-gray-300'}`}
               >
                 {item.label}
               </button>
             ))}
             <button className="ml-4 px-6 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg">
                Giriş Yap
             </button>
          </nav>

          <button className="md:hidden p-2 text-gray-600 dark:text-white">
             <span className="material-symbols-outlined">menu</span>
          </button>
        </header>
      )}
      
      {/* Map Mode Back Button Logic */}
      {isMapMode && (
         <div className="absolute top-4 left-4 z-50 md:hidden">
            <button 
              onClick={() => setCurrentView('home')} 
              className="p-2 bg-white rounded-full shadow-md text-gray-700"
            >
               <span className="material-symbols-outlined">arrow_back</span>
            </button>
         </div>
      )}

      {renderContent()}

      {/* Footer - Hide in Map Mode for immersive feel */}
      {!isMapMode && (
        <footer className="mt-auto border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-10 px-4">
           <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="text-gray-500 text-sm">© 2024 GETAT Dijital Platformu. Tüm hakları saklıdır.</div>
              <div className="flex gap-6">
                 {['facebook', 'twitter', 'instagram', 'youtube'].map(social => (
                    <a key={social} href="#" className="text-gray-400 hover:text-primary transition-colors">
                       <span className="material-symbols-outlined text-xl">public</span> 
                       {/* Using generic public icon for demo, would be distinct icons usually */}
                    </a>
                 ))}
              </div>
           </div>
        </footer>
      )}
    </div>
  );
};

export default App;
