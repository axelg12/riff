import { useMemo } from 'react';
import { getTodayScreenings } from '@/data/schedule';
import { getFilmById } from '@/data/films';
import { Screening, ScreeningWithFilm } from '@/types/film';

export function useTodaySchedule(): Screening[] {
  return useMemo(() => getTodayScreenings(), []);
}

export function useTodayScheduleWithFilms(): ScreeningWithFilm[] {
  return useMemo(() => {
    const screenings = getTodayScreenings();
    return screenings
      .map((screening) => {
        const film = getFilmById(screening.filmId);
        if (!film) return null;
        return { ...screening, film };
      })
      .filter((s): s is ScreeningWithFilm => s !== null);
  }, []);
}
