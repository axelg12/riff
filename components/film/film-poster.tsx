import { View, StyleSheet, ImageSourcePropType } from 'react-native';
import { Image } from 'expo-image';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { RiffColors } from '@/constants/theme';

export type FilmPosterProps = {
  source?: ImageSourcePropType;
  size?: 'small' | 'medium' | 'large' | 'grid';
  style?: object;
};

const sizes = {
  small: { width: 60, height: 90 },
  medium: { width: 100, height: 150 },
  large: { width: 200, height: 300 },
  grid: { width: '100%' as const, aspectRatio: 2 / 3 },
};

export function FilmPoster({ source, size = 'medium', style }: FilmPosterProps) {
  const dimensions = sizes[size];

  if (!source) {
    return (
      <View
        style={[styles.placeholder, dimensions, style]}
        accessibilityLabel="Film poster placeholder"
      >
        <IconSymbol
          name="film"
          size={40}
          color={RiffColors.orange}
        />
      </View>
    );
  }

  return (
    <Image
      source={source}
      style={[styles.image, dimensions, style]}
      contentFit="cover"
      accessibilityLabel="Film poster"
    />
  );
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 8,
  },
  placeholder: {
    borderRadius: 8,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
