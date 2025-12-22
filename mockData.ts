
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
    image: 'https://r.resimlink.com/it47ehMmF.png'
  },
  {
    id: 'info-2',
    title: 'Hacamat (Kupa Tedavisi) ve Dikkat Edilmesi Gerekenler',
    category: 'Hacamat',
    image: 'https://r.resimlink.com/JhjUNOTK3VF.png'
  },
  {
    id: 'info-3',
    title: 'Fitoterapi: Bitkilerle Tedavi ve Doğal Destekler',
    category: 'Fitoterapi',
    image: 'https://r.resimlink.com/DAj5h.png'
  },
  {
    id: 'info-4',
    title: 'Akupunktur ve Modern Tıp Uygulamaları',
    category: 'Akupunktur',
    image: 'https://r.resimlink.com/c6y_W.png'
  }
];

export const locations: MapLocation[] = [
  {
    id: '1',
    name: 'Bilecik Şifa Merkezi',
    address: 'Ertuğrulgazi, Atatürk Blv. No:12, Merkez/Bilecik',
    lat: 48, 
    lng: 58, 
    type: 'Akupunktur',
    rating: 4.5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_I2s9wkynXsKrhzQbpsGxx0C7L87_UhIAhW5QOfLqef2IatCfa85rxhxgObzM33MS5qbqMpbUBfUOKFyXrAZ3qeFD6wN3ZXGCi9Pg1KrIb8T_02z8legavYldbWq1kGID8kR6IvNixv-GR8cksKGc3OpMBV8AfIV3a_pSVWuscO9lO9SGJmXukRxVdwdztxXcPDnWE_6TY9a5_KVTnXwZ6AFfEQxtGk02w9Cfqozh7xm-mYWux_b8blXYham4T6REsIcgbofgsun9'
  },
  {
    id: '2',
    name: 'Doğal Terapi Kliniği',
    address: 'Gazipaşa, Tevfikbey Cad. No:34, Merkez/Bilecik',
    lat: 35,
    lng: 42,
    type: 'Fitoterapi',
    rating: 4.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChYrXeba3Ga8spzWOikfgLw11oDLw3sb5PfJHDHeJmKS5nTvQgiRJooJX1uEv5syDWNwEiCVNqWm7a0N3u-vAVBSd6qxeOhdnOaDa1L-tLZPQaPrDPBQINx4xQTWGL26eIdLrlHbiz1gIEuxSf8XDr3y1vmUehHy0jZx83ymt1AaN2cWM6ysH1_nbPBgONs5gL60rB49dmVZPhNZNJ88hI3IHlWIwUZaurZybE8WUvEsnZhHvDK28hMnttgOsEByFzfn_gnbzRi_qx'
  }
];
