
import React, { useState } from 'react';
import { ViewState } from '../types.ts';

interface Feature {
  icon: string;
  title: string;
  desc: string;
  longDesc?: string;
  link?: string;
  isCTA?: boolean;
}

interface HomeProps {
  onChangeView: (view: ViewState) => void;
}

const Home: React.FC<HomeProps> = ({ onChangeView }) => {
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

  const features: Feature[] = [
    {
      icon: 'menu_book',
      title: 'GETAT Nedir?',
      desc: 'Modern tıp ile bütünleşen geleneksel ve tamamlayıcı tıp yaklaşımlarının tanımı ve kapsamı.',
      longDesc: `GETAT, "Geleneksel ve Tamamlayıcı Tıp" ifadesinin kısaltmasıdır ve modern tıp ile birlikte insan sağlığını korumak, hastalıkları önlemek ve tedavi etmek amacıyla kullanılan, farklı kültürlerin inanç, teori ve tecrübelerine dayalı bilgi ve becerilerin bütününü ifade eder.

Sağlanan kaynaklar ışığında GETAT'ın tanımı, kapsamı ve yasal çerçevesi şu başlıklar altında özetlenebilir:

1. Tanım ve Kapsam: Dünya Sağlık Örgütü (DSÖ) geleneksel tıbbı, modern tıptan önce var olan ve tarihsel süreçte gelişen, fiziksel ve ruhsal hastalıkların teşhis, tedavi ve iyileştirilmesinde kullanılan bütüncül bir yaklaşım olarak tanımlamaktadır. DSÖ, bu alanı "Geleneksel, Tamamlayıcı ve Bütünleşik Tıp" (TCIM) olarak da adlandırmaktadır.

2. Türkiye'deki Yasal Çerçeve: Türkiye'de GETAT uygulamaları, 27 Ekim 2014 tarihinde Resmi Gazete'de yayımlanan "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği" ile yasal bir statü kazanmıştır. Bu yönetmelik, uygulamaların insan sağlığına zarar vermeden, yetkili kişilerce ve denetim altında yapılmasını amaçlamaktadır.

3. Uygulama Yöntemleri: Yönetmelik kapsamında Türkiye'de yasal olarak tanımlanmış ve uygulanmasına izin verilen 15 adet yöntem bulunmaktadır: Akupunktur, Apiterapi, Fitoterapi, Hipnoz, Sülük Uygulaması, Homeopati, Kiropraktik, Kupa Uygulaması (Hacamat), Larva Uygulaması, Mezoterapi, Proloterapi, Osteopati, Ozon Uygulaması, Refleksoloji ve Müzik Terapisi.

4. Uygulayıcılar ve Merkezler: GETAT uygulamaları yalnızca Sertifikalı Tabipler (Doktorlar) veya Diş Tabipleri tarafından, Sağlık Bakanlığı onaylı "Uygulama Merkezleri" veya "Üniteler" bünyesinde gerçekleştirilmelidir.`,
    },
    {
      icon: 'report_problem',
      title: "Yasal Uyarı",
      desc: 'Sağlığınız için önemli bilgilendirme ve yasal çerçeveye dair uyarıları mutlaka okuyunuz.',
      longDesc: `⚠️ YASAL UYARI VE BİLGİLENDİRME

Bu web sitesinde yer alan tüm içerikler, araştırma projesi kapsamında derlenmiş olup yalnızca genel bilgilendirme amacı taşımaktadır. Buradaki bilgiler tıbbi tavsiye, teşhis veya tedavi yerine geçmez.

Lütfen Dikkat:

• Aile hekiminizin veya ilgili uzman hekimin bilgisi ve onayı olmadan hiçbir Geleneksel ve Tamamlayıcı Tıp (GETAT) yöntemini uygulamayınız.

• Her bünye farklıdır; size zararsız görünen bitkisel veya fiziksel yöntemler, mevcut hastalıklarınızla veya kullandığınız ilaçlarla etkileşime girebilir.

• Sertifikalı uzmanlar dışında, kendiniz veya yetkisiz kişiler tarafından ev ortamında uygulanacak yöntemler enfeksiyon, kalıcı hasar ve hayati riskler taşımaktadır.

• Sağlığınız için uygulama öncesinde mutlaka yetkili bir sağlık kuruluşuna başvurunuz.

Özetle GETAT; modern tıbbın alternatifi değil, kanıta dayalı bilimsel verilerle desteklendiğinde onu tamamlayan ve bütüncül sağlık hizmetinin bir parçası olan tıbbi uygulamalar bütüdür.`,
    },
    {
      icon: 'history_edu',
      title: "GETAT'ın Tarihçesi",
      desc: 'Antik medeniyetlerden günümüze uzanan zengin ve köklü tarihini ve gelişimini inceleyin.',
      longDesc: `• Kökeni ve Küresel Gelişimi: Geleneksel tıp, modern tıp öncesine dayanan, farklı kültürlerin tarihsel süreçlerinde geliştirdiği ve bilimsel verilerle evrilmeye devam eden bir bilgi ve beceri bütünüdür. Örneğin, sülük tedavisinin (hirudoterapi) kayıtları M.Ö. 1500 yıllarında Mısır dönemine kadar uzanırken, ozon 1834 yılında keşfedilmiş ve tıbbi kullanımı zamanla gelişmiştir.

• DSÖ Stratejileri: Dünya Sağlık Örgütü (DSÖ), bu yöntemlerin sağlık sistemlerine entegrasyonu için 2002-2005, 2014-2023 ve son olarak 2025-2034 yıllarını kapsayan stratejiler geliştirmiştir.

• Türkiye'deki Yasal Tarihçe: Türkiye'de GETAT'ın kurumsal ve yasal tarihçesi, 27 Ekim 2014 tarihinde yayımlanan "Geleneksel ve Tamamlayıcı Tıp Uygulamaları Yönetmeliği" ile resmi bir statü kazanmıştır.

• Yasal Dayanaklar: Bu yönetmelik; 1219 sayılı Tababet ve Şuabatı San’atlarının Tarzı İcrasına Dair Kanun (1928), Sağlık Hizmetleri Temel Kanunu (1987) ve 663 sayılı KHK (2011) gibi temel kanunlara dayandırılarak hazırlanmıştır.

• Kapsam ve Yetkilendirme: 2014 yılındaki bu düzenleme ile GETAT uygulamaları birer "tıbbi işlem" olarak tanımlanmış ve uygulama yetkisi yalnızca Sağlık Bakanlığı onaylı eğitimleri tamamlayan sertifikalı tıp doktorlarına ve diş hekimlerine verilmiştir.`,
    },
    {
      icon: 'calendar_month',
      title: 'Randevu Al',
      desc: 'MHRS üzerinden onaylı GETAT uygulama merkezlerinden randevunuzu hemen oluşturabilirsiniz.',
      link: 'https://mhrs.gov.tr/vatandas',
      isCTA: true
    },
  ];

  return (
    <div className="flex flex-1 flex-col items-center animate-fade-in relative">
      <div className="w-full max-w-6xl px-4">
        {/* HeroSection */}
        <section className="py-10 sm:py-16">
          <div
            className="flex min-h-[480px] flex-col items-center justify-center gap-6 rounded-[3rem] bg-cover bg-center p-8 text-center relative overflow-hidden group shadow-2xl"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA6mo3u58BRAelJ1giTlJGoHBlNyC8KAZTrFApR69vDnioFMH6rxf88Vi_HUOsvTUdoLIIYjobmv1KfCvrlL6W6J7iDq2-9BQFYIRm4eEDPtr18fNWvyyIoY8ZB1Dlj8w2vCNjEYD0R5q3ETDA1uun7UMCesK4Tz8x80IptvK0PjW3Nvt3sAwGqHySi0SDErNuZX8ATMbEr8SkR1qdm1ysyra_FTdrlnNdn3EZ4etCfh-9vr1DDUyVFLOC-Dh2Lz-8NAF6Sat3Olzcr")`,
            }}
          >
            <div className="flex max-w-3xl flex-col items-center gap-4 z-10">
              <h1 className="text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl md:text-6xl drop-shadow-md">
                Bilecik GETAT Dijital Rehberi
              </h1>
              <p className="text-lg font-normal text-white/90 sm:text-xl drop-shadow-sm">
                Geleneksel ve tamamlayıcı tıp alanındaki resmi kaynaklara ve şehir verilerine anında erişin.
              </p>
            </div>
            <button
              onClick={() => onChangeView('videos')}
              className="z-10 flex h-14 min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary hover:bg-white hover:text-primary-dark px-8 text-lg font-bold text-black transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Kütüphaneyi Keşfet
            </button>
          </div>
        </section>

        {/* FeatureSection */}
        <section className="flex flex-col gap-10 py-12">
          <div className="flex max-w-3xl flex-col gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Geleneksel ve Tamamlayıcı Tıp Dünyasını Keşfedin
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              GETAT, modern tıp yöntemlerini tamamlayıcı, binlerce yıllık bilgi birikimine dayanan doğal ve bütünsel bir sağlık yaklaşımıdır.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, idx) => (
              <div
                key={idx}
                onClick={() => feature.longDesc && setSelectedFeature(feature)}
                className={`flex flex-1 flex-col gap-4 rounded-[2rem] border ${feature.isCTA ? 'border-primary bg-primary/5 ring-1 ring-primary/20 cursor-pointer' : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900'} ${feature.longDesc ? 'cursor-pointer hover:border-primary/50' : ''} p-8 shadow-sm hover:shadow-md transition-all duration-300 group`}
              >
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${feature.isCTA ? 'bg-primary text-white' : 'bg-primary/20 text-primary-dark dark:text-primary'}`}>
                  <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                </div>
                <div className="flex flex-col gap-2 flex-1">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-sm font-normal text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
                {feature.longDesc && (
                  <div className="mt-2 text-xs font-black text-primary uppercase tracking-widest flex items-center gap-2">
                    Detaylı Bilgi <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </div>
                )}
                {feature.link && (
                  <a 
                    href={feature.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-2 flex items-center justify-center gap-2 w-full py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-sm transition-all transform group-hover:scale-105 shadow-lg shadow-primary/20"
                  >
                    Randevu Oluştur
                    <span className="material-symbols-outlined text-sm">open_in_new</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTASection */}
        <section className="py-12 sm:py-24">
          <div className="flex flex-col items-center justify-center gap-8 rounded-[3rem] bg-white dark:bg-gray-800 px-4 py-20 text-center shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex max-w-2xl flex-col gap-4">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Bilgiye Yolculuğunuza Bugün Başlayın
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Şehrinizdeki uygulamaları keşfedin ve kütüphanemizde araştırmaya başlayın.
              </p>
            </div>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => onChangeView('practices')}
                className="flex h-12 min-w-[140px] cursor-pointer items-center justify-center rounded-xl bg-primary hover:bg-primary-dark px-6 text-base font-bold text-white transition-all hover:scale-105 shadow-md">
                Şehrimdeki Uygulamalar
              </button>
               <button 
                onClick={() => onChangeView('infographics')}
                className="flex h-12 min-w-[140px] cursor-pointer items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 px-6 text-base font-bold text-gray-900 dark:text-white transition-all hover:scale-105">
                İnfografikler
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Feature Detail Modal */}
      {selectedFeature && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setSelectedFeature(null)}>
          <div className="bg-white dark:bg-gray-900 w-full max-w-3xl max-h-[85vh] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col animate-scale-in border border-gray-100 dark:border-gray-800" onClick={(e) => e.stopPropagation()}>
            <div className="p-8 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between sticky top-0 bg-white dark:bg-gray-900 z-10">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary/20 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">{selectedFeature.icon}</span>
                </div>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white">{selectedFeature.title}</h3>
              </div>
              <button onClick={() => setSelectedFeature(null)} className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar">
              <div className="prose dark:prose-invert max-w-none">
                {selectedFeature.longDesc?.split('\n\n').map((paragraph, i) => (
                  <p key={i} className={`text-gray-700 dark:text-gray-300 text-lg leading-relaxed whitespace-pre-wrap mb-6 last:mb-0 ${selectedFeature.icon === 'report_problem' && i === 0 ? 'font-black text-red-500' : ''}`}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/20 text-center">
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Resmi Bilgilendirme Kartı</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
