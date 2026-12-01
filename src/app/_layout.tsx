import { LanguageContext, type AppLanguage } from '@/shared/i18n/language-context';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [language, setLanguage] = useState<AppLanguage>('my');
  const [fontsLoaded] = useFonts({
    MyanmarSagar: require('@/assets/fonts/MyanmarSagar.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <LanguageContext.Provider value={{ language, setLanguage }}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="scanner" options={{ presentation: 'fullScreenModal' }} />
        </Stack>
        </LanguageContext.Provider>
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}
