import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translation files
import enTranslation from '../public/locales/en/translation.json';
import zhTranslation from '../public/locales/zh/translation.json';
import frTranslation from '../public/locales/fr/translation.json';
import jaTranslation from '../public/locales/ja/translation.json';
import koTranslation from '../public/locales/ko/translation.json';
import esTranslation from '../public/locales/es/translation.json';
import hiTranslation from '../public/locales/hi/translation.json';
import arTranslation from '../public/locales/ar/translation.json';

const resources = {
  en: { translation: enTranslation },
  zh: { translation: zhTranslation },
  fr: { translation: frTranslation },
  ja: { translation: jaTranslation },
  ko: { translation: koTranslation },
  es: { translation: esTranslation },
  hi: { translation: hiTranslation },
  ar: { translation: arTranslation },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
