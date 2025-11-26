
import React, { useState } from 'react';
import { locations } from '../mockData';
import { MapLocation } from '../types';

const MapPage: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [filters, setFilters] = useState<Record<string, boolean>>({
    'Akupunktur': false,
    'Hacamat': true,
    'Mezoterapi': false,
    'Ozon Terapi': false,
    'Fitoterapi': true,
  });

  const toggleFilter = (key: string) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const visibleLocations = locations.filter(loc => filters[loc.type]);

  return (
    <div className="flex h-[calc(100vh-64px)] w-full flex-row overflow-hidden bg-background-light dark:bg-background-dark font-display">
      
      {/* Side Navigation for Map Context (Simplified from screenshot) */}
      <aside className="hidden md:flex flex-col h-full w-20 items-center border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-6 z-20 shadow-md">
         <div className="flex flex-col gap-6 items-center w-full">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-lg">G</div>
            <nav className="flex flex-col gap-4 w-full px-2">
               <button className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">home</span>
               </button>
               <button className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">menu_book</span>
               </button>
               <button className="p-3 rounded-xl bg-primary/10 text-primary shadow-inner">
                  <span className="material-symbols-filled">pin_drop</span>
               </button>
               <button className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">person</span>
               </button>
            </nav>
         </div>
      </aside>

      {/* Main Map Content */}
      <main className="flex-1 flex flex-col md:flex-row relative">
         
         {/* Filter Panel */}
         <div className="w-full md:w-[380px] h-[40vh] md:h-full flex flex-col bg-white dark:bg-gray-900 shadow-xl z-10 border-r border-gray-200 dark:border-gray-800">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800">
               <h2 className="text-primary-deep dark:text-primary text-2xl font-bold leading-tight">Merkezleri Keşfet</h2>
               <div className="mt-4 relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                     <span className="material-symbols-outlined">search</span>
                  </span>
                  <input type="text" className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-sm" placeholder="Merkez adı veya anahtar kelime" />
               </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
               <div className="p-6">
                  <h3 className="text-gray-900 dark:text-gray-100 font-bold mb-4">Uygulama Türüne Göre</h3>
                  <div className="space-y-3">
                     {Object.keys(filters).map(key => (
                        <label key={key} className="flex items-center space-x-3 cursor-pointer group">
                           <input 
                              type="checkbox" 
                              checked={filters[key]} 
                              onChange={() => toggleFilter(key)}
                              className="form-checkbox h-5 w-5 rounded text-primary border-gray-300 focus:ring-primary cursor-pointer transition-colors" 
                           />
                           <span className="text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors">{key}</span>
                        </label>
                     ))}
                  </div>
               </div>

               <div className="border-t border-gray-200 dark:border-gray-800 mx-6"></div>

               <div className="p-6">
                  <h3 className="text-gray-900 dark:text-gray-100 font-bold mb-4">Sonuçlar ({visibleLocations.length})</h3>
                  <div className="space-y-4">
                     {visibleLocations.map(loc => (
                        <div 
                           key={loc.id} 
                           onClick={() => setSelectedLocation(loc)}
                           className={`border rounded-xl p-4 cursor-pointer transition-all duration-200 ${selectedLocation?.id === loc.id ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                        >
                           <h4 className="font-bold text-gray-900 dark:text-white">{loc.name}</h4>
                           <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{loc.address}</p>
                           <div className="flex items-center mt-2 gap-1">
                              {[1, 2, 3, 4, 5].map(star => (
                                 <span key={star} className={`material-symbols-filled text-[18px] ${star <= loc.rating ? 'text-amber-400' : 'text-gray-300'}`}>star</span>
                              ))}
                              <span className="ml-2 text-sm font-medium text-gray-600 dark:text-gray-300">{loc.rating}</span>
                           </div>
                           <div className="mt-3 flex items-center gap-2">
                              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs font-medium rounded text-gray-600 dark:text-gray-300">{loc.type}</span>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>

         {/* Map View */}
         <div className="flex-1 relative bg-gray-200 overflow-hidden">
            {/* Background Map Image */}
            <div 
               className="absolute inset-0 bg-cover bg-center transition-transform duration-700"
               style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5nhcs7g3U_hzUihWmB7QSuW3UCYMJvN1Ubr_p8zTSb55OtoBsUkl6mVdMD1wMKQwaIhm2axyQEjZZIn_0lJH2Bz0neBKDZHJPMw3BCw4RE04aIjLc5UsIdzipN-Uly5s7X5oKpoW2u2VqwnNB6BTFxGisdkr8Q_P-G-1NtfpzVwiOKsP5lUkwbuObOVhE5GbTM5__nH1ryl1byseSPSMxY5BKbEbq2atwtKdteOdpxu302FuoTsfLN3h-hmYzbj8HuH54iuH1wfnL")`,
               }}
            >
               {/* Overlay gradient to simulate map depth */}
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none"></div>
            </div>

            {/* Map Controls */}
            <div className="absolute bottom-8 right-8 flex flex-col gap-3">
               <div className="flex flex-col bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                  <button className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300">
                     <span className="material-symbols-outlined">add</span>
                  </button>
                  <button className="p-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
                     <span className="material-symbols-outlined">remove</span>
                  </button>
               </div>
               <button className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-primary">
                  <span className="material-symbols-outlined">my_location</span>
               </button>
            </div>

            {/* Markers */}
            {visibleLocations.map(loc => (
               <div 
                  key={loc.id}
                  className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-full transition-all duration-300 hover:scale-110 group z-10"
                  style={{ top: `${loc.lat}%`, left: `${loc.lng}%` }}
                  onClick={(e) => {
                     e.stopPropagation();
                     setSelectedLocation(loc);
                  }}
               >
                  <div className={`relative flex flex-col items-center ${selectedLocation?.id === loc.id ? 'z-20 scale-125' : ''}`}>
                     {/* Image Marker */}
                     <div className="w-14 h-14 rounded-full border-4 border-white dark:border-gray-800 shadow-xl overflow-hidden bg-white ring-2 ring-primary/50 relative">
                         {loc.image ? (
                             <img src={loc.image} alt={loc.name} className="w-full h-full object-cover" />
                         ) : (
                             <div className="w-full h-full bg-primary flex items-center justify-center text-white">
                                <span className="material-symbols-outlined">spa</span>
                             </div>
                         )}
                     </div>
                     {/* Triangle Pointer */}
                     <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-white dark:border-t-gray-800 -mt-1 shadow-sm drop-shadow-md"></div>
                     
                     {/* Tooltip on Hover */}
                     <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full -mt-2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none shadow-lg">
                        {loc.name}
                     </div>
                  </div>
               </div>
            ))}

            {/* Info Window (Popup) */}
            {selectedLocation && (
               <div 
                  className="absolute z-30 w-72 bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-0 overflow-hidden transform transition-all duration-300 animate-fade-in-up border border-gray-100 dark:border-gray-700"
                  style={{ 
                     top: `${Math.max(10, selectedLocation.lat - 30)}%`, 
                     left: `${Math.max(10, Math.min(80, selectedLocation.lng))}%`,
                     transform: 'translateX(-50%)' 
                  }}
               >
                  <div className="h-28 bg-gray-100 relative">
                     {selectedLocation.image && (
                         <img src={selectedLocation.image} className="w-full h-full object-cover opacity-90" alt="Location cover" />
                     )}
                     <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                     <button 
                        onClick={(e) => { e.stopPropagation(); setSelectedLocation(null); }}
                        className="absolute top-2 right-2 p-1.5 bg-black/30 hover:bg-black/50 rounded-full text-white transition-colors backdrop-blur-sm"
                     >
                        <span className="material-symbols-outlined text-sm font-bold">close</span>
                     </button>
                  </div>
                  <div className="p-5 relative">
                     <div className="absolute -top-10 left-4 w-16 h-16 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex items-center justify-center border-2 border-white dark:border-gray-700">
                        {selectedLocation.image ? (
                             <img src={selectedLocation.image} className="w-full h-full object-cover rounded-lg" alt="Thumbnail" />
                        ) : (
                             <span className="material-symbols-outlined text-primary text-3xl">spa</span>
                        )}
                     </div>
                     <div className="mt-6">
                        <h4 className="font-bold text-lg text-gray-900 dark:text-white leading-tight">{selectedLocation.name}</h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-base">location_on</span>
                            <span className="truncate">{selectedLocation.address}</span>
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mt-4">
                            <span className="px-2.5 py-1 bg-primary/10 text-primary-dark dark:text-primary text-xs font-bold rounded-md uppercase tracking-wide">{selectedLocation.type}</span>
                            <span className="px-2.5 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-md flex items-center gap-1">
                            <span className="material-symbols-filled text-[12px]">star</span> {selectedLocation.rating}
                            </span>
                        </div>

                        <button className="mt-5 w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                            <span>Detayları Gör</span>
                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                     </div>
                  </div>
                  {/* Arrow pointing to map marker */}
                  <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-white dark:bg-gray-900 transform -translate-x-1/2 translate-y-2 rotate-45 border-r border-b border-gray-100 dark:border-gray-700"></div>
               </div>
            )}
         </div>
      </main>
    </div>
  );
};

export default MapPage;
