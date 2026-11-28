import { LanguageContext, type AppLanguage } from '@/components/language-context';
import Constants from 'expo-constants';
import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import {
  Drawer,
  DrawerContentScrollView,
  DrawerItem,
  type DrawerContentComponentProps,
} from 'expo-router/drawer';
import * as SplashScreen from 'expo-splash-screen';
import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const drawerLabels: Record<string, Record<AppLanguage, string>> = {
  index: { en: 'Home', my: 'ပင်မ' },
  second: { en: 'Page 2', my: 'ဒုတိယ' },
  settings: { en: 'Settings', my: 'ဆက်တင်' },
  'sample-1': { en: '1', my: '၁' }, 'sample-2': { en: '2', my: '၂' },
  'sample-3': { en: '3', my: '၃' }, 'sample-4': { en: '4', my: '၄' },
  'sample-5': { en: '5', my: '၅' }, 'sample-6': { en: '6', my: '၆' },
  'sample-7': { en: '7', my: '၇' }, 'sample-8': { en: '8', my: '၈' },
  'sample-9': { en: '9', my: '၉' }, 'sample-10': { en: '10', my: '၁၀' },
  'sample-11': { en: '11', my: '၁၁' }, 'sample-12': { en: '12', my: '၁၂' },
  'sample-13': { en: '13', my: '၁၃' }, 'sample-14': { en: '14', my: '၁၄' },
  'sample-15': { en: '15', my: '၁၅' }, 'sample-16': { en: '16', my: '၁၆' },
  'sample-17': { en: '17', my: '၁၇' },
};

const drawerGroups = [
  { title: { en: 'MAIN', my: 'အဓိက' }, routes: ['index', 'second'] },
  { title: { en: 'APP', my: 'အက်ပ်' }, routes: ['settings'] },
  { title: { en: 'SAMPLES · 1–6', my: 'နမူနာ · ၁–၆' }, routes: ['sample-1', 'sample-2', 'sample-3', 'sample-4', 'sample-5', 'sample-6'] },
  { title: { en: 'SAMPLES · 7–12', my: 'နမူနာ · ၇–၁၂' }, routes: ['sample-7', 'sample-8', 'sample-9', 'sample-10', 'sample-11', 'sample-12'] },
  { title: { en: 'SAMPLES · 13–17', my: 'နမူနာ · ၁၃–၁၇' }, routes: ['sample-13', 'sample-14', 'sample-15', 'sample-16', 'sample-17'] },
];

const drawerIcons = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  page: { ios: 'doc.text', android: 'description', web: 'description' },
  settings: { ios: 'gearshape.fill', android: 'settings', web: 'settings' },
  sample: { ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' },
} as const;

function DrawerMenu({ state, descriptors, navigation, language }: DrawerContentComponentProps & { language: AppLanguage }) {
  const activeRoute = state.routes[state.index];

  return (
    <>
      {drawerGroups.map((group) => (
        <View key={group.title.en}>
          <View style={styles.groupHeading}>
            <View style={styles.groupAccent} />
            <Text style={styles.groupTitle}>{group.title[language]}</Text>
          </View>
          {group.routes.map((routeName) => {
            const route = state.routes.find((item) => item.name === routeName);
            if (!route) return null;

            const options = descriptors[route.key].options;
            const icon = route.name === 'index'
              ? drawerIcons.home
              : route.name === 'second'
                ? drawerIcons.page
                : route.name === 'settings'
                  ? drawerIcons.settings
                  : drawerIcons.sample;
            return (
              <DrawerItem
                key={route.key}
                label={drawerLabels[route.name]?.[language] ?? route.name}
                icon={({ color, size }) => (
                  <SymbolView name={icon} tintColor={color} size={size} />
                )}
                focused={activeRoute?.key === route.key}
                activeTintColor={options.drawerActiveTintColor}
                inactiveTintColor={options.drawerInactiveTintColor}
                activeBackgroundColor={options.drawerActiveBackgroundColor}
                inactiveBackgroundColor={options.drawerInactiveBackgroundColor}
                labelStyle={[styles.drawerLabel, options.drawerLabelStyle]}
                style={[styles.drawerButton, options.drawerItemStyle]}
                onPress={() => navigation.navigate(route.name, route.params)}
              />
            );
          })}
        </View>
      ))}
    </>
  );
}

