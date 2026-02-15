import { useMemo } from 'react';
import { films, getFilmById } from '@/data/films';
import { Film } from '@/types/film';

export function useFilms(): Film[] {
  return films;
}

export function useFilm(id: string): Film | undefined {
  return useMemo(() => getFilmById(id), [id]);
}
