import { Screening } from '@/types/film';

// Get today's date in YYYY-MM-DD format
const today = new Date().toISOString().split('T')[0];

export const CATEGORIES = {
  OPENING_NIGHT: 'Opening Night',
  NEW_VISION: 'New Vision',
  OPEN_SEAS: 'Open Seas',
  ICELANDIC_PANORAMA: 'Icelandic Panorama',
  DOCUMENTARIES: 'Documentaries',
  ICELANDIC_SHORTS: 'Icelandic Shorts',
  SMART7: 'Smart7',
} as const;

export const ALL_CATEGORIES = Object.values(CATEGORIES);

export const screenings: Screening[] = [
  {
    id: 's1',
    filmId: '1',
    date: today,
    time: '14:00',
    venue: 'Bíó Paradís - Salur 1',
    ticketUrl: 'https://riff.is',
    category: [CATEGORIES.OPENING_NIGHT, CATEGORIES.NEW_VISION],
  },
  {
    id: 's2',
    filmId: '2',
    date: today,
    time: '16:30',
    venue: 'Háskólabíó',
    ticketUrl: 'https://riff.is',
    category: [CATEGORIES.OPEN_SEAS, CATEGORIES.DOCUMENTARIES, CATEGORIES.ICELANDIC_SHORTS],
  },
  {
    id: 's3',
    filmId: '3',
    date: today,
    time: '19:00',
    venue: 'Bíó Paradís - Salur 2',
    ticketUrl: 'https://riff.is',
    category: [CATEGORIES.ICELANDIC_PANORAMA, CATEGORIES.DOCUMENTARIES],
  },
  {
    id: 's4',
    filmId: '4',
    date: today,
    time: '20:30',
    venue: 'Háskólabíó',
    ticketUrl: 'https://riff.is',
    category: [CATEGORIES.ICELANDIC_PANORAMA],
  },
  {
    id: 's5',
    filmId: '5',
    date: today,
    time: '21:00',
    venue: 'Bíó Paradís - Salur 1',
    ticketUrl: 'https://riff.is',
    category: [CATEGORIES.SMART7, CATEGORIES.OPENING_NIGHT],
  },
];

export function getTodayScreenings(): Screening[] {
  const todayDate = new Date().toISOString().split('T')[0];
  return screenings
    .filter((screening) => screening.date === todayDate)
    .sort((a, b) => a.time.localeCompare(b.time));
}

export function getScreeningById(id: string): Screening | undefined {
  return screenings.find((screening) => screening.id === id);
}
