import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAppLanguage } from '@/shared/i18n/language-context';
import { translations } from '@/shared/i18n/translations';
import { styles } from './sample-page.styles';

export function SamplePage({ pageNumber }: { pageNumber: number }) {
  const { language } = useAppLanguage();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedText type="title" style={styles.title}>
          {translations[language].sampleTitle(pageNumber)}
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}
