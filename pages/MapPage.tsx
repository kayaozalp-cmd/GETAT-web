
import React, { useState } from 'react';
import { locations } from '../mockData';
import { MapLocation } from '../types';

interface GetatStat {
  id: string;
  title: string;
  percentage: string;
  percentValue: number;
  icon: string;
  description: string;
  color: string;
}

const getatStats: GetatStat[] = [
  {
    id: 'Fitoterapi',
    title: 'Bitkisel ve Doğal Ürünler',
    percentage: '%57,7',
    percentValue: 57.7,
    icon: 'potted_plant',
    color: 'bg-emerald-500',
    description: 'Bitkisel ve doğal ürünler (fitoterapi), geleneksel bitkisel tıbbi ürünler ve bitkisel ilaçlarla yapılan veya diyeti desteklemek amacıyla vitamin, mineral ve bitkisel bileşenler içeren ürünlerin kullanıldığı bir tıbbi tedavi yöntemidir.'
  },
  {
    id: 'Hacamat',
    title: 'Hacamat (Kupa Terapisi)',
    percentage: '%38,8',
    percentValue: 38.8,
    icon: 'waves',
    color: 'bg-red-600',
    description: 'Kan dolaşımını artırmak için bölgesel vakum oluşturmaya dayanan kuru kupa uygulaması veya belli vücut noktalarında vakumla birlikte yüzeysel cilt kesikleri oluşturarak kanın alındığı yaş kupa (hacamat) uygulamasıdır.'
  },
  {
    id: 'Apiterapi',
    title: 'Apiterapi',
    percentage: '%27,4',
    percentValue: 27.4,
    icon: 'hive',
    color: 'bg-amber-500',
    description: 'Bal, polen, propolis, arı sütü ve arı zehri gibi arı ürünlerinin, bazı hastalıkların tedavisinde tamamlayıcı ve destekleyici yöntem olarak kullanılmasıdır.'
  },
  {
    id: 'Sülük Tedavisi',
    title: 'Sülük Tedavisi',
    percentage: '%10,4',
    percentValue: 10.4,
    icon: 'water_drop',
    color: 'bg-cyan-600',
    description: 'Steril sülüklerin (Hirudo medicinalis) kullanılmasıyla yapılan, sülüğün salgısındaki biyoaktif maddelerin vücuda verilmesi ve kan emilmesi yoluyla özellikle venöz tıkanıklıkların giderilmesini amaçlayan bir uygulamadır.'
  },
  {
    id: 'Akupunktur',
    title: 'Akupunktur',
    percentage: '%8,5',
    percentValue: 8.5,
    icon: 'architecture',
    color: 'bg-indigo-500',
    description: 'İğne, lazer ışınları, elektrik stimülasyonu veya kupa gibi yöntemlerle vücuttaki özel noktaların uyarılması suretiyle, enerji akışını düzenlemeyi veya sinir sistemini etkileyerek ağrı ve fonksiyonel bozuklukları tedavi etmeyi hedefleyen bir uygulamadır.'
  }
];

