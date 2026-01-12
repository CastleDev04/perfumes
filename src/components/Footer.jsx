import React from 'react'
import { Link } from 'react-router-dom'
import { Instagram, Facebook, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  const categories = [
    'Perfumes Hombre',
    'Perfumes Mujer',
    'Fragancias Unisex',
  ]

  const quickLinks = [
    { name: 'Inicio', path: '/' },
    { name: 'Productos', path: '/productos' },
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Contacto', path: '/contacto' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-xl">PE</span>
              </div>
              <div>
                <h2 className="font-bold text-xl">PERFUMERÍA ELITE</h2>
                <p className="text-sm text-gray-400">Fragancias de Lujo</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Distribuidores autorizados de las mejores marcas de perfumería internacional.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="https://wa.me/595991111111" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-6">CATEGORÍAS</h3>
            <ul className="space-y-3">
              {categories.map((category) => (
                <li key={category}>
                  <Link to="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">ENLACES RÁPIDOS</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6">CONTACTO</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Teléfono</p>
                  <p className="font-semibold">0991 111 111</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-gray-400" />
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="font-semibold">info@perfumeriaelite.com.py</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-400">
          <p>© 2024 Perfumería Elite. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer