
export interface Video {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  thumbnail: string;
  youtubeId?: string;
  views?: number;
}

export interface Infographic {
  id: string;
  title: string;
  category: string;
  image: string;
  downloadCount?: number;
}

export interface MapLocation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  type: 'Akupunktur' | 'Hacamat' | 'Mezoterapi' | 'Ozon Terapi' | 'Fitoterapi';
  rating: number;
  image?: string;
}

export type ViewState = 'home' | 'videos' | 'infographics' | 'practices';

export interface FilterState {
  category: string;
  search: string;
}
