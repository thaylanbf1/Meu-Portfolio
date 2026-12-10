const Footer = () => {
  return (
    <footer className='relative z-10 px-6 md:px-16 py-8'>
      <p className='max-w-7xl mx-auto text-[13px] text-lilac'>
        &copy; {new Date().getFullYear()} Thaylan Fonseca. Todos os direitos reservados.
      </p>
    </footer>
  )
}

export default Footer
