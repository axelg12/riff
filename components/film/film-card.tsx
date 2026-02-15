import { View, StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Image } from 'expo-image';
import { BodyText } from '@/components/typography/body-text';
import { ScreeningWithFilm } from '@/types/film';
import { RiffColors } from '@/constants/theme';

export type FilmCardProps = {
  screening: ScreeningWithFilm;
  onPress?: () => void;
  onLongPress?: () => void;
  numColumns?: number;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function FilmCard({ screening, onPress, onLongPress, numColumns = 3 }: FilmCardProps) {
  const { film, time } = screening;
  const { width: screenWidth } = useWindowDimensions();
  const scale = useSharedValue(1);

  // Calculate card width based on number of columns
  const padding = 12;
  const gap = 8;
  const totalPadding = padding * 2 + gap * (numColumns - 1);
  const cardWidth = (screenWidth - totalPadding) / numColumns;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  return (
    <AnimatedPressable
      style={[styles.container, { width: cardWidth }, animatedStyle]}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={`${film.title}, ${time}`}
    >
      <View style={styles.posterContainer}>
        <Image
          source={film.posterUrl}
          style={styles.poster}
          contentFit="cover"
        />
        {/* Score badge */}
        <View style={styles.scoreBadge}>
          <BodyText variant="caption" style={styles.scoreText}>
            {film.score.toFixed(1)}
          </BodyText>
        </View>
        {/* Pin indicator */}
        {screening.isPinned && (
          <View style={styles.pinBadge}>
            <BodyText variant="caption" style={styles.pinText}>
              📌
            </BodyText>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <BodyText variant="small" numberOfLines={1} style={styles.title}>
          {film.title}
        </BodyText>
        <BodyText variant="caption" style={styles.time}>
          {time}
        </BodyText>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  posterContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  poster: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 8,
  },
  scoreBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  scoreText: {
    color: RiffColors.orange,
    fontWeight: '600',
  },
  pinBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
  },
  pinText: {
    fontSize: 14,
  },
  info: {
    paddingTop: 6,
    paddingHorizontal: 2,
  },
  title: {
    fontWeight: '500',
  },
  time: {
    color: RiffColors.orange,
    marginTop: 2,
  },
});
