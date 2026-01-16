import React from 'react'
import { PhoneCall, Search, UserCheck, Smile } from 'lucide-react'
import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    icon: PhoneCall,
    title: 'Cuéntanos qué necesitas',
    description:
      'Hablamos contigo para entender exactamente qué perfil buscas y cuándo lo necesitas.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Buscamos al candidato ideal',
    description:
      'Activamos nuestra red de contactos y base de datos para encontrar los mejores perfiles.',
  },
  {
    number: '03',
    icon: UserCheck,
    title: 'Te presentamos candidatos',
    description:
      'Te enviamos solo candidatos preseleccionados que encajan con tu negocio y cultura.',
  },
  {
    number: '04',
    icon: Smile,
    title: 'Incorporación y seguimiento',
    description:
      'Acompañamos la incorporación y hacemos seguimiento para asegurar el éxito.',
  },
]

export default function Process() {
  return (
    <section id="proceso" className="py-24 lg:py-32 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-40">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, #d1d5db 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Proceso simple
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Así de fácil es{' '}
            <span className="text-teal-600">trabajar con nosotros</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Un proceso claro y transparente. Tú te relajas, nosotros nos encargamos de todo.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-1/2 w-full h-0.5 bg-gradient-to-r from-teal-300 to-teal-100" />
              )}

              <div className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300 text-center">
                {/* Step Number */}
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-6xl font-black text-teal-100 select-none">
                  {step.number}
                </span>

                {/* Icon */}
                <div className="relative z-10 w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal-500/30">
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 mb-4">¿Listo para empezar? El primer paso es muy sencillo.</p>
          <button
            onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors group"
          >
            Contacta con nosotros
            <svg
              className="w-5 h-5 group-hover:translate-x-1 transition-transform"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
