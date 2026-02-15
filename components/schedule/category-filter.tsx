import { ScrollView, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { BodyText } from '@/components/typography/body-text';
import { RiffColors } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

export type CategoryFilterProps = {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <FilterChip
          label="All"
          isSelected={selectedCategory === null}
          onPress={() => onSelectCategory(null)}
        />
        {categories.map((category) => (
          <FilterChip
            key={category}
            label={category}
            isSelected={selectedCategory === category}
            onPress={() => onSelectCategory(category)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

type FilterChipProps = {
  label: string;
  isSelected: boolean;
  onPress: () => void;
};

function FilterChip({ label, isSelected, onPress }: FilterChipProps) {
  const scale = useSharedValue(1);
  const cardBackground = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');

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
      style={[
        styles.chip,
        {
          backgroundColor: isSelected ? RiffColors.orange : cardBackground,
          borderColor: isSelected ? RiffColors.orange : 'transparent',
        },
        animatedStyle,
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <BodyText
        variant="small"
        style={[
          styles.chipText,
          { color: isSelected ? RiffColors.white : textColor },
        ]}
      >
        {label}
      </BodyText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
  },
  scrollContent: {
    paddingHorizontal: 12,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontWeight: '500',
  },
});
