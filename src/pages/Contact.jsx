import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

const SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const products = [
  'Cafe Especial de Huila',
  'Cafe de Origen Narino',
  'Cafe Blend Antioquia',
]

function sanitize(str) {
  return str.trim().replace(/[<>]/g, '')
}

export default function Contact() {
  const [form, setForm] = useState({
    from_name: '',
    phone: '',
    from_email: '',
    product: '',
    terms: false,
  })
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})
  const lastSent = useRef(null)

  function validate() {
    const e = {}
    if (!form.from_name.trim()) e.from_name = 'El nombre es obligatorio'
    if (!form.phone.trim()) {
      e.phone = 'El teléfono es obligatorio'
    } else if (!/^[+]?[\d\s\-()]{7,15}$/.test(form.phone)) {
      e.phone = 'Ingresa un número de teléfono válido'
    }
    if (!form.from_email.trim()) {
      e.from_email = 'El correo es obligatorio'
    } else if (!/\S+@\S+\.\S+/.test(form.from_email)) {
      e.from_email = 'El correo no es válido'
    }
    if (!form.product) e.product = 'Selecciona un producto'
    if (!form.terms) e.terms = 'Debes aceptar los términos y condiciones'
    return e
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setErrors(prev => ({ ...prev, [name]: '' }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    // Honeypot: si está lleno, es un bot
    if (honeypot) return

    // Rate limiting: mínimo 60 segundos entre envíos
    if (lastSent.current) {
      const diff = (Date.now() - lastSent.current) / 1000
      if (diff < 60) {
        setErrors({ form: `Espera ${Math.ceil(60 - diff)} segundos antes de reenviar.` })
        return
      }
    }

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('sending')

    const payload = {
      from_name:  sanitize(form.from_name),
      phone:      sanitize(form.phone),
      from_email: sanitize(form.from_email),
      product:    form.product,
      date:       new Date().toLocaleDateString('es-CO'),
    }

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, payload, PUBLIC_KEY)
      lastSent.current = Date.now()
      setStatus('success')
      setForm({ from_name: '', phone: '', from_email: '', product: '', terms: false })
    } catch (err) {
      setStatus('error')
    }
  }

  return (
    <div className="min-h-screen bg-[#fdf6ec] pt-24 pb-16 px-6">
      <div className="max-w-2xl mx-auto">

        <div className="text-center mb-10">
          <p className="text-amber-600 font-semibold tracking-widest uppercase text-sm mb-2">
            Contacto
          </p>
          <h1 className="text-4xl font-bold text-[#1a0a00] mb-3">
            Hablemos del café
          </h1>
          <p className="text-gray-500 text-lg">
            Completa el formulario y nos comunicaremos contigo a la brevedad
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">

          {status === 'success' && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 text-center">
              <p className="text-green-700 font-semibold text-lg">Mensaje enviado correctamente</p>
              <p className="text-green-600 text-sm mt-1">Nos comunicaremos contigo pronto. Gracias por contactarnos.</p>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 text-center">
              <p className="text-red-700 font-semibold">Hubo un error al enviar el mensaje</p>
              <p className="text-red-600 text-sm mt-1">Por favor intenta nuevamente o escríbenos a info@cafecolombia.co</p>
            </div>
          )}

          {errors.form && (
            <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-center">
              <p className="text-yellow-700 font-semibold">{errors.form}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>

            {/* Honeypot — invisible para humanos, visible para bots */}
            <input
              type="text"
              value={honeypot}
              onChange={e => setHoneypot(e.target.value)}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div>
              <label className="block text-sm font-semibold text-[#1a0a00] mb-2">
                Nombre completo
              </label>
              <input
                type="text"
                name="from_name"
                value={form.from_name}
                onChange={handleChange}
                placeholder="Ej: Carlos Andrés Gómez"
                autoComplete="name"
                className={`w-full px-4 py-3 rounded-xl border text-gray-700 placeholder-gray-300 outline-none transition focus:ring-2 focus:ring-amber-400 ${errors.from_name ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
              />
              {errors.from_name && <p className="text-red-500 text-xs mt-1">{errors.from_name}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1a0a00] mb-2">
                Número de teléfono
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Ej: +57 300 123 4567"
                autoComplete="tel"
                className={`w-full px-4 py-3 rounded-xl border text-gray-700 placeholder-gray-300 outline-none transition focus:ring-2 focus:ring-amber-400 ${errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1a0a00] mb-2">
                Correo electrónico
              </label>
              <input
                type="email"
                name="from_email"
                value={form.from_email}
                onChange={handleChange}
                placeholder="Ej: tucorreo@gmail.com"
                autoComplete="email"
                className={`w-full px-4 py-3 rounded-xl border text-gray-700 placeholder-gray-300 outline-none transition focus:ring-2 focus:ring-amber-400 ${errors.from_email ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
              />
              {errors.from_email && <p className="text-red-500 text-xs mt-1">{errors.from_email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1a0a00] mb-2">
                Producto de interés
              </label>
              <select
                name="product"
                value={form.product}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl border text-gray-700 outline-none transition focus:ring-2 focus:ring-amber-400 ${errors.product ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'}`}
              >
                <option value="">-- Selecciona un producto --</option>
                {products.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              {errors.product && <p className="text-red-500 text-xs mt-1">{errors.product}</p>}
            </div>

            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="terms"
                  checked={form.terms}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 accent-amber-600 shrink-0"
                />
                <span className="text-sm text-gray-600 leading-relaxed">
                  Acepto los{' '}
                  <span className="text-amber-600 font-semibold underline cursor-pointer">
                    términos y condiciones
                  </span>
                  {' '}y autorizo el tratamiento de mis datos personales según la Ley 1581 de 2012 de Colombia.
                </span>
              </label>
              {errors.terms && <p className="text-red-500 text-xs mt-2">{errors.terms}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-4 bg-amber-600 hover:bg-amber-500 disabled:bg-amber-300 text-white font-bold text-lg rounded-full transition-all duration-300"
            >
              {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
            </button>

          </form>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-amber-600 font-bold text-sm mb-1">Dirección</p>
            <p className="text-gray-500 text-xs">Calle 72 # 15-30, Bogotá D.C.</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-amber-600 font-bold text-sm mb-1">Correo</p>
            <p className="text-gray-500 text-xs">info@cafecolombia.co</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-amber-600 font-bold text-sm mb-1">Teléfono</p>
            <p className="text-gray-500 text-xs">+57 (601) 234-5678</p>
          </div>
        </div>

      </div>
    </div>
  )
}
