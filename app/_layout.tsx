import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { RiffColors } from '@/constants/theme';

// Prevent splash screen from hiding until fonts are loaded
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [fontsLoaded, fontError] = useFonts({
    'Oswald-Regular': require('@/assets/fonts/Oswald-Regular.ttf'),
    'Oswald-Bold': require('@/assets/fonts/Oswald-Bold.ttf'),
    'Inter-Regular': require('@/assets/fonts/Inter-Regular.ttf'),
    'Inter-SemiBold': require('@/assets/fonts/Inter-SemiBold.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // Customize themes with RIFF branding
  const riffDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: RiffColors.orange,
    },
  };

  const riffLightTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: RiffColors.orange,
    },
  };

  return (
    <ThemeProvider value={colorScheme === 'dark' ? riffDarkTheme : riffLightTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="film/[id]"
          options={{
            presentation: 'modal',
            headerStyle: {
              backgroundColor: colorScheme === 'dark' ? '#151718' : '#fff',
            },
            headerTitleStyle: {
              fontFamily: 'Oswald-Bold',
            },
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
