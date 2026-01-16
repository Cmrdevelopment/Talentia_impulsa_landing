import React from 'react'
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
]

const footerLinks = [
  {
    title: 'Servicios',
    links: [
      { name: 'Selección de Personal', href: '#servicios' },
      { name: 'Asesoría Empresarial', href: '#servicios' },
      { name: 'Cobertura Inmediata', href: '#servicios' },
      { name: 'Gestión Integral', href: '#servicios' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { name: 'Sobre Nosotros', href: '#' },
      { name: 'Cómo Trabajamos', href: '#proceso' },
      { name: 'Testimonios', href: '#testimonios' },
      { name: 'Contacto', href: '#contacto' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { name: 'Aviso Legal', href: '#' },
      { name: 'Política de Privacidad', href: '#' },
      { name: 'Política de Cookies', href: '#' },
    ],
  },
]

export default function Footer() {
  const scrollToSection = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight">Talentia</span>
                <span className="text-xs font-medium -mt-1 text-teal-400">IMPULSA</span>
              </div>
            </div>

            <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
              Especialistas en selección de personal para el sector hostelero en Gran Canaria.
              Encontramos al equipo que tu negocio necesita.
            </p>

            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-teal-500" />
                <span>Gran Canaria, Islas Canarias</span>
              </div>
              <a href="tel:+34928000000" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5 text-teal-500" />
                <span>928 00 00 00</span>
              </a>
              <a href="mailto:info@talentiaimpulsa.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5 text-teal-500" />
                <span>info@talentiaimpulsa.com</span>
              </a>
            </div>

            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((column, index) => (
            <div key={index}>
              <h3 className="font-bold text-white mb-6">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-400 hover:text-teal-400 transition-colors text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Talentia Impulsa. Todos los derechos reservados.
            </p>
            <p className="text-gray-600 text-sm">Hecho con ❤️ en Gran Canaria</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
