import type { AppLanguage } from './language-context';

const burmeseNumbers = (value: number) =>
  String(value).replace(/\d/g, (digit) => '၀၁၂၃၄၅၆၇၈၉'[Number(digit)]);

const sampleLabels = (language: AppLanguage) =>
  Object.fromEntries(
    Array.from({ length: 17 }, (_, index) => [
      `sample-${index + 1}`,
      language === 'en' ? String(index + 1) : burmeseNumbers(index + 1),
    ]),
  );

export const translations: Record<AppLanguage, {
  drawer: Record<string, string>;
  groups: { main: string; app: string; samplesOne: string; samplesTwo: string; samplesThree: string };
  homeTitle: string;
  secondTitle: string;
  settingsTitle: string;
  sampleTitle: (pageNumber: number) => string;
  scannerButton: string;
}> = {
  en: {
    drawer: { index: 'Home', second: 'Page 2', settings: 'Settings', ...sampleLabels('en') },
    groups: {
      main: 'MAIN',
      app: 'APP',
      samplesOne: 'SAMPLES · 1–6',
      samplesTwo: 'SAMPLES · 7–12',
      samplesThree: 'SAMPLES · 13–17',
    },
    homeTitle: 'Welcome',
    secondTitle: 'Second page',
    settingsTitle: 'Settings',
    sampleTitle: (pageNumber) => `Sample page ${pageNumber}`,
    scannerButton: 'Scan a document',
  },
  my: {
    drawer: { index: 'ပင်မ', second: 'ဒုတိယ', settings: 'ဆက်တင်', ...sampleLabels('my') },
    groups: {
      main: 'အဓိက',
      app: 'အက်ပ်',
      samplesOne: 'နမူနာ · ၁–၆',
      samplesTwo: 'နမူနာ · ၇–၁၂',
      samplesThree: 'နမူနာ · ၁၃–၁၇',
    },
    homeTitle: 'မင်္ဂလာပါ',
    secondTitle: 'ဒုတိယစာမျက်နှာ',
    settingsTitle: 'ဆက်တင်',
    sampleTitle: (pageNumber) => `စမ်းသပ်စာမျက်နှာ ${burmeseNumbers(pageNumber)}`,
    scannerButton: 'စာရွက်စာတမ်းစကင်ဖတ်ရန်',
  },
};
