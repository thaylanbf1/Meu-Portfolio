import { Github, Linkedin, Mail, Download } from 'lucide-react'
import thayImg from '../assets/thay.jpg'
import curriculo from '../assets/CV_ThaylanFonseca.pdf'
import Reveal from './ui/Reveal'
import { useTranslation } from 'react-i18next'

const socialLinks = [
  { href: 'https://github.com/thaylanbf1', label: 'GitHub', icon: <Github className='w-6 h-6' /> },
  { href: 'https://www.linkedin.com/in/thaylanbf1', label: 'LinkedIn', icon: <Linkedin className='w-6 h-6' /> },
  { href: 'mailto:thaylanfonseca12@gmail.com', labelKey: 'hero.email', icon: <Mail className='w-6 h-6' /> },
]

const Hero = () => {
  const { t } = useTranslation()
  return (
    <section id='home' className='min-h-screen relative flex items-center overflow-hidden pt-28 pb-16 md:py-0'>
      {/* Curva em gradiente com a foto (desktop) */}
      <div
        aria-hidden='true'
        className='hidden md:flex absolute inset-y-0 -left-[8%] w-[42%] rounded-r-[50%] bg-linear-to-r from-violet to-blue items-center justify-center pl-[8%]'
      >
        <div className='w-56 h-56 lg:w-72 lg:h-72 rounded-full overflow-hidden ring-8 ring-white/15 shadow-2xl'>
          <img src={thayImg} alt='' className='w-full h-full object-cover' />
        </div>
      </div>

      <div className='relative z-10 w-full px-6 md:pl-[43%] md:pr-16'>
        {/* Foto (mobile) */}
        <div className='md:hidden mb-8 w-32 h-32 rounded-full bg-linear-to-r from-violet to-blue p-1'>
          <img src={thayImg} alt={t('hero.photoAlt')} className='w-full h-full rounded-full object-cover' />
        </div>

        <Reveal as='p' className='text-3xl md:text-4xl text-white mb-2'>{t('hero.greeting')}</Reveal>

        <Reveal as='h1' delay={100} className='text-5xl md:text-6xl lg:text-7xl font-bold mb-7 pb-2 bg-linear-to-r from-violet to-blue bg-clip-text text-transparent w-fit'>
          Thaylan Fonseca
        </Reveal>

        <Reveal as='p' delay={200} className='text-lg md:text-xl text-white/80 leading-relaxed max-w-xl mb-10'>
          {t('hero.description')}
        </Reveal>

        <Reveal delay={300} className='flex flex-wrap gap-5 mb-10'>
          <a
            href='#projetos'
            className='px-7 py-3 rounded-full font-semibold bg-linear-to-r from-violet to-blue hover:scale-105 transition-transform'
          >
            {t('hero.viewProjects')}
          </a>
          <a
            href={curriculo}
            download='CV_ThaylanFonseca.pdf'
            className='inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold border border-purple hover:bg-purple/10 transition-colors'
          >
            <Download className='w-4 h-4' />
            {t('hero.downloadCv')}
          </a>
        </Reveal>

        <Reveal delay={400} className='flex gap-6'>
          {socialLinks.map(({ href, label, labelKey, icon }) => (
            <a
              key={href}
              href={href}
              aria-label={labelKey ? t(labelKey) : label}
              title={labelKey ? t(labelKey) : label}
              target='_blank'
              rel='noopener noreferrer'
              className='text-white/70 hover:text-purple transition-colors'
            >
              {icon}
            </a>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
