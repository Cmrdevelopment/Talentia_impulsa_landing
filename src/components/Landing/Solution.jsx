import React from 'react'
import { X, Check } from 'lucide-react'

const painPoints = [
  'Publicar ofertas en múltiples portales',
  'Filtrar cientos de currículums',
  'Hacer entrevistas interminables',
  'Perder tiempo con candidatos no cualificados',
  'Gestionar altas rotaciones',
  'Formaciones que no dan resultado',
]

const benefits = [
  'Acceso a candidatos ya verificados',
  'Personal listo para trabajar',
  'Solo perfiles que encajan contigo',
  'Cobertura rápida de vacantes',
  'Seguimiento post-contratación',
  'Garantía de reemplazo incluida',
]

export default function Solution() {
  return (
    <section id="solucion" className="grid lg:grid-cols-2">
      <div className="bg-gray-900 text-white">
        <div className="max-w-xl mx-auto px-6 sm:px-10 py-20 lg:py-24">
          <p className="text-red-400 font-semibold text-sm uppercase tracking-wider">EL PROBLEMA</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Buscar personal es una de las tareas más{' '}
            <span className="text-red-400">frustrantes</span>
            <br />
            para cualquier empresario
          </h2>
          <p className="mt-6 text-white/70 leading-relaxed">
            Cada día que pasa sin el personal adecuado es dinero perdido, clientes insatisfechos y estrés acumulado.
          </p>

          <ul className="mt-10 space-y-4">
            {painPoints.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
                  <X className="h-4 w-4 text-red-300" />
                </span>
                <span className="text-white/85">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-teal-700 text-white">
        <div className="max-w-xl mx-auto px-6 sm:px-10 py-20 lg:py-24">
          <p className="text-white/80 font-semibold text-sm uppercase tracking-wider">LA SOLUCIÓN</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Con Talentia Impulsa{' '}
            <span className="text-teal-200">olvídate</span>
            <br />
            del problema
          </h2>
          <p className="mt-6 text-white/90 leading-relaxed">
            Nosotros hacemos todo el trabajo por ti. Tú solo nos dices qué necesitas y nosotros te lo entregamos.
          </p>

          <ul className="mt-10 space-y-4">
            {benefits.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
                  <Check className="h-4 w-4 text-teal-100" />
                </span>
                <span className="text-white">{t}</span>
              </li>
            ))}
          </ul>

          <a
            href="#contacto"
            className="mt-10 inline-flex h-12 items-center justify-center rounded-full bg-white px-10 font-semibold text-teal-700 shadow-lg hover:opacity-95"
          >
            Quiero saber más <span className="ml-2">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
