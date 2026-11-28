import { Pressable, Text, View } from 'react-native';

import { useAppLanguage } from '@/shared/i18n/language-context';
import { styles } from './navigation.styles';

export function LanguageSwitcher() {
  const { language, setLanguage } = useAppLanguage();

  return (
    <View style={styles.headerLanguageSwitch}>
      <View style={styles.languageSwitch}>
        {(['en', 'my'] as const).map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityLabel={option === 'en' ? 'English' : 'Myanmar'}
            accessibilityState={{ selected: language === option }}
            onPress={() => setLanguage(option)}
            style={[styles.headerLanguageOption, language === option && styles.languageOptionActive]}
          >
            <Text style={[styles.languageText, language === option && styles.languageTextActive]}>
              {option === 'en' ? 'EN' : 'MY'}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
