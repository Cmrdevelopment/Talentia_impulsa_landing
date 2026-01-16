import React, { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    name: 'María González',
    role: 'Propietaria de Restaurante La Marea',
    location: 'Las Palmas de Gran Canaria',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    quote:
      'Llevaba meses buscando un jefe de cocina sin éxito. Talentia Impulsa me encontró al candidato perfecto en menos de una semana. Ahora mi restaurante funciona como un reloj.',
    rating: 5,
  },
  {
    name: 'Carlos Hernández',
    role: 'Director de Hotel Playa Dorada',
    location: 'Maspalomas',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    quote:
      'La temporada alta era un caos intentando cubrir todas las vacantes. Desde que trabajo con Talentia, tengo todo el personal que necesito cuando lo necesito. Una tranquilidad enorme.',
    rating: 5,
  },
  {
    name: 'Ana Martín',
    role: 'Gerente de Cafetería Central',
    location: 'Triana, Las Palmas',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    quote:
      'Lo que más valoro es que entienden el sector. No me mandan cualquier CV, solo personas que encajan con mi negocio. Han reducido mi rotación a la mitad.',
    rating: 5,
  },
  {
    name: 'Pedro Sánchez',
    role: 'Propietario de Bar Terraza Sol',
    location: 'Puerto de Mogán',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    quote:
      'Contraté a tres camareros a través de ellos y los tres siguen conmigo un año después. Eso dice mucho de la calidad de su selección.',
    rating: 5,
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonios" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-20 w-96 h-96 bg-teal-50 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-teal-100/50 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block text-teal-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Lo que dicen <span className="text-teal-600">nuestros clientes</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Empresarios del sector hostelero que ya confían en nosotros para encontrar a su equipo ideal.
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-gray-100"
            >
              <Quote className="w-12 h-12 text-teal-100 mb-6" />

              <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed mb-8 font-medium">
                "{testimonials[currentIndex].quote}"
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-14 h-14 rounded-full object-cover ring-4 ring-teal-50"
                  />
                  <div>
                    <p className="font-bold text-gray-900">{testimonials[currentIndex].name}</p>
                    <p className="text-sm text-gray-500">{testimonials[currentIndex].role}</p>
                    <p className="text-xs text-teal-600">{testimonials[currentIndex].location}</p>
                  </div>
                </div>

                <div className="flex gap-1">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-teal-50 hover:border-teal-200 hover:text-teal-600 transition-all duration-300 shadow-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-8 bg-teal-600' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-teal-50 hover:border-teal-200 hover:text-teal-600 transition-all duration-300 shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
