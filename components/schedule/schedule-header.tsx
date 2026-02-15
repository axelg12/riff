import { View, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { Headline } from '@/components/typography/headline';
import { BodyText } from '@/components/typography/body-text';
import { RiffColors } from '@/constants/theme';

export function ScheduleHeader() {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <View style={styles.container}>
      <Image
        source={require('@/assets/images/riff_logo.png')}
        style={styles.logo}
        contentFit="contain"
        accessibilityLabel="RIFF Logo"
      />
      <Headline variant="h1" style={styles.title}>
        Today
      </Headline>
      <BodyText variant="semibold" style={styles.date}>
        {formattedDate}
      </BodyText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: RiffColors.black,
  },
  logo: {
    width: 120,
    height: 40,
    marginBottom: 16,
  },
  title: {
    color: RiffColors.white,
  },
  date: {
    color: RiffColors.orange,
    marginTop: 4,
  },
});
