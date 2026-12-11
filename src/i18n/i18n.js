import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import translationEN from './locales/en.json';
import translationAr from './locales/ar.json';

const resources = {
    en: {
        translation: translationEN
    }, 

    ar: {
        translation: translationAr
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        // Normalize regional codes (e.g. ar-JO -> ar) so bundled resources match.
        load: 'languageOnly',
        detection: {
            // A saved choice always wins; new visitors follow their browser language.
            order: ['localStorage', 'navigator'],
            caches: ['localStorage']
        }
    });

document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
document.documentElement.lang = i18n.language;

i18n.on('languageChanged', (lng) => {
        document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lng;
    });

export default i18n;