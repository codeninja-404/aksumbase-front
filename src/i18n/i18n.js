import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslations from './translations/en.json';
import deTranslations from './translations/de.json';
import frTranslations from './translations/fr.json';
import itTranslations from './translations/it.json';
import esTranslations from './translations/es.json';
import nlTranslations from './translations/nl.json';
import svTranslations from './translations/sv.json';

const resources = {
  en: { translation: enTranslations },
  de: { translation: deTranslations },
  fr: { translation: frTranslations },
  it: { translation: itTranslations },
  es: { translation: esTranslations },
  nl: { translation: nlTranslations },
  sv: { translation: svTranslations }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: import.meta.env.MODE === 'development',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;