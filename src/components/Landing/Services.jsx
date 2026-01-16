import React from 'react'
import { Users, TrendingUp, Settings, Clock, Shield, Target } from 'lucide-react'
import { motion } from 'framer-motion'

const services = [
  {
    icon: Users,
    title: 'Selección de Personal',
    description:
      'Encontramos camareros, cocineros, recepcionistas y todo el personal que necesitas para tu negocio.',
    highlight: 'Especialistas en hostelería',
  },
  {
    icon: Clock,
    title: 'Cobertura Inmediata',
    description:
      'Personal disponible cuando lo necesitas. Cubrimos bajas, temporadas altas y urgencias.',
    highlight: 'En menos de 48h',
  },
  {
    icon: Target,
    title: 'Perfiles Verificados',
    description:
      'Todos los candidatos pasan por un proceso de selección riguroso. Solo te enviamos a los mejores.',
    highlight: '100% verificados',
  },
  {
    icon: TrendingUp,
    title: 'Asesoría Empresarial',
    description:
      'Te ayudamos a optimizar tu estructura de personal y reducir costes de rotación.',
    highlight: 'Ahorra hasta un 40%',
  },
  {
    icon: Settings,
    title: 'Gestión Integral',
    description:
      'Nos encargamos de todo: publicación, filtrado, entrevistas y seguimiento post-contratación.',
    highlight: 'Proceso completo',
  },
  {
    icon: Shield,
    title: 'Garantía de Reemplazo',
    description:
      'Si el candidato no funciona en los primeros días, te buscamos otro sin coste adicional.',
    highlight: 'Sin riesgo',
  },
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-teal-50 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-50 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2" />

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
            Nuestros servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Cómo ayudamos a <span className="text-teal-600">tu negocio</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Todo lo que necesitas para tener el equipo perfecto, sin complicaciones ni pérdidas de tiempo.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-teal-100 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Highlight Badge */}
              <span className="absolute top-6 right-6 text-xs font-semibold text-teal-600 bg-teal-50 px-3 py-1 rounded-full">
                {service.highlight}
              </span>

              {/* Icon */}
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-teal-500/20 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>

              {/* Hover Effect Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-teal-400 rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
