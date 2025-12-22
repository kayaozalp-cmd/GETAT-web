
import React, { useState } from 'react';

interface PracticeDetail {
  id: string;
  title: string;
  stat: string;
  percent: number;
  shortDesc: string;
  longDesc: string;
  icon: string;
  color: string;
}

const practicesData: PracticeDetail[] = [
  {
    id: 'bitkisel',
    title: 'Bitkisel ve Doğal Ürünler',
    stat: '%57,7',
    percent: 57.7,
    shortDesc: 'Bitki çayları, kürler and karışımlar açık ara en çok tercih edilen yöntemdir.',
    longDesc: 'Bitkisel ve doğal ürüner (fitoterapi), geleneksel bitkisel tıbbi ürünler ve bitkisel ilaçlarla yapılan veya diyeti desteklemek amacıyla vitamin, mineral ve bitkisel bileşenler içeren ürünlerin kullanıldığı bir tıbbi tedavi yöntemidir.',
    icon: 'potted_plant',
    color: 'emerald'
  },
  {
    id: 'hacamat',
    title: 'Hacamat (Kupa Terapisi)',
    stat: '%38,8',
    percent: 38.8,
    shortDesc: 'Fiziksel uygulamalar arasında ilk sıradadır.',
    longDesc: 'Kan dolaşımını artırmak için bölgesel vakum oluşturmaya dayanan kuru kupa uygulaması veya belli vücut noktalarında vakumla birlikte yüzeysel cilt kesikleri oluşturarak kanın alındığı yaş kupa (hacamat) uygulamasıdır.',
    icon: 'waves',
    color: 'red'
  },
  {
    id: 'apiterapi',
    title: 'Apiterapi',
    stat: '%27,4',
    percent: 27.4,
    shortDesc: 'Bal, propolis ve arı sütü kullanımı yaygındır.',
    longDesc: 'Bal, polen, propolis, arı sütü ve arı zehri gibi arı ürünlerinin, bazı hastalıkların tedavisinde tamamlayıcı ve destekleyici yöntem olarak kullanılmasıdır.',
    icon: 'hive',
    color: 'amber'
  },
  {
    id: 'suluk',
    title: 'Sülük Tedavisi',
    stat: '%10,4',
    percent: 10.4,
    shortDesc: 'Venöz tıkanıklıkların giderilmesinde biyolojik bir yöntemdir.',
    longDesc: 'Steril sülüklerin (Hirudo medicinalis) kullanılmasıyla yapılan, sülüğün salgısındaki biyoaktif maddelerin vücuda verilmesi ve kan emilmesi yoluyla özellikle venöz tıkanıklıkların giderilmesini amaçlayan bir uygulamadır.',
    icon: 'water_drop',
    color: 'cyan'
  },
  {
    id: 'akupunktur',
    title: 'Akupunktur',
    stat: '%8,5',
    percent: 8.5,
    shortDesc: 'Enerji akışı ve ağrı yönetimi için özel nokta uyarımıdır.',
    longDesc: 'İğne, lazer ışınları, elektrik stimülasyonu veya kupa gibi yöntemlerle vücutaki özel noktaların uyarılması suretiyle, enerji akışını düzenlemeyi veya sinir sistemini etkileyerek ağrı ve fonksiyonel bozuklukları tedavi etmeyi hedefleyen bir uygulamadır.',
    icon: 'architecture',
    color: 'indigo'
  }
];

