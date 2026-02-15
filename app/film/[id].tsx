import { StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { FilmDetail } from '@/components/film/film-detail';
import { useFilm } from '@/hooks/use-films';
import { getScreeningById } from '@/data/schedule';
import { openTicketUrl } from '@/utils/open-ticket';
import { BodyText } from '@/components/typography/body-text';
import { RiffColors } from '@/constants/theme';

export default function FilmScreen() {
  const { id, screeningId } = useLocalSearchParams<{ id: string; screeningId?: string }>();
  const film = useFilm(id);
  const screening = screeningId ? getScreeningById(screeningId) : undefined;

  const handleBuyTicket = () => {
    openTicketUrl(screening?.ticketUrl);
  };

  if (!film) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen options={{ title: 'Film Not Found' }} />
        <BodyText style={styles.error}>Film not found</BodyText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: film.title,
          headerTintColor: RiffColors.orange,
        }}
      />
      <FilmDetail film={film} screening={screening} onBuyTicket={handleBuyTicket} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  error: {
    textAlign: 'center',
    marginTop: 40,
    opacity: 0.6,
  },
});
