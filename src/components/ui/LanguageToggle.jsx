import { useTranslation } from 'react-i18next'

const languages = ['pt', 'en']

const LanguageToggle = ({ className = '' }) => {
  const { t, i18n } = useTranslation()

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    // Só a escolha manual é salva; sem ela, vale o idioma do navegador
    try {
      localStorage.setItem('i18nextLng', lng)
    } catch {
      // localStorage bloqueado: a troca vale só para esta visita
    }
  }

  return (
    <div
      role='group'
      aria-label={t('language.label')}
      className={`flex items-center gap-1 p-1 rounded-full bg-violet/20 border border-purple/50 ${className}`}
    >
      {languages.map((lng) => {
        const active = i18n.resolvedLanguage === lng
        return (
          <button
            key={lng}
            type='button'
            lang={lng}
            title={t(`language.${lng}`)}
            aria-pressed={active}
            onClick={() => changeLanguage(lng)}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase transition-colors ${active ? 'bg-linear-to-r from-violet to-blue text-white' : 'text-white/70 hover:text-white'}`}
          >
            {lng}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageToggle
