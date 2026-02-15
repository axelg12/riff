import { useState, useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ScheduleHeader } from '@/components/schedule/schedule-header';
import { ScheduleList } from '@/components/schedule/schedule-list';
import { CategoryFilter } from '@/components/schedule/category-filter';
import { useTodayScheduleWithFilms } from '@/hooks/use-schedule';
import { usePinnedFilms } from '@/hooks/use-pinned-films';
import { ALL_CATEGORIES } from '@/data/schedule';
import { ScreeningWithFilm } from '@/types/film';

export default function TodayScreen() {
  const router = useRouter();
  const screenings = useTodayScheduleWithFilms();
  const { pinnedIds, togglePin } = usePinnedFilms();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter screenings by selected category
  const filteredScreenings = useMemo(() => {
    if (!selectedCategory) return screenings;
    return screenings.filter((s) => s.category.includes(selectedCategory));
  }, [screenings, selectedCategory]);

  const handleFilmPress = (screening: ScreeningWithFilm) => {
    router.push({
      pathname: '/film/[id]' as const,
      params: { id: screening.filmId, screeningId: screening.id },
    } as any);
  };

  return (
    <ThemedView style={styles.container}>
      <ScheduleHeader />
      <CategoryFilter
        categories={ALL_CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <ScheduleList
        screenings={filteredScreenings}
        pinnedIds={pinnedIds}
        onFilmPress={handleFilmPress}
        onTogglePin={togglePin}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
