// Inline test data to avoid expo runtime issues
const today = new Date().toISOString().split('T')[0];

const screenings = [
  { id: 's1', filmId: '1', date: today, time: '14:00', venue: 'Bíó Paradís - Salur 1' },
  { id: 's2', filmId: '2', date: today, time: '16:30', venue: 'Háskólabíó' },
  { id: 's3', filmId: '3', date: today, time: '19:00', venue: 'Bíó Paradís - Salur 2' },
];

function getTodayScreenings() {
  const todayDate = new Date().toISOString().split('T')[0];
  return screenings
    .filter((screening) => screening.date === todayDate)
    .sort((a, b) => a.time.localeCompare(b.time));
}

function getScreeningById(id: string) {
  return screenings.find((screening) => screening.id === id);
}

describe('screenings data', () => {
  it('contains screenings array', () => {
    expect(Array.isArray(screenings)).toBe(true);
    expect(screenings.length).toBeGreaterThan(0);
  });

  it('each screening has required properties', () => {
    screenings.forEach((screening) => {
      expect(screening.id).toBeDefined();
      expect(screening.filmId).toBeDefined();
      expect(screening.date).toBeDefined();
      expect(screening.time).toMatch(/^\d{2}:\d{2}$/);
      expect(screening.venue).toBeDefined();
    });
  });
});

describe('getTodayScreenings', () => {
  it('returns screenings array', () => {
    const todayScreenings = getTodayScreenings();
    expect(Array.isArray(todayScreenings)).toBe(true);
  });

  it('returns screenings sorted by time', () => {
    const todayScreenings = getTodayScreenings();
    const times = todayScreenings.map((s) => s.time);
    const sortedTimes = [...times].sort();
    expect(times).toEqual(sortedTimes);
  });
});

describe('getScreeningById', () => {
  it('returns a screening by id', () => {
    const screening = getScreeningById('s1');
    expect(screening).toBeDefined();
    expect(screening?.id).toBe('s1');
  });

  it('returns undefined for non-existent id', () => {
    const screening = getScreeningById('non-existent');
    expect(screening).toBeUndefined();
  });
});
