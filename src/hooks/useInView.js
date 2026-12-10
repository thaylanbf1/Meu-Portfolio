import { useEffect, useRef, useState } from 'react'

// Retorna [ref, visible]: visible vira true quando o elemento entra na tela (uma vez só)
const useInView = ({ threshold = 0.15, rootMargin = '0px 0px -10% 0px' } = {}) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect() // anima só uma vez
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, visible]
}

export default useInView
