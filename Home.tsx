
import React, { useState } from 'react';
import { ViewState } from './types.ts';

interface HomeProps {
  onNavigate: (view: ViewState) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [selectedTopic, setSelectedTopic] = useState<any | null>(null);

  const topics = [
    { 
      id: 1, 
      title: 'GETAT Nedir?', 
      icon: 'menu_book', 
      color: 'emerald', 
      text: 'Geleneksel ve Tamamlayıcı Tıp (GETAT), modern tıp ile birlikte kullanılan bütüncül sağlık yaklaşımlarıdır.',
      longText: `GETAT, "Geleneksel ve Tamamlayıcı Tıp" ifadesinin kısaltmasıdır ve modern tıp ile birlikte insan sağlığını korumak, hastalıkları önlemek ve tedavi etmek amacıyla kullanılan, farklı kültürlerin inanç, teori ve tecrübelerine dayalı bilgi ve becerilerin bütününü ifade eder.

Sağlanan kaynaklar ışığında GETAT'ın tanımı, kapsamı ve yasal çerçevesi şu başlıklar altında özetlenebilir:

**Tanım ve Kapsam**
Dünya Sağlık Örgütü (DSÖ) geleneksel tıbbı, modern tıptan önce var olan ve tarihsel süreçte gelişen, fiziksel ve ruhsal hastalıkların teşhis, tedavi ve iyileştirilmesinde kullanılan bütüncül bir yaklaşım olarak tanımlamaktadır. DSÖ, bu alanı "Geleneksel, Tamamlayıcı ve Bütünleşik Tıp" (TCIM) olarak da adlandırmaktadır.

**Türkiye'deki Yasal Çerçeve**
Türkiye'de GETAT uygulamaları, 27 Ekim 2014 tarihinde Resmi Gazete'de yayımlanan "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği" ile yasal bir statü kazanmıştır. Bu yönetmelik, uygulamaların insan sağlığına zarar vermeden, yetkili kişilerce ve denetim altında yapılmasını amaçlamaktadır.

**Uygulama Yöntemleri**
Yönetmelik kapsamında Türkiye'de yasal olarak tanımlanmış ve uygulanmasına izin verilen 15 adet yöntem bulunmaktadır. Bu yöntemler şunlardır:
• Akupunktur
• Apiterapi (Arı ve arı ürünleri uygulamaları)
• Fitoterapi (Bitkisel ilaç uygulamaları)
• Hipnoz
• Sülük Uygulaması (Hirudoterapi)
• Homeopati
• Kiropraktik
• Kupa Uygulaması (Kuru kupa ve Hacamat/Yaş kupa)
• Larva Uygulaması (Maggot tedavisi)
• Mezoterapi
• Proloterapi
• Osteopati
• Ozon Uygulaması
• Refleksoloji
• Müzik Terapisi

**Uygulayıcılar ve Merkezler**
GETAT uygulamaları herkes tarafından yapılamaz. Yönetmeliğe göre bu uygulamalar yalnızca:
• Sertifikalı Tabipler (Tıp Doktorları) veya kendi alanlarıyla sınırlı olmak üzere Sertifikalı Diş Tabipleri tarafından yapılabilir.
• Uygulamalar, Sağlık Bakanlığı tarafından yetkilendirilmiş "Uygulama Merkezleri" veya "Üniteler" bünyesinde gerçekleştirilmelidir.

Özetle GETAT; modern tıbbın alternatifi değil, kanıta dayalı bilimsel verilerle desteklendiğinde onu tamamlayan ve bütüncül sağlık hizmetinin bir parçası olan tıbbi uygulamalar bütüdür.`
    },
    { 
      id: 2, 
      title: 'Yasal Uyarı', 
      icon: 'gavel', 
      color: 'red', 
      text: 'Tüm uygulamalar Sağlık Bakanlığı onaylı merkezlerde ve uzman hekim kontrolünde yapılmalıdır.',
      longText: `⚠️ **YASAL UYARI**

Bu platformda yer alan bilgiler sadece bilgilendirme amaçlıdır. Hiçbir şekilde tıbbi tavsiye, teşhis veya tedavi önerisi niteliği taşımaz. 

Sağlık sorunlarınız için mutlaka bir tıp doktoruna başvurunuz. Geleneksel ve Tamamlayıcı Tıp (GETAT) uygulamaları, sadece Sağlık Bakanlığı tarafından yetkilendirilmiş merkezlerde ve sertifikalı hekimler tarafından gerçekleştirilmelidir. 

Yetkisiz kişilerce veya uygun olmayan ortamlarda yapılan uygulamalar ciddi sağlık riskleri oluşturabilir.`
    },
    { 
      id: 3, 
      title: 'Tarihçe', 
      icon: 'history', 
      color: 'amber', 
      text: 'Sülük tedavisinden akupunktura kadar yöntemler binlerce yıllık insanlık tecrübesine dayanır.',
      longText: `• **Kökeni ve Küresel Gelişimi:** Geleneksel tıp, modern tıp öncesine dayanan, farklı kültürlerin tarihsel süreçlerinde geliştirdiği ve bilimsel verilerle evrilmeye devam eden bir bilgi ve beceri bütünü olarak tanımlanmaktadır. Örneğin, sülük tedavisinin (hirudoterapi) kayıtları M.Ö. 1500 yıllarında Mısır dönemine kadar uzanırken, ozon 1834 yılında keşfedilmiş ve tıbbi kullanımı zamanla gelişmiştir. Dünya Sağlık Örgütü (DSÖ), bu yöntemlerin sağlık sistemlerine entegrasyonu için 2002-2005, 2014-2023 ve son olarak 2025-2034 yıllarını kapsayan stratejiler geliştirmiştir.

• **Türkiye'deki Yasal Tarihçe:** Türkiye'de GETAT'ın kurumsal ve yasal tarihçesi, 27 Ekim 2014 tarihinde 29158 sayılı Resmi Gazete’de yayımlanan "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği" ile resmi bir statü kazanmıştır.

• **Yasal Dayanaklar:** Bu yönetmelik; 11/4/1928 tarihli ve 1219 sayılı Tababet ve Şuabatı San’atlarının Tarzı İcrasına Dair Kanun, 1987 tarihli Sağlık Hizmetleri Temel Kanunu ve 2011 tarihli 663 sayılı KHK gibi daha eski kanunlara dayandırılarak hazırlanmıştır.

• **Kapsam ve Yetkilendirme:** 2014 yılındaki bu düzenleme ile GETAT uygulamaları birer "tıbbi işlem" olarak tanımlanmış ve uygulama yetkisi yalnızca Sağlık Bakanlığı onaylı eğitimleri tamamlayan sertifikalı tıp doktorlarına ve (kendi alanlarıyla sınırlı olmak üzere) diş hekimlerine verilmiştir. Yönetmelik kapsamında akupunktur, apiterapi, fitoterapi, hipnoz, sülük uygulaması, homeopati, kiropraktik, kupa terapisi, larva uygulaması, mezoterapi, proloterapi, osteopati, ozon terapi, refleksoloji ve müzik terapisi olmak üzere 15 yöntem belirlenmiştir.`
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1600")' }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#f8faf8] dark:to-[#0c130d]" />
        </div>

        <div className="relative z-10 max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 backdrop-blur-md rounded-full text-primary-light font-black text-[10px] uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Bilecik GETAT Dijital Kütüphanesi
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-10 leading-none">
            Sağlığa <span className="text-primary">Bütünsel</span> Bir Bakış
          </h1>
        </div>
      </section>

      {/* Info Cards */}
      <section className="max-w-7xl mx-auto px-6 py-24 -mt-32 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topics.map(topic => (
            <div 
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] shadow-xl border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-all group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl bg-${topic.color}-500/10 flex items-center justify-center text-${topic.color}-500 mb-6 group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-3xl">{topic.icon}</span>
              </div>
              <h3 className="text-2xl font-black mb-4">{topic.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
                {topic.text}
              </p>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                Detaylı Bilgi <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Appointment CTA Section */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-primary/5 dark:bg-primary/10 rounded-[3rem] p-12 md:p-20 text-center border border-primary/20 shadow-inner">
          <div className="flex flex-col items-center gap-8">
            <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center text-white shadow-2xl shadow-primary/40 animate-bounce">
              <span className="material-symbols-outlined text-5xl">calendar_month</span>
            </div>
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-4">Uzmanından Randevu Alın</h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 font-medium">
                Sağlık Bakanlığı onaylı GETAT merkezlerinden randevunuzu MHRS üzerinden güvenle oluşturun.
              </p>
            </div>
            <a 
              href="https://mhrs.gov.tr/vatandas/#/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-12 py-5 bg-primary hover:bg-primary-dark text-white text-xl font-black uppercase tracking-widest rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(17,212,50,0.3)] flex items-center gap-4"
            >
              Randevu Al
              <span className="material-symbols-outlined">open_in_new</span>
            </a>
          </div>
        </div>
      </section>

      {/* Topic Detail Modal */}
      {selectedTopic && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 md:p-12 animate-fade-in"
          onClick={() => setSelectedTopic(null)}
        >
          <div 
            className="bg-white dark:bg-gray-900 w-full max-w-4xl max-h-[90vh] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col border border-gray-100 dark:border-gray-800 animate-scale-in"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-900 z-10">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-${selectedTopic.color}-500/10 flex items-center justify-center text-${selectedTopic.color}-500`}>
                  <span className="material-symbols-outlined text-2xl">{selectedTopic.icon}</span>
                </div>
                <h2 className="text-3xl font-black tracking-tighter">{selectedTopic.title}</h2>
              </div>
              <button 
                onClick={() => setSelectedTopic(null)}
                className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-10 overflow-y-auto custom-scrollbar">
              <div className="prose dark:prose-invert max-w-none">
                {selectedTopic.longText.split('\n\n').map((paragraph: string, i: number) => (
                  <p key={i} className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed whitespace-pre-wrap mb-6 last:mb-0">
                    {paragraph.startsWith('•') || paragraph.startsWith('**') ? (
                      <span dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    ) : (
                      paragraph
                    )}
                  </p>
                ))}
              </div>
            </div>
            <div className="p-6 bg-gray-50 dark:bg-gray-800/50 text-center">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Resmi Bilgilendirme Kaynağı</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
