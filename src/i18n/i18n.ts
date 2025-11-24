import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocales } from 'expo-localization';

import en from './locales/en.json';
import fr from './locales/fr.json';
import tr from './locales/tr.json';

// Get the device locale
const deviceLocales = getLocales();
const deviceLanguage = deviceLocales[0]?.languageCode || 'en'; // Get language code (e.g., 'fr', 'tr')

// Initialize i18next
i18n
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            fr: { translation: fr },
            tr: { translation: tr },
        },
        lng: deviceLanguage === 'fr' ? 'fr' : deviceLanguage === 'tr' ? 'tr' : 'en',
        fallbackLng: 'en', // Fallback to English for unsupported languages
        interpolation: {
            escapeValue: false, // React already escapes values
        },
    });

export default i18n;
