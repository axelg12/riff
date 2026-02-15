import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedView } from '@/components/themed-view';
import { Headline } from '@/components/typography/headline';
import { BodyText } from '@/components/typography/body-text';
import { BuyTicketButton } from '@/components/ui/buy-ticket-button';
import { openTicketUrl } from '@/utils/open-ticket';
import { RiffColors } from '@/constants/theme';

export default function TicketsScreen() {
  const handleBuyTickets = () => {
    openTicketUrl();
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={require('@/assets/images/riff_logo.png')}
          style={styles.logo}
          contentFit="contain"
          accessibilityLabel="RIFF Logo"
        />
      </View>

      <View style={styles.content}>
        <Image
          source={require('@/assets/images/riff_dates.png')}
          style={styles.datesImage}
          contentFit="contain"
          accessibilityLabel="RIFF Festival Dates"
        />

        <Headline variant="h2" style={styles.title}>
          Get Your Tickets
        </Headline>

        <BodyText style={styles.description}>
          Purchase tickets for all RIFF screenings, events, and festival passes on the official website.
        </BodyText>

        <BuyTicketButton onPress={handleBuyTickets} style={styles.button} />

        <BodyText variant="caption" style={styles.note}>
          Opens riff.is in your browser
        </BodyText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: RiffColors.black,
  },
  logo: {
    width: 120,
    height: 40,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  datesImage: {
    width: 250,
    height: 100,
    marginBottom: 32,
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    textAlign: 'center',
    opacity: 0.8,
    marginBottom: 32,
    maxWidth: 300,
  },
  button: {
    width: '100%',
    maxWidth: 280,
  },
  note: {
    marginTop: 16,
    opacity: 0.5,
  },
});
