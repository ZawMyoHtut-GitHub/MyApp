import { router } from 'expo-router';
import { Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAppLanguage } from '@/shared/i18n/language-context';
import { translations } from '@/shared/i18n/translations';
import { styles } from './home.styles';

export default function HomeScreen() {
  const { language } = useAppLanguage();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          {translations[language].homeTitle}
        </ThemedText>
        <Pressable style={styles.scannerButton} onPress={() => router.push('/scanner')}>
          <ThemedText style={styles.scannerButtonText}>{translations[language].scannerButton}</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}
