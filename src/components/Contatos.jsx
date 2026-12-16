import { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { toast } from 'sonner'
import { Send, Loader } from 'lucide-react'
import Reveal from './ui/Reveal'
import { useTranslation } from 'react-i18next'

const EMAIL = 'thaylanfonseca12@gmail.com'
const COOLDOWN_MS = 30 * 1000
const COOLDOWN_KEY = 'contact-last-sent'
const MESSAGE_MAX = 2000
// Regex simples: algo@algo.algo, sem espaços. Não valida tudo, só barra lixo óbvio.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// Site Key do reCAPTCHA (pública). A Secret Key NUNCA entra no front-end.
const RECAPTCHA_SITE_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY

const channels = [
  { labelKey: 'contact.channels.email', value: EMAIL, href: `mailto:${EMAIL}` },
  { labelKey: 'contact.channels.linkedin', valueKey: 'contact.channels.linkedinValue', href: 'https://www.linkedin.com/in/thaylanbf1', external: true },
  { labelKey: 'contact.channels.github', value: 'github.com/thaylanbf1', href: 'https://github.com/thaylanbf1', external: true },
]

const fields = [
  { id: 'from_name', type: 'text', maxLength: 80 },
  { id: 'from_email', type: 'email', maxLength: 120 },
  { id: 'subject', type: 'text', maxLength: 120 },
]

const cardClass = 'rounded-2xl bg-white/5 border border-violet-soft/35'

const inputClass =
  'w-full bg-purple-dark border border-violet-soft/35 rounded-[10px] px-4 py-3 text-[15px] text-white placeholder-[#9A86B4] focus:outline-none focus:border-purple transition-colors'

// Validação básica no cliente. O `required` do HTML aceita só espaços e o
// `maxlength` some se alguém editar o DOM, então conferimos de novo aqui.
const validate = (form, t) => {
  const value = (name) => form[name].value.trim()

  for (const { id, maxLength } of fields) {
    const field = t(`contact.form.fields.${id}.label`)
    if (!value(id)) return t('contact.validation.required', { field })
    if (value(id).length > maxLength) return t('contact.validation.maxLength', { field, max: maxLength })
  }
  if (!EMAIL_REGEX.test(value('from_email'))) return t('contact.validation.invalidEmail')
  if (!value('message')) return t('contact.validation.messageRequired')
  if (value('message').length > MESSAGE_MAX) return t('contact.validation.messageMaxLength', { max: MESSAGE_MAX })
  return null
}

const Contatos = () => {
  const { t } = useTranslation()
  const formRef = useRef(null)
  const captchaRef = useRef(null) // div onde o Google desenha o checkbox
  const widgetIdRef = useRef(null) // id do widget, usado em getResponse/reset
  const sendingRef = useRef(false) // trava síncrona contra duplo clique
  const [sending, setSending] = useState(false)

  // Renderiza o reCAPTCHA quando o script do Google (carregado no index.html) estiver pronto.
  // O script é async, então pode chegar antes ou depois do React: tentamos até ele existir.
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return
    let timer

    const renderCaptcha = () => {
      const { grecaptcha } = window
      if (!grecaptcha?.render) {
        timer = setTimeout(renderCaptcha, 300)
        return
      }
      grecaptcha.ready(() => {
        // Evita renderizar duas vezes no mesmo elemento (o StrictMode roda o efeito 2x em dev)
        if (widgetIdRef.current !== null || !captchaRef.current) return
        widgetIdRef.current = grecaptcha.render(captchaRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          theme: 'dark',
        })
      })
    }

    renderCaptcha()
    return () => clearTimeout(timer)
  }, [])

  // O token do reCAPTCHA é de uso único: depois de cada tentativa, desmarca a caixa
  const resetCaptcha = () => {
    if (widgetIdRef.current !== null) window.grecaptcha?.reset(widgetIdRef.current)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    // Se já está enviando, ignora (o `disabled` do botão só vale após o próximo render)
    if (sendingRef.current) return
    const form = formRef.current

    // Honeypot: bots preenchem o campo escondido; finge sucesso sem enviar
    if (form.website.value) {
      toast.success(t('contact.toast.success'))
      form.reset()
      return
    }

    const wait = COOLDOWN_MS - (Date.now() - Number(localStorage.getItem(COOLDOWN_KEY) || 0))
    if (wait > 0) {
      toast.error(t('contact.toast.cooldown', { seconds: Math.ceil(wait / 1000) }))
      return
    }

    const error = validate(form, t)
    if (error) {
      toast.error(error)
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey || !RECAPTCHA_SITE_KEY || widgetIdRef.current === null) {
      toast.error(t('contact.toast.unavailable'))
      return
    }

    // Sem o checkbox marcado, não há token: nem tenta enviar
    if (!window.grecaptcha.getResponse(widgetIdRef.current)) {
      toast.error(t('contact.toast.captcha'))
      return
    }

    sendingRef.current = true
    setSending(true)
    try {
      // sendForm envia todos os campos com `name` do form, inclusive o
      // <textarea name="g-recaptcha-response"> que o widget injeta: o EmailJS
      // usa esse token para validar o captcha com a Secret Key no servidor.
      await emailjs.sendForm(serviceId, templateId, form, { publicKey })
      localStorage.setItem(COOLDOWN_KEY, String(Date.now()))
      form.reset()
      toast.success(t('contact.toast.success'))
    } catch (err) {
      // Loga só status/texto, nunca as chaves
      console.error('Erro ao enviar e-mail:', err?.status, err?.text)
      toast.error(t('contact.toast.error'))
    } finally {
      resetCaptcha()
      sendingRef.current = false
      setSending(false)
    }
  }

  return (
    <section id='contato' className='min-h-screen flex items-center px-6 md:px-16 py-24 relative z-10'>
      <div className='max-w-7xl mx-auto w-full'>
        <Reveal>
          <h2 className='text-4xl md:text-5xl font-bold leading-[1.15] bg-linear-to-r from-violet to-blue bg-clip-text text-transparent w-fit'>
            {t('contact.title')}
          </h2>
          <p className='mt-2 text-lg text-lilac'>
            {t('contact.subtitle')}
          </p>
        </Reveal>

        <div className='mt-10 grid md:grid-cols-[minmax(0,464px)_1fr] gap-8 lg:gap-12 items-start'>
          {/* Canais */}
          <ul className='flex flex-col gap-4'>
            {channels.map(({ labelKey, value, valueKey, href, external }, index) => (
              <Reveal as='li' key={href} delay={index * 100}>
                <a
                  href={href}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className={`${cardClass} p-6 flex flex-col gap-1 hover:border-purple transition-colors`}
                >
                  <span className='text-[13px] font-medium text-[#A78BFA]'>{t(labelKey)}</span>
                  <span className='text-[17px] font-semibold break-all'>{valueKey ? t(valueKey) : value}</span>
                </a>
              </Reveal>
            ))}
          </ul>

          {/* Formulário */}
          <Reveal delay={150}>
            {/* noValidate: desliga o balão nativo do navegador para a validação em JS (validate) mostrar os toasts */}
            <form ref={formRef} onSubmit={handleSubmit} noValidate className={`${cardClass} p-6 flex flex-col gap-[18px]`}>
              {fields.map(({ id, ...props }) => (
                <div key={id} className='flex flex-col gap-1.5'>
                  <label htmlFor={id} className='text-sm font-semibold'>{t(`contact.form.fields.${id}.label`)}</label>
                  <input id={id} name={id} required placeholder={t(`contact.form.fields.${id}.placeholder`)} className={`${inputClass} h-12`} {...props} />
                </div>
              ))}
  
              <div className='flex flex-col gap-1.5'>
                <label htmlFor='message' className='text-sm font-semibold'>{t('contact.form.fields.message.label')}</label>
                <textarea
                  id='message'
                  name='message'
                  placeholder={t('contact.form.fields.message.placeholder')}
                  required
                  maxLength={MESSAGE_MAX}
                  className={`${inputClass} h-32 resize-none`}
                />
              </div>

              {/* Honeypot: jogado para fora da tela via CSS (não display:none, que alguns bots
                  detectam e pulam). Pessoas não veem nem alcançam com Tab; bots preenchem. */}
              <input
                type='text'
                name='website'
                tabIndex={-1}
                autoComplete='off'
                aria-hidden='true'
                className='absolute -left-[9999px] w-px h-px overflow-hidden opacity-0'
              />

              {/* reCAPTCHA v2 ("Não sou um robô"), renderizado pelo useEffect acima */}
              <div ref={captchaRef} className='g-recaptcha' data-sitekey={RECAPTCHA_SITE_KEY} />

              <button
                type='submit'
                disabled={sending}
                className='self-start px-7 py-3.5 rounded-full bg-linear-to-r from-violet to-blue font-semibold flex items-center gap-2 hover:scale-105 transition-transform disabled:opacity-60 disabled:hover:scale-100'
              >
                {sending ? <Loader className='w-5 h-5 animate-spin' /> : <Send className='w-5 h-5' />}
                {sending ? t('contact.form.sending') : t('contact.form.submit')}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contatos
