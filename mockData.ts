
import { Video, Infographic, MapLocation } from './types.ts';

export const videos: Video[] = [
  {
    id: 'v1',
    title: 'Geleneksel ve Tamamlayıcı Tıp Uygulamaları Genel Bakış',
    category: 'Genel Bilgilendirme',
    description: 'T.C. Sağlık Bakanlığı onaylı GETAT yöntemlerinin kapsamlı tanıtımı.',
    duration: '03:15',
    thumbnail: 'https://img.youtube.com/vi/Ng8vqH4aVE4/maxresdefault.jpg',
    youtubeId: 'Ng8vqH4aVE4'
  },
  {
    id: 'v2',
    title: 'Akupunktur: Modern Tıpta Kadim Yöntem',
    category: 'Akupunktur',
    description: 'Ağrı yönetimi ve bütüncül iyileşme sürecinde akupunkturun rolü.',
    duration: '04:20',
    thumbnail: 'https://img.youtube.com/vi/KyymMgFj4s4/maxresdefault.jpg',
    youtubeId: 'KyymMgFj4s4'
  },
  {
    id: 'v3',
    title: 'Hacamat (Kupa Tedavisi) Rehberi',
    category: 'Hacamat',
    description: 'Bilimsel veriler ışığında kupa tedavisinin faydaları ve dikkat edilmesi gerekenler.',
    duration: '05:10',
    thumbnail: 'https://img.youtube.com/vi/TlIpaAsyqSM/maxresdefault.jpg',
    youtubeId: 'TlIpaAsyqSM'
  }
];

export const infographics: Infographic[] = [
  {
    id: 'i1',
    title: 'GETAT Uygulama Rehberi 1',
    category: 'Genel Bilgilendirme',
    image: 'https://r.resimlink.com/it47ehMmF.png'
  },
  {
    id: 'i2',
    title: 'GETAT Uygulama Rehberi 2',
    category: 'Genel Bilgilendirme',
    image: 'https://r.resimlink.com/JhjUNOTK3VF.png'
  },
  {
    id: 'i3',
    title: 'GETAT Uygulama Rehberi 3',
    category: 'Genel Bilgilendirme',
    image: 'https://r.resimlink.com/DAj5h.png'
  },
  {
    id: 'i4',
    title: 'GETAT Uygulama Rehberi 4',
    category: 'Genel Bilgilendirme',
    image: 'https://r.resimlink.com/c6y_W.png'
  }
];

export const locations: MapLocation[] = [
  {
    id: 'l1',
    name: 'Bilecik Devlet Hastanesi GETAT Ünitesi',
    address: 'Ertuğrulgazi Mah. Bilecik',
    lat: 45,
    lng: 50,
    type: 'Akupunktur',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  }
];
