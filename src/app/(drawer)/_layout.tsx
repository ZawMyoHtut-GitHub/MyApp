import { Drawer } from 'expo-router/drawer';
import { useColorScheme } from 'react-native';

import { DrawerContent } from '@/features/navigation/DrawerContent';
import { LanguageSwitcher } from '@/features/navigation/LanguageSwitcher';
import { useAppLanguage } from '@/shared/i18n/language-context';
import { translations } from '@/shared/i18n/translations';

const routes = [
  'index', 'second', 'settings',
  'sample-1', 'sample-2', 'sample-3', 'sample-4', 'sample-5', 'sample-6',
  'sample-7', 'sample-8', 'sample-9', 'sample-10', 'sample-11', 'sample-12',
  'sample-13', 'sample-14', 'sample-15', 'sample-16', 'sample-17',
] as const;

export default function DrawerLayout() {
  const colorScheme = useColorScheme();
  const { language } = useAppLanguage();
  const copy = translations[language];

  return (
    <Drawer
      screenOptions={({ route }) => ({
        headerShown: true,
        title: copy.drawer[route.name] ?? route.name,
        headerRight: () => <LanguageSwitcher />,
        drawerLabel: copy.drawer[route.name] ?? route.name,
        drawerPosition: 'left',
        drawerType: 'front',
        drawerActiveTintColor: '#2563eb',
        drawerActiveBackgroundColor: colorScheme === 'dark' ? '#172554' : '#eff6ff',
        drawerInactiveTintColor: colorScheme === 'dark' ? '#cbd5e1' : '#475569',
        drawerStyle: { backgroundColor: colorScheme === 'dark' ? '#000000' : '#ffffff' },
      })}
      drawerContent={(props) => <DrawerContent {...props} />}
    >
      {routes.map((route) => <Drawer.Screen key={route} name={route} />)}
    </Drawer>
  );
}
