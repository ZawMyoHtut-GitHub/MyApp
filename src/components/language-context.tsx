import { createContext, useContext } from 'react';

export type AppLanguage = 'en' | 'my';

export const LanguageContext = createContext<{
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
}>({
  language: 'my',
  setLanguage: () => {},
});

export function useAppLanguage() {
  return useContext(LanguageContext);
}
