import { useEffect, useRef } from 'react'

const reviews = [
  {
    name: "Carlos Mendoza",
    city: "Bogotá, Colombia",
    rating: 5,
    comment: "El mejor café que he probado en mi vida. Llevo 3 meses pidiendo el café de Huila y simplemente es incomparable. El aroma y el sabor son extraordinarios.",
    avatar: "CM",
  },
  {
    name: "Sofía Ramírez",
    city: "Madrid, España",
    rating: 5,
    comment: "Desde que descubrí Café Colombia no puedo tomar otro café. La calidad es impresionante y el servicio al cliente es excelente. Lo recomiendo al 100%.",
    avatar: "SR",
  },
  {
    name: "Jean Pierre Dubois",
    city: "París, Francia",
    rating: 5,
    comment: "J'ai commandé le café de Nariño et c'est absolument magnifique. La livraison était rapide et l'emballage parfait. Je commanderai encore!",
    avatar: "JP",
  },
  {
    name: "María González",
    city: "Nueva York, EEUU",
    rating: 5,
    comment: "Trabajo en una cafetería en Manhattan y nuestros clientes quedan encantados con el café colombiano. La calidad es consistente en cada pedido.",
    avatar: "MG",
  },
  {
    name: "Andrés Torres",
    city: "Medellín, Colombia",
    rating: 5,
    comment: "Soy caficultor y reconozco la calidad cuando la pruebo. Estos chicos saben lo que hacen. El proceso de selección y tostación es de primer nivel.",
    avatar: "AT",
  },
  {
    name: "Lisa Chen",
    city: "Tokio, Japón",
    rating: 5,
    comment: "We discovered Colombian coffee through this company and now we order every month. The Antioquia blend is our absolute favorite at the office.",
    avatar: "LC",
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-1 mb-3">
      {[...Array(count)].map((_, i) => (
        <svg key={i} className="w-5 h-5 text-cafe-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.reveal')
    if (!elements) return
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="bg-cafe-50 py-20 px-6" ref={sectionRef}>
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal.revealed { opacity: 1; transform: translateY(0); }
        .d1 { transition-delay: 0.05s; }
        .d2 { transition-delay: 0.15s; }
        .d3 { transition-delay: 0.25s; }
        .d4 { transition-delay: 0.35s; }
        .d5 { transition-delay: 0.45s; }
        .d6 { transition-delay: 0.55s; }
      `}</style>

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14 reveal">
          <p className="text-cafe-500 font-semibold tracking-widest uppercase text-sm mb-2">
            Testimonios
          </p>
          <h2 className="font-display text-4xl font-bold text-cafe-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Más de 5.000 clientes en todo el mundo confían en la calidad de nuestro café colombiano
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className={`reveal d${i + 1} bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-cafe-100 hover:-translate-y-1`}
            >
              <Stars count={r.rating} />
              <p className="text-gray-600 mb-6 leading-relaxed italic">
                "{r.comment}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-cafe-600 flex items-center justify-center text-cafe-100 font-bold text-sm shrink-0">
                  {r.avatar}
                </div>
                <div>
                  <p className="font-bold text-cafe-900">{r.name}</p>
                  <p className="text-sm text-gray-400">{r.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
