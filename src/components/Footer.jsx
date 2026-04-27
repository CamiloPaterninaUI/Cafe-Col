export default function Footer() {
  return (
    <footer id="nosotros" className="bg-[#1a0a00] text-white">

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-3xl">&#9749;</span>
            <span className="text-xl font-bold text-amber-400">Cafe Colombia</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Mas de 50 años llevando el mejor cafe colombiano a cada rincon del mundo.
            Calidad, tradicion y pasion en cada grano.
          </p>
        </div>

        <div>
          <h4 className="text-amber-400 font-bold text-sm uppercase tracking-widest mb-4">
            Navegacion
          </h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><a href="#inicio" className="hover:text-amber-400 transition">Inicio</a></li>
            <li><a href="#galeria" className="hover:text-amber-400 transition">Galeria</a></li>
            <li><a href="#productos" className="hover:text-amber-400 transition">Productos</a></li>
            <li><a href="#nosotros" className="hover:text-amber-400 transition">Nosotros</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-400 font-bold text-sm uppercase tracking-widest mb-4">
            Nuestros Cafes
          </h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="hover:text-amber-400 transition cursor-pointer">Cafe Especial de Huila</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Cafe de Origen Narino</li>
            <li className="hover:text-amber-400 transition cursor-pointer">Cafe Blend Antioquia</li>
          </ul>
        </div>

        <div>
          <h4 className="text-amber-400 font-bold text-sm uppercase tracking-widest mb-4">
            Contacto
          </h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li className="flex items-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Calle 72 # 15-30, Bogota D.C., Colombia</span>
            </li>
            <li className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:info@cafecolombia.co" className="hover:text-amber-400 transition">
                info@cafecolombia.co
              </a>
            </li>
            <li className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a href="tel:+576012345678" className="hover:text-amber-400 transition">
                +57 (601) 234-5678
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; 2024 Cafe Colombia S.A.S. Todos los derechos reservados.
          </p>
          <p className="text-gray-600 text-xs">
            NIT: 900.123.456-7 | Bogota, Colombia
          </p>
        </div>
      </div>

    </footer>
  )
}
