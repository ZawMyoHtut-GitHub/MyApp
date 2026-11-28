import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const drawerLabels: Record<string, string> = {
  index: 'ပင်မ',
  second: 'ဒုတိယစာမျက်နှာ',
  settings: 'ဆက်တင်',
};

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [fontsLoaded] = useFonts({
    MyanmarSagar: require('@/assets/fonts/MyanmarSagar.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Drawer
          screenOptions={({ route }) => ({
            headerShown: true,
            title: drawerLabels[route.name] ?? route.name,
            drawerLabel: drawerLabels[route.name] ?? route.name,
            drawerPosition: 'left',
            drawerType: 'front',
            drawerStyle: {
              backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff',
            },
          })}
        />
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}
