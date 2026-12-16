import { useState } from 'react'
import {X, Menu} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LanguageToggle from './ui/LanguageToggle'

const Navigation = ({activeSection, scrollToSection}) => {
    const { t } = useTranslation()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuItens = [
        { id: 'home', label: t('nav.home') },
        { id: 'sobre', label: t('nav.about') },
        { id: 'trajetoria', label: t('nav.timeline') },
        { id: 'projetos', label: t('nav.projects') },
        { id: 'skills', label: t('nav.skills') },
        { id: 'contato', label: t('nav.contact') },
    ]
  return (
    <nav className='fixed top-0 w-full z-50 backdrop-blur-md bg-purple-dark/90'>
        <div className='max-w-7xl mx-auto px-6 md:px-16 py-5'>
            <div className='flex justify-between items-center'>
                <h1 className='text-2xl font-bold text-purple-brigth'>Thaylan.dev</h1>

                <div className='hidden md:flex items-center gap-8'>
                    {menuItens.map((item) => (
                        <button key={item.id} onClick={() => scrollToSection(item.id)} className={`font-medium hover:text-purple transition-colors ${activeSection === item.id ? 'text-purple' : 'text-white'}`}>{item.label}</button>
                    ))}
                    <LanguageToggle />
                </div>

                <div className='md:hidden flex items-center gap-4'>
                    <LanguageToggle />
                    <button aria-label={t('nav.openMenu')} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X /> : <Menu /> }
                    </button>
                </div>
            </div>

            {isMenuOpen && (
                <div className='md:hidden mt-4 pb-4 flex flex-col gap-4'>
                    {menuItens.map((item) => (
                        <button key={item.id} onClick={() => {scrollToSection(item.id); setIsMenuOpen(false);}} className={`text-left hover:text-purple transition-colors ${activeSection === item.id ? 'text-purple' : 'text-white'}`}>
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    </nav>
  )
}

export default Navigation
