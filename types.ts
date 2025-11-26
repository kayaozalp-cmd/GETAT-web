export interface Video {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  thumbnail: string;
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
  lat: number; // Represents % from top for this mock
  lng: number; // Represents % from left for this mock
  type: 'Akupunktur' | 'Hacamat' | 'Mezoterapi' | 'Ozon Terapi' | 'Fitoterapi';
  rating: number;
  image?: string;
}

export type ViewState = 'home' | 'videos' | 'infographics' | 'map';

export interface FilterState {
  category: string;
  search: string;
}
