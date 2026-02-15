import { Film } from '@/types/film';

// Use the demo poster for all films
const DEMO_POSTER = require('@/assets/images/demo_poster.jpg');

export const films: Film[] = [
  {
    id: '1',
    title: 'Northern Lights',
    director: 'Baldvin Zophoníasson',
    country: 'Iceland',
    year: 2024,
    duration: 98,
    synopsis:
      'A young woman returns to her small fishing village in the Westfjords after years abroad, confronting the memories and relationships she left behind. As winter approaches and the northern lights dance overhead, she must decide whether to stay or leave forever.',
    posterUrl: DEMO_POSTER,
    language: 'Icelandic',
    genres: ['Drama', 'Family'],
    score: 8.2,
  },
  {
    id: '2',
    title: 'The Last Fisherman',
    director: 'Grímur Hákonarson',
    country: 'Iceland/Denmark',
    year: 2024,
    duration: 112,
    synopsis:
      'In a remote coastal community, an aging fisherman battles against corporate interests threatening to buy out the last independent boats. A meditation on tradition, dignity, and the changing face of Nordic society.',
    posterUrl: DEMO_POSTER,
    language: 'Icelandic',
    genres: ['Drama', 'Documentary'],
    score: 7.8,
  },
  {
    id: '3',
    title: 'Echoes of Tomorrow',
    director: 'Ása Helga Hjörleifsdóttir',
    country: 'Iceland/France',
    year: 2024,
    duration: 105,
    synopsis:
      'A climate scientist working in Reykjavik discovers unsettling patterns in her data that suggest an imminent catastrophe. As she races to warn the world, she uncovers a conspiracy that goes deeper than she ever imagined.',
    posterUrl: DEMO_POSTER,
    language: 'Icelandic/English',
    genres: ['Thriller', 'Sci-Fi'],
    score: 9.1,
  },
  {
    id: '4',
    title: 'Volcanic Hearts',
    director: 'Hafsteinn Gunnar Sigurðsson',
    country: 'Iceland',
    year: 2024,
    duration: 95,
    synopsis:
      'Two strangers meet during an unexpected volcanic eruption that grounds all flights from Keflavik. Stranded together, they discover unexpected connections and face the question: is this chance or fate?',
    posterUrl: DEMO_POSTER,
    language: 'Icelandic/English',
    genres: ['Romance', 'Comedy'],
    score: 7.4,
  },
  {
    id: '5',
    title: 'The Saga Keeper',
    director: 'Rúnar Rúnarsson',
    country: 'Iceland/Sweden',
    year: 2024,
    duration: 120,
    synopsis:
      'An elderly scholar dedicated to preserving ancient Icelandic manuscripts faces a moral dilemma when she discovers a lost saga that could rewrite history but also destroy reputations.',
    posterUrl: DEMO_POSTER,
    language: 'Icelandic',
    genres: ['Drama', 'History'],
    score: 8.7,
  },
];

export function getFilmById(id: string): Film | undefined {
  return films.find((film) => film.id === id);
}
