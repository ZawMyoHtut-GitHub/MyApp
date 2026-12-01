import Constants from 'expo-constants';
import { DrawerContentScrollView, DrawerItem, type DrawerContentComponentProps } from 'expo-router/drawer';
import { SymbolView } from 'expo-symbols';
import { Image, Text, View, useColorScheme } from 'react-native';

import { useAppLanguage } from '@/shared/i18n/language-context';
import { translations } from '@/shared/i18n/translations';
import { styles } from './navigation.styles';

const groups = [
  { key: 'main', routes: ['index', 'second'] },
  { key: 'app', routes: ['settings'] },
  { key: 'samplesOne', routes: ['sample-1', 'sample-2', 'sample-3', 'sample-4', 'sample-5', 'sample-6'] },
  { key: 'samplesTwo', routes: ['sample-7', 'sample-8', 'sample-9', 'sample-10', 'sample-11', 'sample-12'] },
  { key: 'samplesThree', routes: ['sample-13', 'sample-14', 'sample-15', 'sample-16', 'sample-17'] },
] as const;

const icons = {
  home: { ios: 'house.fill', android: 'home', web: 'home' },
  page: { ios: 'doc.text', android: 'description', web: 'description' },
  settings: { ios: 'gearshape.fill', android: 'settings', web: 'settings' },
  sample: { ios: 'square.grid.2x2.fill', android: 'grid_view', web: 'grid_view' },
} as const;

export function DrawerContent(props: DrawerContentComponentProps) {
  const colorScheme = useColorScheme();
  const { language } = useAppLanguage();
  const copy = translations[language];
  const activeRoute = props.state.routes[props.state.index];
  const foreground = colorScheme === 'dark' ? '#ffffff' : '#172033';
  const muted = colorScheme === 'dark' ? '#9ca3af' : '#6b7280';

  return (
    <View style={styles.container}>
      <View style={styles.branding}>
        <Image source={require('@/assets/images/icon.png')} style={styles.logo} />
        <Text style={[styles.appName, { color: foreground }]}>Police Pension Services</Text>
      </View>

      <DrawerContentScrollView
        {...props}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {groups.map((group) => (
          <View key={group.key}>
            <View style={styles.groupHeading}>
              <View style={styles.groupAccent} />
              <Text style={styles.groupTitle}>{copy.groups[group.key]}</Text>
            </View>
            {group.routes.map((routeName) => {
              const route = props.state.routes.find((item) => item.name === routeName);
              if (!route) return null;

              const options = props.descriptors[route.key].options;
              const icon = route.name === 'index'
                ? icons.home
                : route.name === 'second'
                  ? icons.page
                  : route.name === 'settings'
                    ? icons.settings
                    : icons.sample;

              return (
                <DrawerItem
                  key={route.key}
                  label={copy.drawer[route.name] ?? route.name}
                  icon={({ color, size }) => <SymbolView name={icon} tintColor={color} size={size} />}
                  focused={activeRoute?.key === route.key}
                  activeTintColor={options.drawerActiveTintColor}
                  inactiveTintColor={options.drawerInactiveTintColor}
                  activeBackgroundColor={options.drawerActiveBackgroundColor}
                  inactiveBackgroundColor={options.drawerInactiveBackgroundColor}
                  labelStyle={[styles.drawerLabel, options.drawerLabelStyle]}
                  style={[styles.drawerButton, options.drawerItemStyle]}
                  onPress={() => props.navigation.navigate(route.name, route.params)}
                />
              );
            })}
          </View>
        ))}
      </DrawerContentScrollView>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: muted }]}>Developed by ZMH</Text>
        <Text style={[styles.footerText, { color: muted }]}>Version {Constants.expoConfig?.version ?? '1.0.0'}</Text>
      </View>
    </View>
  );
}
