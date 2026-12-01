import { StyleSheet } from 'react-native';

import { MaxContentWidth, Spacing } from '@/constants/theme';

export const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', flexDirection: 'row' },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: MaxContentWidth,
  },
  title: {
    textAlign: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
  },
  scannerButton: {
    backgroundColor: '#2563eb',
    borderRadius: 14,
    paddingHorizontal: 22,
    paddingVertical: 14,
  },
  scannerButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});
