import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './i18n/locales/en.json'
import ar from './i18n/locales/ar.json'

const savedLanguage = typeof window !== 'undefined' ? window.localStorage.getItem('hacktivators-language') : null

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: savedLanguage === 'ar' ? 'ar' : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnNull: false,
})

export default i18n