function DrawerBranding({ colorScheme }: { colorScheme: 'light' | 'dark' | null | undefined }) {
  const foreground = colorScheme === 'dark' ? '#ffffff' : '#172033';

  return (
    <View style={styles.branding}>
      <Image source={require('@/assets/images/icon.png')} style={styles.logo} />
      <Text style={[styles.appName, { color: foreground }]}>MyApp</Text>
    </View>
  );
}

function DrawerFooter({ colorScheme, language, setLanguage }: {
  colorScheme: 'light' | 'dark' | null | undefined;
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
}) {
  const muted = colorScheme === 'dark' ? '#9ca3af' : '#6b7280';

  return (
    <View style={styles.footer}>
      <View style={styles.languageSwitch}>
        {(['en', 'my'] as const).map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: language === option }}
            onPress={() => setLanguage(option)}
            style={[styles.languageOption, language === option && styles.languageOptionActive]}
          >
            <Text style={[styles.languageText, language === option && styles.languageTextActive]}>
              {option === 'en' ? 'EN' : 'မြန်မာ'}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={[styles.footerText, { color: muted }]}>Developed by ZMH</Text>
      <Text style={[styles.footerText, { color: muted }]}>Version {Constants.expoConfig?.version ?? '1.0.0'}</Text>
    </View>
  );
}

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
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

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <LanguageContext.Provider value={{ language, setLanguage }}>
        <Drawer
          screenOptions={({ route }) => ({
            headerShown: true,
            title: drawerLabels[route.name]?.[language] ?? route.name,
            drawerLabel: drawerLabels[route.name]?.[language] ?? route.name,
            drawerPosition: 'left',
            drawerType: 'front',
            drawerActiveTintColor: '#2563eb',
            drawerActiveBackgroundColor: colorScheme === 'dark' ? '#172554' : '#eff6ff',
            drawerInactiveTintColor: colorScheme === 'dark' ? '#cbd5e1' : '#475569',
            drawerStyle: {
              backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff',
            },
          })}
          drawerContent={(props) => (
            <View style={styles.drawerContent}>
              <DrawerBranding colorScheme={colorScheme} />
              <DrawerContentScrollView
                {...props}
                style={styles.drawerItems}
                contentContainerStyle={styles.drawerItemsContent}
              >
                <DrawerMenu {...props} language={language} />
              </DrawerContentScrollView>
              <DrawerFooter colorScheme={colorScheme} language={language} setLanguage={setLanguage} />
            </View>
          )}
        >
          <Drawer.Screen name="index" />
          <Drawer.Screen name="second" />
          <Drawer.Screen name="settings" />
          <Drawer.Screen name="sample-1" />
          <Drawer.Screen name="sample-2" />
          <Drawer.Screen name="sample-3" />
          <Drawer.Screen name="sample-4" />
          <Drawer.Screen name="sample-5" />
          <Drawer.Screen name="sample-6" />
          <Drawer.Screen name="sample-7" />
          <Drawer.Screen name="sample-8" />
          <Drawer.Screen name="sample-9" />
          <Drawer.Screen name="sample-10" />
          <Drawer.Screen name="sample-11" />
          <Drawer.Screen name="sample-12" />
          <Drawer.Screen name="sample-13" />
          <Drawer.Screen name="sample-14" />
          <Drawer.Screen name="sample-15" />
          <Drawer.Screen name="sample-16" />
          <Drawer.Screen name="sample-17" />
        </Drawer>
        </LanguageContext.Provider>
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  drawerItems: { flex: 1 },
  drawerItemsContent: {
    paddingTop: 0,
  },
  groupHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 1,
    marginBottom: 4,
    marginHorizontal: 5,
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 9,
    backgroundColor: '#64748b12',
  },
  groupAccent: {
    width: 3,
    height: 15,
    marginRight: 9,
    borderRadius: 2,
    backgroundColor: '#3b82f6',
  },
  groupTitle: {
    marginLeft: 1,
    fontSize: 11,
    fontWeight: '700',
    color: '#8b93a1',
    letterSpacing: 0.3,
  },
  drawerButton: {
    marginHorizontal: 20,
    marginVertical: 3,
    borderRadius: 12,
  },
  drawerLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  branding: {
    minHeight: 112,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 12,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#9ca3af55',
    gap: 4,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
  },
  languageSwitch: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 12,
    backgroundColor: '#64748b18',
    marginBottom: 7,
  },
  languageOption: {
    minWidth: 64,
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 9,
  },
  languageOptionActive: {
    backgroundColor: '#2563eb',
  },
  languageText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  languageTextActive: {
    color: '#ffffff',
  },
});
