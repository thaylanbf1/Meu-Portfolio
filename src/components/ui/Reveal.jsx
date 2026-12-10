import useInView from '../../hooks/useInView'

// Faz o conteúdo subir e aparecer quando entra na tela.
// `as` define a tag (ex.: 'li' dentro de listas) e `delay` (ms) cria o efeito em cascata.
const Reveal = ({ as: Tag = 'div', delay = 0, className = '', children, ...props }) => {
  const [ref, visible] = useInView()

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  )
}

export default Reveal
