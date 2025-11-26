import React from 'react';
import { ViewState } from '../types';

interface HomeProps {
  onChangeView: (view: ViewState) => void;
}

const Home: React.FC<HomeProps> = ({ onChangeView }) => {
  return (
    <div className="flex flex-1 flex-col items-center animate-fade-in">
      <div className="w-full max-w-6xl px-4">
        {/* HeroSection */}
        <section className="py-10 sm:py-16">
          <div
            className="flex min-h-[480px] flex-col items-center justify-center gap-6 rounded-xl bg-cover bg-center p-8 text-center relative overflow-hidden group shadow-2xl"
            style={{
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuA6mo3u58BRAelJ1giTlJGoHBlNyC8KAZTrFApR69vDnioFMH6rxf88Vi_HUOsvTUdoLIIYjobmv1KfCvrlL6W6J7iDq2-9BQFYIRm4eEDPtr18fNWvyyIoY8ZB1Dlj8w2vCNjEYD0R5q3ETDA1uun7UMCesK4Tz8x80IptvK0PjW3Nvt3sAwGqHySi0SDErNuZX8ATMbEr8SkR1qdm1ysyra_FTdrlnNdn3EZ4etCfh-9vr1DDUyVFLOC-Dh2Lz-8NAF6Sat3Olzcr")`,
            }}
          >
            <div className="flex max-w-3xl flex-col items-center gap-4 z-10">
              <h1 className="text-4xl font-black leading-tight tracking-tighter text-white sm:text-5xl md:text-6xl drop-shadow-md">
                Türkiye'nin GETAT Dijital Kütüphanesine Hoş Geldiniz
              </h1>
              <p className="text-lg font-normal text-white/90 sm:text-xl drop-shadow-sm">
                Geleneksel ve tamamlayıcı tıp alanındaki zengin kaynaklara anında erişin.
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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: 'menu_book',
                title: 'GETAT Nedir?',
                desc: 'Vücudun doğal iyileşme mekanizmalarını destekleyen, köklü geleneklere dayanan tedavi yöntemlerini öğrenin.',
              },
              {
                icon: 'favorite',
                title: "GETAT'ın Faydaları",
                desc: 'Bütünsel sağlık, stres yönetimi ve kronik rahatsızlıklara destek gibi birçok faydasını keşfedin.',
              },
              {
                icon: 'history_edu',
                title: "GETAT'ın Tarihçesi",
                desc: 'Antik medeniyetlerden günümüze uzanan zengin ve köklü tarihini ve gelişimini inceleyin.',
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="flex flex-1 flex-col gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/20 text-primary-dark dark:text-primary">
                  <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{feature.title}</h3>
                  <p className="text-sm font-normal text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTASection */}
        <section className="py-12 sm:py-24">
          <div className="flex flex-col items-center justify-center gap-8 rounded-3xl bg-white dark:bg-gray-800 px-4 py-20 text-center shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex max-w-2xl flex-col gap-4">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Bilgiye Yolculuğunuza Bugün Başlayın
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                Zengin kütüphanemizde araştırmaya başlayın ve uygulamaları daha yakından inceleyin.
              </p>
            </div>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => onChangeView('map')}
                className="flex h-12 min-w-[140px] cursor-pointer items-center justify-center rounded-lg bg-primary hover:bg-primary-dark px-6 text-base font-bold text-white transition-all hover:scale-105 shadow-md">
                Merkezleri Bul
              </button>
               <button 
                onClick={() => onChangeView('infographics')}
                className="flex h-12 min-w-[140px] cursor-pointer items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 px-6 text-base font-bold text-gray-900 dark:text-white transition-all hover:scale-105">
                İnfografikler
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