const MapPage: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);
  const [activeType, setActiveType] = useState<string | null>(null);
  const [expandedStat, setExpandedStat] = useState<string | null>(null);

  const visibleLocations = activeType 
    ? locations.filter(loc => loc.type === activeType)
    : locations;

  const toggleStat = (id: string) => {
    if (expandedStat === id) {
      setExpandedStat(null);
      setActiveType(null);
    } else {
      setExpandedStat(id);
      setActiveType(id);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] w-full flex-row overflow-hidden bg-background-light dark:bg-background-dark font-display">
      
      {/* Side Navigation for Map Context */}
      <aside className="hidden lg:flex flex-col h-full w-20 items-center border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-6 z-20 shadow-md">
         <div className="flex flex-col gap-6 items-center w-full">
            <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white font-black shadow-lg shadow-primary/20 transform hover:scale-110 transition-transform cursor-pointer">B</div>
            <nav className="flex flex-col gap-4 w-full px-2">
               <button className="p-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary transition-all">
                  <span className="material-symbols-outlined">home</span>
               </button>
               <button className="p-3 rounded-2xl bg-primary/10 text-primary shadow-inner border border-primary/20">
                  <span className="material-symbols-filled">map</span>
               </button>
               <button className="p-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary transition-all">
                  <span className="material-symbols-outlined">analytics</span>
               </button>
               <button className="p-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-primary transition-all">
                  <span className="material-symbols-outlined">info</span>
               </button>
            </nav>
         </div>
      </aside>

      {/* Main Map Content */}
      <main className="flex-1 flex flex-col md:flex-row relative">
         
         {/* Enhanced Sidebar with Statistics */}
         <div className="w-full md:w-[420px] h-[50vh] md:h-full flex flex-col bg-white dark:bg-gray-900 shadow-2xl z-10 border-r border-gray-200 dark:border-gray-800">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
               <div className="flex flex-col gap-1">
                  <h2 className="text-gray-900 dark:text-white text-2xl font-black tracking-tight">Bilecik GETAT Rehberi</h2>
                  <p className="text-sm text-gray-500 font-medium">Toplumda en çok tercih edilen yöntemler</p>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
               
               {/* Clickable Info Cards Section */}
               <section>
                  <div className="flex items-center justify-between mb-5 px-1">
                     <h3 className="text-gray-900 dark:text-gray-100 font-black text-xs uppercase tracking-[0.2em]">Yöntem Bilgi Kartları</h3>
                     <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">Etkileşimli</span>
                  </div>
                  <div className="space-y-3">
                     {getatStats.map((stat) => (
                        <div 
                           key={stat.id}
                           onClick={() => toggleStat(stat.id)}
                           className={`
                              group cursor-pointer rounded-2xl border-2 transition-all duration-500 overflow-hidden
                              ${expandedStat === stat.id 
                                ? 'border-primary bg-primary/5 shadow-xl ring-1 ring-primary/20' 
                                : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-lg'}
                           `}
                        >
                           <div className="p-4">
                              <div className="flex items-center justify-between mb-3">
                                 <div className="flex items-center gap-3">
                                    <div className={`w-11 h-11 rounded-xl ${stat.color} flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110`}>
                                       <span className="material-symbols-outlined text-2xl">{stat.icon}</span>
                                    </div>
                                    <div className="flex flex-col">
                                       <span className="text-sm font-black text-gray-900 dark:text-white group-hover:text-primary transition-colors">{stat.title}</span>
                                       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Popülerlik</span>
                                    </div>
                                 </div>
                                 <div className="text-right flex flex-col items-end">
                                    <span className={`text-xl font-black ${expandedStat === stat.id ? 'text-primary' : 'text-gray-900 dark:text-white'}`}>{stat.percentage}</span>
                                    <span className="text-[10px] text-gray-400 font-bold">Kullanım</span>
                                 </div>
                              </div>
                              
                              {/* Progress Bar Container */}
                              <div className="w-full h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden border border-gray-100 dark:border-gray-800">
                                 <div 
                                    className={`h-full ${stat.color} transition-all duration-1000 ease-in-out shadow-sm`}
                                    style={{ width: expandedStat === stat.id ? `${stat.percentValue}%` : '8%' }}
                                 />
                              </div>

                              {/* Collapsible Detailed Description */}
                              <div className={`
                                 grid transition-all duration-500 ease-out
                                 ${expandedStat === stat.id ? 'grid-rows-[1fr] opacity-100 mt-5' : 'grid-rows-[0fr] opacity-0'}
                              `}>
                                 <div className="overflow-hidden">
                                    <div className="p-4 bg-white dark:bg-gray-900 rounded-xl border border-primary/10 shadow-inner">
                                       <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-semibold">
                                          {stat.description}
                                       </p>
                                    </div>
                                    <div className="mt-4 flex items-center justify-between">
                                       <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Bilgi Kaynağı: Sağlık Bakanlığı</span>
                                       <button className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2 group/btn">
                                          Detayları Gör 
                                          <span className="material-symbols-outlined text-xs group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                                       </button>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </section>

               <div className="mt-8 p-6 bg-primary/5 rounded-3xl border border-primary/10">
                  <p className="text-[11px] font-bold text-gray-500 text-center leading-relaxed">
                    Yukarıdaki yöntemlerden birini seçerek harita üzerindeki resmi uygulama noktalarını filtreleyebilir, işaretçilere tıklayarak detaylı bilgi alabilirsiniz.
                  </p>
               </div>
            </div>
         </div>

         {/* Map View Section - Focus on Bilecik */}
         <div className="flex-1 relative bg-gray-200 overflow-hidden">
            {/* Bilecik Centered Stylized Map Background */}
            <div 
               className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] hover:scale-105"
               style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB5nhcs7g3U_hzUihWmB7QSuW3UCYMJvN1Ubr_p8zTSb55OtoBsUkl6mVdMD1wMKQwaIhm2axyQEjZZIn_0lJH2Bz0neBKDZHJPMw3BCw4RE04aIjLc5UsIdzipN-Uly5s7X5oKpoW2u2VqwnNB6BTFxGisdkr8Q_P-G-1NtfpzVwiOKsP5lUkwbuObOVhE5GbTM5__nH1ryl1byseSPSMxY5BKbEbq2atwtKdteOdpxu302FuoTsfLN3h-hmYzbj8HuH54iuH1wfnL")`,
                  filter: 'contrast(1.1) brightness(0.95)'
               }}
            >
               {/* Map Overlays for depth */}
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-black/5 pointer-events-none"></div>
               <div className="absolute top-4 right-4 bg-white/40 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-gray-700 shadow-sm border border-white/20">
                 Bilecik Şehir Merkezi
               </div>
            </div>

            {/* Map Interaction Controls */}
            <div className="absolute bottom-10 left-10 flex gap-4 z-30">
               <div className="flex bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20 p-1">
                  <button className="p-4 hover:bg-primary hover:text-white rounded-xl text-gray-600 dark:text-gray-300 transition-all active:scale-90">
                     <span className="material-symbols-outlined">zoom_in</span>
                  </button>
                  <button className="p-4 hover:bg-primary hover:text-white rounded-xl text-gray-600 dark:text-gray-300 transition-all active:scale-90">
                     <span className="material-symbols-outlined">zoom_out</span>
                  </button>
               </div>
               <button className="p-5 bg-primary text-white rounded-2xl shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">gps_fixed</span>
               </button>
            </div>

            {/* Pulsating Center Reference (Bilecik Center) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-24 h-24 bg-primary/10 rounded-full animate-ping"></div>
            </div>

            {/* Interactive Markers */}
            {visibleLocations.map(loc => (
               <div 
                  key={loc.id}
                  className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-full transition-all duration-700 ease-out ${selectedLocation?.id === loc.id ? 'z-50 scale-125' : 'z-20 scale-100'}`}
                  style={{ top: `${loc.lat}%`, left: `${loc.lng}%` }}
                  onClick={(e) => {
                     e.stopPropagation();
                     setSelectedLocation(loc);
                  }}
               >
                  <div className="relative group">
                     {/* Marker Aesthetic Icon */}
                     <div className={`
                        w-14 h-14 rounded-3xl border-[5px] border-white dark:border-gray-800 shadow-2xl overflow-hidden bg-white 
                        ring-4 ring-primary/20 transition-all duration-500
                        ${selectedLocation?.id === loc.id ? 'rotate-[15deg] scale-110' : 'group-hover:-rotate-12 group-hover:scale-110'}
                     `}>
                         {loc.image ? (
                             <img src={loc.image} alt={loc.name} className="w-full h-full object-cover" />
                         ) : (
                             <div className="w-full h-full bg-primary flex items-center justify-center text-white">
                                <span className="material-symbols-outlined text-2xl">medical_services</span>
                             </div>
                         )}
                     </div>
                     
                     {/* Floating Label for Marker */}
                     <div className={`
                        absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 bg-gray-900/90 dark:bg-white/95 backdrop-blur-md 
                        rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] text-white dark:text-gray-900 shadow-2xl border border-white/10 transition-all duration-300
                        ${selectedLocation?.id === loc.id ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}
                     `}>
                        {loc.name}
                        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-inherit rotate-45" />
                     </div>
                  </div>
               </div>
            ))}

            {/* Professional Detail Popup */}
            {selectedLocation && (
               <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center p-6 sm:p-10">
                  <div className="pointer-events-auto w-full max-w-md bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)] overflow-hidden border border-white/20 animate-fade-in-up">
                     <div className="h-48 relative">
                        <img src={selectedLocation.image} className="w-full h-full object-cover" alt="" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                        <button 
                           onClick={() => setSelectedLocation(null)}
                           className="absolute top-5 right-5 h-10 w-10 flex items-center justify-center bg-black/40 hover:bg-black/60 rounded-full text-white backdrop-blur-md transition-all active:scale-90"
                        >
                           <span className="material-symbols-outlined">close</span>
                        </button>
                        <div className="absolute bottom-5 left-8">
                           <span className="px-4 py-1.5 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-2xl border border-white/20">
                              {selectedLocation.type} Merkezi
                           </span>
                        </div>
                     </div>
                     <div className="p-8 sm:p-10">
                        <h4 className="text-3xl font-black text-gray-900 dark:text-white tracking-tighter leading-tight">{selectedLocation.name}</h4>
                        <div className="mt-6 space-y-5">
                           <div className="flex items-start gap-4">
                              <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                 <span className="material-symbols-outlined text-xl">location_on</span>
                              </div>
                              <p className="text-sm text-gray-600 dark:text-gray-400 font-bold leading-relaxed">{selectedLocation.address}</p>
                           </div>
                           
                           <div className="flex items-center gap-6 py-5 border-y border-gray-100 dark:border-gray-800">
                              <div className="flex flex-col gap-1">
                                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Kullanıcı Skoru</span>
                                 <div className="flex items-center gap-1.5 text-amber-500">
                                    <span className="material-symbols-filled text-2xl">star</span>
                                    <span className="text-lg font-black">{selectedLocation.rating}</span>
                                 </div>
                              </div>
                              <div className="w-px h-10 bg-gray-100 dark:bg-gray-800" />
                              <div className="flex flex-col gap-1">
                                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Çalışma Durumu</span>
                                 <span className="text-lg font-black text-green-500 flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-lg shadow-green-500/50"></span>
                                    Açık
                                 </span>
                              </div>
                           </div>
                        </div>
                        <div className="mt-8 flex gap-3">
                           <button className="flex-1 py-4 bg-primary hover:bg-primary-dark text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all hover:scale-[1.03] active:scale-95 shadow-xl shadow-primary/25">
                              Randevu Al
                           </button>
                           <button className="px-5 py-4 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 rounded-2xl hover:bg-gray-200 transition-all active:scale-90">
                              <span className="material-symbols-outlined">directions</span>
                           </button>
                        </div>
                        <p className="mt-5 text-center text-[10px] font-bold text-gray-400 tracking-wide">
                          Bu merkez Sağlık Bakanlığı onaylı bir uygulama noktasıdır.
                        </p>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </main>
    </div>
  );
};

export default MapPage;
