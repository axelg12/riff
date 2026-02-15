/**
 * RIFF Brand Colors and Typography
 * Reykjavik International Film Festival
 */

import { Platform } from 'react-native';

// RIFF Brand Colors
export const RiffColors = {
  orange: '#ff7100',
  white: '#ffffff',
  black: '#231f20',
  red: '#f52530',
};

const tintColorLight = RiffColors.orange;
const tintColorDark = RiffColors.orange;

export const Colors = {
  light: {
    text: RiffColors.black,
    background: RiffColors.white,
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    card: '#f5f5f5',
    border: '#e0e0e0',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    card: '#1e1e1e',
    border: '#2e2e2e',
  },
};

// Custom Font Families
export const RiffFonts = {
  oswald: {
    regular: 'Oswald-Regular',
    bold: 'Oswald-Bold',
  },
  inter: {
    regular: 'Inter-Regular',
    semiBold: 'Inter-SemiBold',
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
