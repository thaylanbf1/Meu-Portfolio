import { useState } from 'react'
import {X, Menu} from 'lucide-react'

const Navigation = ({activeSection, scrollToSection}) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuItens = [
        { id: 'home', label: 'Home' },
        { id: 'sobre', label: 'Sobre' },
        { id: 'trajetoria', label: 'Trajetória' },
        { id: 'projetos', label: 'Projetos' },
        { id: 'skills', label: 'Skills' },
        { id: 'contato', label: 'Contato' },
    ]
  return (
    <nav className='fixed top-0 w-full z-50 backdrop-blur-md bg-purple-dark/90'>
        <div className='max-w-7xl mx-auto px-6 md:px-16 py-5'>
            <div className='flex justify-between items-center'>
                <h1 className='text-2xl font-bold text-purple-brigth'>Thaylan.dev</h1>

                <div className='hidden md:flex gap-8'>
                    {menuItens.map((item) => (
                        <button key={item.id} onClick={() => scrollToSection(item.id)} className={`font-medium hover:text-purple transition-colors ${activeSection === item.id ? 'text-purple' : 'text-white'}`}>{item.label}</button>
                    ))}
                </div>

                <button className='md:hidden' aria-label='Abrir menu' onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X /> : <Menu /> }
                </button>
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
