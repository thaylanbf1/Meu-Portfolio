import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { toast } from 'sonner'
import { Send, Loader } from 'lucide-react'
import Reveal from './ui/Reveal'

const EMAIL = 'thaylanfonseca12@gmail.com'
const COOLDOWN_MS = 30 * 1000
const COOLDOWN_KEY = 'contact-last-sent'

const channels = [
  { label: 'E-mail', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', value: 'Ver meu perfil', href: 'https://www.linkedin.com/in/thaylanbf1', external: true },
  { label: 'GitHub', value: 'github.com/thaylanbf1', href: 'https://github.com/thaylanbf1', external: true },
]

const fields = [
  { id: 'from_name', label: 'Nome', type: 'text', placeholder: 'Seu nome', maxLength: 80 },
  { id: 'from_email', label: 'E-mail', type: 'email', placeholder: 'voce@exemplo.com', maxLength: 120 },
  { id: 'subject', label: 'Assunto', type: 'text', placeholder: 'Assunto da mensagem', maxLength: 120 },
]

const cardClass = 'rounded-2xl bg-white/5 border border-violet-soft/35'

const inputClass =
  'w-full bg-purple-dark border border-violet-soft/35 rounded-[10px] px-4 py-3 text-[15px] text-white placeholder-[#9A86B4] focus:outline-none focus:border-purple transition-colors'

const Contatos = () => {
  const formRef = useRef(null)
  const [sending, setSending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = formRef.current

    // Honeypot: bots preenchem o campo escondido; finge sucesso sem enviar
    if (form.website.value) {
      toast.success('Mensagem enviada! Responderei em breve.')
      return
    }

    const wait = COOLDOWN_MS - (Date.now() - Number(localStorage.getItem(COOLDOWN_KEY) || 0))
    if (wait > 0) {
      toast.error(`Aguarde ${Math.ceil(wait / 1000)}s para enviar outra mensagem.`)
      return
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    if (!serviceId || !templateId || !publicKey) {
      toast.error('Envio indisponível no momento. Use o e-mail ao lado.')
      return
    }

    setSending(true)
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey })
      localStorage.setItem(COOLDOWN_KEY, String(Date.now()))
      form.reset()
      toast.success('Mensagem enviada! Responderei em breve.')
    } catch (err) {
      console.error('Erro ao enviar e-mail:', err)
      toast.error('Não foi possível enviar. Tente novamente ou use o e-mail ao lado.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section id='contato' className='min-h-screen flex items-center px-6 md:px-16 py-24 relative z-10'>
      <div className='max-w-7xl mx-auto w-full'>
        <Reveal>
          <h2 className='text-4xl md:text-5xl font-bold leading-[1.15] bg-linear-to-r from-violet to-blue bg-clip-text text-transparent w-fit'>
            Vamos conversar?
          </h2>
          <p className='mt-2 text-lg text-lilac'>
            Estou aberto a oportunidades de estágio e vaga júnior, projetos e novas ideias.
          </p>
        </Reveal>

        <div className='mt-10 grid md:grid-cols-[minmax(0,464px)_1fr] gap-8 lg:gap-12 items-start'>
          {/* Canais */}
          <ul className='flex flex-col gap-4'>
            {channels.map(({ label, value, href, external }, index) => (
              <Reveal as='li' key={label} delay={index * 100}>
                <a
                  href={href}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className={`${cardClass} p-6 flex flex-col gap-1 hover:border-purple transition-colors`}
                >
                  <span className='text-[13px] font-medium text-[#A78BFA]'>{label}</span>
                  <span className='text-[17px] font-semibold break-all'>{value}</span>
                </a>
              </Reveal>
            ))}
          </ul>

          {/* Formulário */}
          <Reveal delay={150}>
            <form ref={formRef} onSubmit={handleSubmit} className={`${cardClass} p-6 flex flex-col gap-[18px]`}>
              {fields.map(({ id, label, ...props }) => (
                <div key={id} className='flex flex-col gap-1.5'>
                  <label htmlFor={id} className='text-sm font-semibold'>{label}</label>
                  <input id={id} name={id} required className={`${inputClass} h-12`} {...props} />
                </div>
              ))}
  
              <div className='flex flex-col gap-1.5'>
                <label htmlFor='message' className='text-sm font-semibold'>Mensagem</label>
                <textarea
                  id='message'
                  name='message'
                  placeholder='Escreva sua mensagem'
                  required
                  maxLength={1000}
                  className={`${inputClass} h-32 resize-none`}
                />
              </div>
  
              {/* Honeypot: invisível para pessoas */}
              <input type='text' name='website' tabIndex={-1} autoComplete='off' aria-hidden='true' className='hidden' />
  
              <button
                type='submit'
                disabled={sending}
                className='self-start px-7 py-3.5 rounded-full bg-linear-to-r from-violet to-blue font-semibold flex items-center gap-2 hover:scale-105 transition-transform disabled:opacity-60 disabled:hover:scale-100'
              >
                {sending ? <Loader className='w-5 h-5 animate-spin' /> : <Send className='w-5 h-5' />}
                {sending ? 'Enviando...' : 'Enviar mensagem'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Contatos
