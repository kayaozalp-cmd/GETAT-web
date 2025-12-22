
import React, { useState } from 'react';

const Practices: React.FC = () => {
  return (
    <div className="flex flex-1 flex-col px-4 max-w-6xl mx-auto w-full py-12 animate-fade-in">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black tracking-tighter mb-4">Şehrimdeki <span className="text-primary">GETAT</span></h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">Bilecik ilindeki resmi uygulama merkezleri ve halkın tercihleri.</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white dark:bg-gray-900 p-8 rounded-[2rem] border-2 border-gray-100 dark:border-gray-800 shadow-xl">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-4xl">location_on</span>
            </div>
            <div>
              <h3 className="text-2xl font-black">Bilecik Devlet Hastanesi</h3>
              <p className="text-gray-500">GETAT Ünitesi - Akupunktur ve Hacamat Uygulamaları</p>
            </div>
          </div>
        </div>
        {/* Diğer merkezler buraya eklenebilir */}
      </div>
    </div>
  );
};

export default Practices;
