import { timeline, timelineTypes } from "../data/data"
import Reveal from "./ui/Reveal"
import { useTranslation } from 'react-i18next'

const Trajetoria = () => {
  const { t } = useTranslation()
  // Legenda mostra só os tipos que existem na trajetória
  const presentTypes = Object.keys(timelineTypes).filter((type) =>
    timeline.some((item) => item.type === type)
  )

  return (
    <section id='trajetoria' className='px-6 md:px-16 py-24 relative z-10'>
      <div className='max-w-7xl mx-auto w-full'>
        <Reveal>
          <h2 className='text-4xl md:text-5xl font-bold mb-3 bg-linear-to-r from-violet to-blue bg-clip-text text-transparent w-fit'>
            {t('timeline.title')}
          </h2>
          <p className='text-lg text-white/70 mb-6'>
            {t('timeline.subtitle')}
          </p>
        </Reveal>

        <Reveal as='ul' delay={100} className='flex flex-wrap gap-8 mb-8 text-sm'>
          {presentTypes.map((type) => (
            <li key={type} className='flex items-center gap-2'>
              <span className={`w-3 h-3 rounded-full ${timelineTypes[type].dot}`} />
              {t(`timeline.types.${type}`)}
            </li>
          ))}
        </Reveal>

        <div className='relative'>
          {/* Eixo: à esquerda no mobile, no centro no desktop */}
          <span
            aria-hidden='true'
            className='absolute top-0 bottom-0 left-2 md:left-1/2 md:-translate-x-1/2 w-0.5 rounded-full bg-linear-to-b from-violet to-blue'
          />

          <ol className='relative space-y-6 md:space-y-2 pl-10 md:pl-0 py-2'>
            {timeline.map((item, index) => {
              const style = timelineTypes[item.type]
              const isLeft = index % 2 === 0

              return (
                <Reveal
                  as='li'
                  delay={100}
                  key={item.id}
                  className={`relative md:w-1/2 ${isLeft ? 'md:pr-9 md:mr-auto' : 'md:pl-9 md:ml-auto'}`}
                >
                  {/* Conector até o eixo (desktop) */}
                  <span
                    aria-hidden='true'
                    className={`hidden md:block absolute top-1/2 h-0.5 w-9 ${style.line} ${isLeft ? 'right-0' : 'left-0'}`}
                  />
                  {/* Bolinha no eixo */}
                  <span
                    aria-hidden='true'
                    className={`absolute top-1/2 -translate-y-1/2 w-[18px] h-[18px] rounded-full ${style.dot} -left-[39px] ${isLeft ? 'md:left-auto md:-right-[9px]' : 'md:-left-[9px]'}`}
                  />

                  <div className={`max-w-[500px] rounded-2xl bg-violet/10 border ${style.border} px-5 py-4 ${isLeft ? 'md:ml-auto' : ''}`}>
                    <p className={`text-sm font-medium mb-1 ${style.text}`}>
                      {t(`timeline.types.${item.type}`)} · {t(`${item.i18nKey}.status`)}
                    </p>
                    <p className='text-lg font-semibold mb-0.5'>{t(`${item.i18nKey}.title`)}</p>
                    <p className='text-sm text-white/70'>{t(`${item.i18nKey}.institution`)}</p>
                    <p className='text-sm text-white/70'>{item.year}</p>
                  </div>
                </Reveal>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default Trajetoria
