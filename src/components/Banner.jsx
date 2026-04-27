import { useEffect, useRef } from 'react'

export default function Banner() {
  const sectionRef = useRef(null)

  useEffect(() => {
    // Parallax
    const handleScroll = () => {
      if (sectionRef.current) {
        sectionRef.current.style.backgroundPositionY = `${window.scrollY * 0.4}px`
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    // Animaciones de entrada con JS puro (no depende de Tailwind config)
    const elements = sectionRef.current?.querySelectorAll('.banner-anim')
    elements?.forEach((el, i) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(24px)'
      el.style.transition = `opacity 0.7s ease, transform 0.7s ease`
      el.style.transitionDelay = `${0.1 + i * 0.2}s`
      setTimeout(() => {
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 50)
    })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative w-full h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1920&q=80')",
      }}
    >
      <div className="absolute inset-0" style={{ background: 'rgba(15, 5, 0, 0.72)' }} />

      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <p className="banner-anim text-amber-300 text-lg font-semibold tracking-widest uppercase mb-4">
          Directo desde los Andes Colombianos
        </p>
        <h1 className="banner-anim text-5xl md:text-7xl font-bold mb-6 leading-tight">
          El Mejor Café de Colombia
        </h1>
        <p className="banner-anim text-gray-200 text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
          Exportamos café de altura cultivado en las mejores regiones cafeteras
          de Colombia. Sabor, aroma y tradición en cada taza.
        </p>
        <div className="banner-anim flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#productos"
            className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105"
          >
            Ver Productos
          </a>
          <a
            href="#nosotros"
            className="border-2 border-white hover:border-amber-400 hover:text-amber-300 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105"
          >
            Conoce nuestra historia
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce opacity-70">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
