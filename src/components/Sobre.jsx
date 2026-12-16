import { aboutStack, education,paragraphs } from "../data/data"
import Reveal from "./ui/Reveal"
import { useTranslation } from 'react-i18next'


const Sobre = () => {
  const { t } = useTranslation()
  return (
    <section id='sobre' className='min-h-screen flex items-center px-6 md:px-16 py-24 relative z-10'>
      <div className='max-w-7xl mx-auto w-full'>
        <Reveal as='h2' className='text-4xl md:text-5xl font-bold mb-10 bg-linear-to-r from-violet to-blue bg-clip-text text-transparent w-fit'>
          {t('about.title')}
        </Reveal>

        <div className='grid md:grid-cols-2 gap-16 md:gap-24'>
          <div className='flex flex-col justify-between gap-12'>
            <Reveal delay={100} className='space-y-5 max-w-xl'>
              {paragraphs.map((id) => (
                <p key={id} className='text-base md:text-lg text-white/80 leading-relaxed'>
                  {t(`about.paragraphs.${id}`)}
                </p>
              ))}
            </Reveal>

            <Reveal delay={200}>
              <h3 className='font-semibold mb-3'>{t('about.stackTitle')}</h3>
              <ul className='flex flex-wrap gap-2.5'>
                {aboutStack.map((tech) => (
                  <li key={tech} className='px-4 py-1.5 text-sm rounded-full bg-violet/20 border border-purple/50'>
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div>
            <Reveal as='h3' className='text-2xl md:text-3xl font-semibold mb-6'>{t('about.educationTitle')}</Reveal>

            <ol className='relative space-y-6 pl-9'>
              <span
                aria-hidden='true'
                className='absolute left-[7px] top-4 bottom-4 w-0.5 rounded-full bg-linear-to-b from-violet to-blue'
              />
              {education.map(({ id, i18nKey, year }, index) => (
                <Reveal as='li' key={id} delay={index * 150} className='relative'>
                  <span
                    aria-hidden='true'
                    className='absolute -left-9 top-5 w-4 h-4 rounded-full bg-linear-to-br from-violet to-blue'
                  />
                  <div className='rounded-2xl bg-violet/10 border border-purple/30 px-6 py-5'>
                    <p className='text-sm font-medium text-purple mb-1'>{t(`${i18nKey}.status`)}</p>
                    <p className='text-lg font-semibold mb-1'>{t(`${i18nKey}.title`)}</p>
                    <p className='text-white/70'>{t(`${i18nKey}.institution`)}</p>
                    <p className='text-sm text-white/70'>{year}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sobre
