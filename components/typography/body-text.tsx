import { Text, TextProps, StyleSheet } from 'react-native';
import { RiffFonts } from '@/constants/theme';
import { useThemeColor } from '@/hooks/use-theme-color';

export type BodyTextProps = TextProps & {
  variant?: 'regular' | 'semibold' | 'small' | 'caption';
  lightColor?: string;
  darkColor?: string;
};

export function BodyText({
  style,
  variant = 'regular',
  lightColor,
  darkColor,
  ...rest
}: BodyTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');
  const fontFamily =
    variant === 'semibold' ? RiffFonts.inter.semiBold : RiffFonts.inter.regular;
  const variantStyle = styles[variant] || styles.regular;

  return <Text style={[{ color, fontFamily }, variantStyle, style]} {...rest} />;
}

const styles = StyleSheet.create({
  regular: {
    fontSize: 16,
    lineHeight: 24,
  },
  semibold: {
    fontSize: 16,
    lineHeight: 24,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
});
