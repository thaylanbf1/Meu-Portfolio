import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import languageDetector from 'i18next-browser-languagedetector'
import en from './locales/en/translation.json'
import pt from './locales/pt/translation.json'

// Mantém o <html lang> em sincronia com o idioma exibido
i18n.on('languageChanged', () => {
    document.documentElement.lang = i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR'
})

i18n
    .use(languageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            pt: { translation: pt },
        },
        supportedLngs: ['en', 'pt'],
        fallbackLng: 'pt',
        load: 'languageOnly',
        detection: {
            // Primeiro a escolha feita no toggle, depois o idioma do navegador
            order: ['localStorage', 'navigator'],
            caches: [],
        },
        interpolation: {
            escapeValue: false,
        },
    })

export default i18n
