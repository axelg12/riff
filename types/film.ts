import { ImageSourcePropType } from 'react-native';

export interface Film {
  id: string;
  title: string;
  director: string;
  country: string;
  year: number;
  duration: number; // in minutes
  synopsis: string;
  posterUrl?: ImageSourcePropType;
  language: string;
  genres: string[];
  score: number; // Rating score (e.g., 7.5)
}

export interface Screening {
  id: string;
  filmId: string;
  date: string; // ISO date string (YYYY-MM-DD)
  time: string; // 24-hour format (HH:mm)
  venue: string;
  ticketUrl?: string;
  category: string[];
}

export interface ScreeningWithFilm extends Screening {
  film: Film;
  isPinned?: boolean;
}
