
import { Video, Infographic, MapLocation } from './types.ts';

export const videos: Video[] = [
  {
    id: 'health-1',
    title: 'Geleneksel ve Tamamlayıcı Tıp Uygulamaları',
    category: 'Genel Bilgilendirme',
    description: 'T.C. Sağlık Bakanlığı tarafından hazırlanan genel GETAT tanıtım videosu.',
    duration: '03:15',
    thumbnail: 'https://img.youtube.com/vi/Ng8vqH4aVE4/maxresdefault.jpg',
    youtubeId: 'Ng8vqH4aVE4'
  },
  {
    id: 'health-2',
    title: 'Akupunktur Uygulaması Nedir?',
    category: 'Akupunktur',
    description: 'Uzman görüşleri eşliğinde akupunktur tedavisinin detayları.',
    duration: '04:20',
    thumbnail: 'https://img.youtube.com/vi/KyymMgFj4s4/maxresdefault.jpg',
    youtubeId: 'KyymMgFj4s4'
  },
  {
    id: 'health-3',
    title: 'Hacamat (Kupa Tedavisi) Hakkında',
    category: 'Hacamat',
    description: 'Doğru bilinen yanlışlar ve kupa tedavisinin uygulama esasları.',
    duration: '05:10',
    thumbnail: 'https://img.youtube.com/vi/TlIpaAsyqSM/maxresdefault.jpg',
    youtubeId: 'TlIpaAsyqSM'
  },
  {
    id: 'health-4',
    title: 'Fitoterapi ve Bitkisel Tedavi',
    category: 'Fitoterapi',
    description: 'Modern tıbbın bitkilerle desteklendiği fitoterapi yöntemleri.',
    duration: '02:45',
    thumbnail: 'https://img.youtube.com/vi/4-pmRO3eT3g/maxresdefault.jpg',
    youtubeId: '4-pmRO3eT3g'
  },
  {
    id: 'health-5',
    title: 'Ozon Terapi Yöntemleri',
    category: 'Ozon Terapi',
    description: 'Ozon gazının tedavi amaçlı kullanımı ve dikkat edilmesi gerekenler.',
    duration: '03:55',
    thumbnail: 'https://img.youtube.com/vi/-P9LCnYA_bE/maxresdefault.jpg',
    youtubeId: '-P9LCnYA_bE'
  },
  {
    id: 'health-6',
    title: 'Mezoterapi Uygulamaları',
    category: 'Mezoterapi',
    description: 'Bölgesel tedavi yöntemlerinde mezoterapinin rolü.',
    duration: '04:15',
    thumbnail: 'https://img.youtube.com/vi/RXoocUKJE9g/maxresdefault.jpg',
    youtubeId: 'RXoocUKJE9g'
  },
  {
    id: 'health-7',
    title: 'Sülük Tedavisi (Hirudoterapi)',
    category: 'Sülük Tedavisi',
    description: 'Biyolojik etkileriyle sülük tedavisinin iyileşme süreçlerine katkısı.',
    duration: '06:30',
    thumbnail: 'https://img.youtube.com/vi/Vd-t0PkDUgA/maxresdefault.jpg',
    youtubeId: 'Vd-t0PkDUgA'
  },
  {
    id: 'health-8',
    title: 'Proloterapi ve Kas İskelet Sistemi',
    category: 'Proloterapi',
    description: 'Eklem ağrılarında kullanılan bir yenileme tedavisi: Proloterapi.',
    duration: '05:40',
    thumbnail: 'https://img.youtube.com/vi/yhes4ueswmo/maxresdefault.jpg',
    youtubeId: 'yhes4ueswmo'
  },
  {
    id: 'health-9',
    title: 'Homeopati: Bütünsel Yaklaşım',
    category: 'Homeopati',
    description: 'Homeopatinin temel felsefesi ve uygulama alanları üzerine bilgilendirme.',
    duration: '04:50',
    thumbnail: 'https://img.youtube.com/vi/HZgbv5QYztw/maxresdefault.jpg',
    youtubeId: 'HZgbv5QYztw'
  },
  {
    id: 'health-10',
    title: 'Osteopati ve Manuel Terapi',
    category: 'Osteopati',
    description: 'Vücut yapısının mekanik dengesi üzerine kurulan osteopati yaklaşımı.',
    duration: '03:25',
    thumbnail: 'https://img.youtube.com/vi/nFXFJu-8LtQ/maxresdefault.jpg',
    youtubeId: 'nFXFJu-8LtQ'
  }
];

export const infographics: Infographic[] = [
  {
    id: 'info-1',
    title: 'Geleneksel ve Tamamlayıcı Tıp Uygulamaları Genel Rehberi',
    category: 'Genel Bilgilendirme',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1600'
  },
  {
    id: 'info-2',
    title: 'Hacamat Sonrası Dikkat Edilmesi Gerekenler',
    category: 'Hacamat',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1600'
  },
  {
    id: 'info-3',
    title: 'Akupunkturun Etki Mekanizması',
    category: 'Akupunktur',
    image: 'https://images.unsplash.com/photo-1514416432279-50fac261c7dd?auto=format&fit=crop&q=80&w=1600'
  }
];

// Added missing locations export for MapPage.tsx
export const locations: MapLocation[] = [
  {
    id: 'loc-1',
    name: 'Bilecik Devlet Hastanesi GETAT Ünitesi',
    address: 'Ertuğrulgazi, Bilecik Devlet Hastanesi, 11000 Merkez/Bilecik',
    lat: 45,
    lng: 50,
    type: 'Akupunktur',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loc-2',
    name: 'Şeyh Edebali GETAT Merkezi',
    address: 'İstiklal, Tevfik Bey Cd. No:42, 11000 Merkez/Bilecik',
    lat: 35,
    lng: 42,
    type: 'Hacamat',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'loc-3',
    name: 'Bilecik Fitoterapi ve Danışmanlık',
    address: 'Gazipaşa, 11000 Merkez/Bilecik',
    lat: 55,
    lng: 58,
    type: 'Fitoterapi',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1563213126-a4273aed94a6?auto=format&fit=crop&q=80&w=800'
  }
];