const Practices: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="flex flex-1 flex-col px-4 max-w-6xl mx-auto w-full py-12 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 mb-16 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary text-xs font-black uppercase tracking-widest rounded-full w-fit mx-auto md:mx-0">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Bilecik Şehir Verileri
        </div>
        <h1 className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
          Şehrimdeki <span className="text-primary">GETAT</span> Uygulamaları
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 font-medium max-w-3xl">
          Bilecik şehrinde halkın en çok tercih ettiği geleneksel tıp yöntemleri ve kullanım oranları.
        </p>
      </div>

      {/* Stats Summary Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border-2 border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/50">
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">En Çok Tercih Edilen</span>
             <div className="mt-2 text-4xl font-black text-emerald-500">Fitoterapi</div>
             <p className="mt-2 text-sm text-gray-500 font-medium">Bilecik'te her 2 kişiden biri bitkisel yöntemlere başvuruyor.</p>
          </div>
          <div className="bg-gray-900 p-8 rounded-[2rem] text-white shadow-2xl">
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Fiziksel Uygulama Lideri</span>
             <div className="mt-2 text-4xl font-black text-red-400">Hacamat</div>
             <p className="mt-2 text-sm text-white/60 font-medium">Klinik ortamda yapılan hacamat, Bilecik'te %38,8 ile zirvede.</p>
          </div>
          <div className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border-2 border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/50">
             <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Bilinçli Kullanım Oranı</span>
             <div className="mt-2 text-4xl font-black text-primary">Yüksek</div>
             <p className="mt-2 text-sm text-gray-500 font-medium">Uygulamaların büyük çoğunluğu resmi merkezlerde yapılıyor.</p>
          </div>
      </div>

      {/* Practice Cards Grid */}
      <div className="grid grid-cols-1 gap-8">
        {practicesData.map((item) => (
          <div 
            key={item.id}
            onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
            className={`
              group cursor-pointer relative overflow-hidden rounded-[2.5rem] border-2 transition-all duration-500
              ${expandedId === item.id 
                ? 'border-primary bg-white dark:bg-gray-900 shadow-2xl' 
                : 'border-gray-100 dark:border-gray-800 bg-white/50 dark:bg-gray-800/50 hover:border-gray-200 dark:hover:border-gray-700 hover:shadow-xl'}
            `}
          >
            <div className="p-8 md:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  {/* Icon */}
                  <div className={`
                    w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-2xl transition-transform duration-500
                    bg-${item.color}-500 ${expandedId === item.id ? 'scale-110 rotate-12' : 'group-hover:scale-110 group-hover:-rotate-6'}
                  `}>
                    <span className="material-symbols-outlined text-4xl">{item.icon}</span>
                  </div>
                  
                  {/* Title & Short Desc */}
                  <div className="flex flex-col">
                    <h3 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm font-bold text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                      {item.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Percentage Stat */}
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className={`text-4xl font-black ${expandedId === item.id ? 'text-primary' : 'text-gray-900 dark:text-white'}`}>
                      {item.stat}
                    </div>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Kullanım Oranı</span>
                  </div>
                  <div className={`
                    w-12 h-12 rounded-full border-4 border-gray-100 dark:border-gray-800 flex items-center justify-center
                    ${expandedId === item.id ? 'bg-primary text-white border-primary' : 'bg-transparent text-gray-300'}
                    transition-all duration-300
                  `}>
                    <span className="material-symbols-outlined font-black">
                      {expandedId === item.id ? 'keyboard_arrow_up' : 'expand_more'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress Bar Background */}
              <div className="mt-8 w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-${item.color}-500 transition-all duration-1000 ease-out`}
                  style={{ width: expandedId === item.id ? `${item.percent}%` : '5%' }}
                />
              </div>

              {/* Expandable Content */}
              <div className={`
                grid transition-all duration-500 ease-in-out
                ${expandedId === item.id ? 'grid-rows-[1fr] opacity-100 mt-10' : 'grid-rows-[0fr] opacity-0'}
              `}>
                <div className="overflow-hidden">
                  <div className="bg-gray-50 dark:bg-gray-800/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-primary mb-4">Tıbbi Tanım</h4>
                    <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                      {item.longDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="mt-20 py-10 border-t border-gray-100 dark:border-gray-800 text-center">
        <p className="text-gray-400 font-medium text-sm">
          Bu veriler Bilecik ili genelinde yapılan kullanıcı tercih araştırmaları baz alınarak derlenmiştir.<br/>
          GETAT uygulamaları mutlaka T.C. Sağlık Bakanlığı onaylı merkezlerde, uzman hekim kontrolünde yapılmalıdır.
        </p>
      </div>
    </div>
  );
};

export default Practices;
