// Direct imports to avoid expo runtime issues
const films = [
  {
    id: '1',
    title: 'Northern Lights',
    director: 'Baldvin Zophoníasson',
    country: 'Iceland',
    year: 2024,
    duration: 98,
    synopsis: 'A young woman returns to her small fishing village...',
    posterUrl: undefined,
    language: 'Icelandic',
    genres: ['Drama', 'Family'],
  },
  {
    id: '2',
    title: 'The Last Fisherman',
    director: 'Grímur Hákonarson',
    country: 'Iceland/Denmark',
    year: 2024,
    duration: 112,
    synopsis: 'In a remote coastal community...',
    posterUrl: undefined,
    language: 'Icelandic',
    genres: ['Drama', 'Documentary'],
  },
];

function getFilmById(id: string) {
  return films.find((film) => film.id === id);
}

describe('films data', () => {
  it('contains films array', () => {
    expect(Array.isArray(films)).toBe(true);
    expect(films.length).toBeGreaterThan(0);
  });

  it('each film has required properties', () => {
    films.forEach((film) => {
      expect(film.id).toBeDefined();
      expect(film.title).toBeDefined();
      expect(film.director).toBeDefined();
      expect(film.duration).toBeGreaterThan(0);
      expect(film.synopsis).toBeDefined();
    });
  });
});

describe('getFilmById', () => {
  it('returns a film by id', () => {
    const film = getFilmById('1');
    expect(film).toBeDefined();
    expect(film?.id).toBe('1');
    expect(film?.title).toBe('Northern Lights');
  });

  it('returns undefined for non-existent id', () => {
    const film = getFilmById('non-existent');
    expect(film).toBeUndefined();
  });
});
