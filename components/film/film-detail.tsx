import { View, StyleSheet, ScrollView } from 'react-native';
import { FilmPoster } from './film-poster';
import { Headline } from '@/components/typography/headline';
import { BodyText } from '@/components/typography/body-text';
import { BuyTicketButton } from '@/components/ui/buy-ticket-button';
import { Film, Screening } from '@/types/film';
import { RiffColors } from '@/constants/theme';

export type FilmDetailProps = {
  film: Film;
  screening?: Screening;
  onBuyTicket?: () => void;
};

export function FilmDetail({ film, screening, onBuyTicket }: FilmDetailProps) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.posterContainer}>
        <FilmPoster source={film.posterUrl} size="large" />
      </View>

      <View style={styles.info}>
        <Headline variant="h1">{film.title}</Headline>

        <BodyText variant="semibold" style={styles.director}>
          {film.director}
        </BodyText>

        <View style={styles.metaRow}>
          <MetaItem label="Country" value={film.country} />
          <MetaItem label="Year" value={film.year.toString()} />
          <MetaItem label="Duration" value={`${film.duration} min`} />
        </View>

        <View style={styles.genres}>
          {film.genres.map((genre) => (
            <View key={genre} style={styles.genreTag}>
              <BodyText variant="caption" style={styles.genreText}>
                {genre}
              </BodyText>
            </View>
          ))}
        </View>

        {screening && (
          <View style={styles.screeningInfo}>
            <BodyText variant="semibold" style={{ color: RiffColors.orange }}>
              {screening.time}
            </BodyText>
            <BodyText variant="small" style={styles.venue}>
              {screening.venue}
            </BodyText>
          </View>
        )}

        <BodyText style={styles.synopsis}>{film.synopsis}</BodyText>

        <BodyText variant="small" style={styles.language}>
          Language: {film.language}
        </BodyText>

        {onBuyTicket && (
          <BuyTicketButton onPress={onBuyTicket} style={styles.button} />
        )}
      </View>
    </ScrollView>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaItem}>
      <BodyText variant="caption" style={styles.metaLabel}>
        {label}
      </BodyText>
      <BodyText variant="semibold">{value}</BodyText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 40,
  },
  posterContainer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  info: {
    paddingHorizontal: 20,
  },
  director: {
    marginTop: 4,
    opacity: 0.8,
  },
  metaRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 24,
  },
  metaItem: {},
  metaLabel: {
    opacity: 0.6,
    marginBottom: 2,
  },
  genres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 16,
  },
  genreTag: {
    backgroundColor: RiffColors.orange,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
  },
  genreText: {
    color: RiffColors.white,
  },
  screeningInfo: {
    marginTop: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 113, 0, 0.1)',
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: RiffColors.orange,
  },
  venue: {
    marginTop: 4,
    opacity: 0.8,
  },
  synopsis: {
    marginTop: 20,
    lineHeight: 26,
  },
  language: {
    marginTop: 16,
    opacity: 0.7,
  },
  button: {
    marginTop: 24,
  },
});
