import { Text, TextProps, StyleSheet } from 'react-native';
import { RiffFonts } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

export type HeadlineProps = TextProps & {
  variant?: 'h1' | 'h2' | 'h3';
  lightColor?: string;
  darkColor?: string;
};

export function Headline({
  style,
  variant = 'h1',
  lightColor,
  darkColor,
  ...rest
}: HeadlineProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const variantStyle = styles[variant];

  return (
    <Text
      style={[{ color, fontFamily: RiffFonts.oswald.bold }, variantStyle, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  h1: {
    fontSize: 32,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    lineHeight: 32,
  },
  h3: {
    fontSize: 18,
    lineHeight: 24,
  },
});
