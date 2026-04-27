import { useEffect, useRef } from 'react'

const products = [
  {
    id: 1,
    city: "Huila",
    name: "Café Especial de Huila",
    description: "Cultivado en las montañas del sur de Colombia a 1.800 msnm. Notas de chocolate oscuro, frutas rojas y caramelo. Tostación media perfecta para espresso y filtrado.",
    price: 28900,
    weight: "500g",
    origin: "Huila, Colombia",
    altitude: "1.800 msnm",
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80",
    badge: "Más vendido",
  },
  {
    id: 2,
    city: "Nariño",
    name: "Café de Origen Nariño",
    description: "Proveniente de los Andes nariñenses cerca del volcán Galeras. Perfil de taza complejo con notas florales, cítricos y panela. Ideal para métodos de filtración.",
    price: 32500,
    weight: "500g",
    origin: "Nariño, Colombia",
    altitude: "2.100 msnm",
    image: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=600&q=80",
    badge: "Premium",
  },
  {
    id: 3,
    city: "Antioquia",
    name: "Café Blend Antioquia",
    description: "Una mezcla cuidadosa de los mejores granos del oriente antioqueño. Cuerpo robusto, acidez balanceada y aroma intenso. Perfecto para cualquier método de preparación.",
    price: 25000,
    weight: "500g",
    origin: "Antioquia, Colombia",
    altitude: "1.600 msnm",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80",
    badge: "Favorito",
  },
]

function formatPrice(price) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(price)
}

function useScrollReveal(ref) {
  useEffect(() => {
    const elements = ref.current?.querySelectorAll('.reveal')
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
      { threshold: 0.15 }
    )
    elements.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

export default function Products() {
  const sectionRef = useRef(null)
  useScrollReveal(sectionRef)

  return (
    <section id="productos" className="bg-white py-20 px-6" ref={sectionRef}>
      <style>{`
        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        .reveal.revealed {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.25s; }
        .reveal-delay-3 { transition-delay: 0.4s; }
      `}</style>

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14 reveal">
          <p className="text-cafe-500 font-semibold tracking-widest uppercase text-sm mb-2">
            Nuestros Productos
          </p>
          <h2 className="font-display text-4xl font-bold text-cafe-900 mb-4">
            Café de Exportación
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Seleccionamos los mejores granos de tres regiones icónicas de Colombia para llevarlos al mundo
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((p, i) => (
            <div
              key={p.id}
              className={`reveal reveal-delay-${i + 1} rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col hover:-translate-y-1`}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={p.image}
                  alt={`Café de ${p.city} - ${p.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-cafe-600 text-cafe-100 text-xs font-bold px-3 py-1 rounded-full">
                  {p.badge}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <p className="text-cafe-500 text-sm font-semibold uppercase tracking-wide mb-1">
                  {p.city}
                </p>
                <h3 className="font-display text-xl font-bold text-cafe-900 mb-3">
                  {p.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-grow">
                  {p.description}
                </p>

                <div className="flex justify-between text-xs text-gray-400 mb-4 border-t border-gray-100 pt-4">
                  <span>Origen: {p.origin}</span>
                  <span>Altitud: {p.altitude}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-cafe-900">
                    {formatPrice(p.price)}
                  </span>
                  <span className="text-sm text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                    {p.weight}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
