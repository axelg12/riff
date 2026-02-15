import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { BodyText } from '@/components/typography/body-text';
import { RiffColors } from '@/constants/theme';

export type BuyTicketButtonProps = {
  onPress: () => void;
  style?: ViewStyle;
  label?: string;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function BuyTicketButton({
  onPress,
  style,
  label = 'Buy Tickets',
}: BuyTicketButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 400 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 });
  };

  return (
    <AnimatedPressable
      style={[styles.button, style, animatedStyle]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <BodyText variant="semibold" style={styles.text}>
        {label}
      </BodyText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: RiffColors.orange,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: RiffColors.white,
    fontSize: 18,
  },
});
