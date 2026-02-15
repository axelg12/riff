import { StyleSheet, View, FlatList, Alert } from 'react-native';
import { FilmCard } from '@/components/film/film-card';
import { BodyText } from '@/components/typography/body-text';
import { ScreeningWithFilm } from '@/types/film';

export type ScheduleListProps = {
  screenings: ScreeningWithFilm[];
  pinnedIds: Set<string>;
  onFilmPress?: (screening: ScreeningWithFilm) => void;
  onTogglePin?: (screeningId: string) => void;
};

const NUM_COLUMNS = 3;

export function ScheduleList({
  screenings,
  pinnedIds,
  onFilmPress,
  onTogglePin,
}: ScheduleListProps) {
  if (screenings.length === 0) {
    return (
      <View style={styles.empty}>
        <BodyText style={styles.emptyText}>No screenings scheduled for today</BodyText>
      </View>
    );
  }

  // Sort screenings: pinned first, then by time
  const sortedScreenings = [...screenings]
    .map((s) => ({ ...s, isPinned: pinnedIds.has(s.id) }))
    .sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return a.time.localeCompare(b.time);
    });

  const handleLongPress = (screening: ScreeningWithFilm) => {
    const isPinned = pinnedIds.has(screening.id);
    Alert.alert(
      isPinned ? 'Unpin Movie' : 'Pin Movie',
      isPinned
        ? `Remove "${screening.film.title}" from pinned?`
        : `Pin "${screening.film.title}" to the top?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: isPinned ? 'Unpin' : 'Pin',
          onPress: () => onTogglePin?.(screening.id),
        },
      ]
    );
  };

  return (
    <FlatList
      data={sortedScreenings}
      keyExtractor={(item) => item.id}
      numColumns={NUM_COLUMNS}
      columnWrapperStyle={styles.row}
      renderItem={({ item }) => (
        <FilmCard
          screening={item}
          numColumns={NUM_COLUMNS}
          onPress={() => onFilmPress?.(item)}
          onLongPress={() => handleLongPress(item)}
        />
      )}
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingTop: 12,
    paddingBottom: 20,
    paddingHorizontal: 12,
  },
  row: {
    justifyContent: 'flex-start',
    gap: 8,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    textAlign: 'center',
    opacity: 0.6,
  },
});
