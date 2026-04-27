import { useState, useEffect } from 'react'

const images = [
  {
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&q=80',
    title: 'Cultivo en altura',
    desc: 'Nuestros granos crecen a más de 1.800 metros sobre el nivel del mar'
  },
  {
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80',
    title: 'Proceso artesanal',
    desc: 'Cada grano es seleccionado a mano por nuestros caficultores'
  },
  {
    url: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1920&q=80',
    title: 'Tostión perfecta',
    desc: 'Controlamos cada etapa del tostado para garantizar el mejor sabor'
  },
  {
    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80',
    title: 'Exportación mundial',
    desc: 'Llevamos el café colombiano a más de 30 países en el mundo'
  },
  {
    url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=1920&q=80',
    title: 'Tradición cafetera',
    desc: 'Más de 50 años de experiencia en la industria del café'
  },
]

export default function Carousel() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const prev = () => setCurrent(prev => (prev - 1 + images.length) % images.length)
  const next = () => setCurrent(prev => (prev + 1) % images.length)

  return (
    <section id="galeria" className="relative w-full h-[600px] overflow-hidden bg-black">

      {images.map((img, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${i === current ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={img.url}
            alt={img.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-center text-white px-6">
            <h2 className="text-3xl font-bold mb-2">{img.title}</h2>
            <p className="text-lg text-gray-200">{img.desc}</p>
          </div>
        </div>
      ))}

      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-amber-600 text-white p-3 rounded-full transition z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-amber-600 text-white p-3 rounded-full transition z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-3 rounded-full transition-all duration-300 ${i === current ? 'bg-amber-400 w-6' : 'bg-white/60 w-3'}`}
          />
        ))}
      </div>

    </section>
  )
}