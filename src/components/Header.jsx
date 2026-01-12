import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react'
import { useCart } from '../context/CartContext'

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  // const [searchOpen, setSearchOpen] = useState(false)
  const { getCartCount } = useCart()

  const navItems = [
    { name: 'INICIO', path: '/' },
    { name: 'PRODUCTOS', path: '/productos' },
    { name: 'HOMBRE', path: '/productos?categoria=hombre' },
    { name: 'MUJER', path: '/productos?categoria=mujer' },
    { name: 'UNISEX', path: '/productos?categoria=unisex' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">PE</span>
            </div>
            <div className="hidden md:block">
              <h1 className="font-bold text-xl tracking-tight">PERFUMERÍA ELITE</h1>
              <p className="text-xs text-gray-500">Fragancias de Lujo</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-sm font-medium text-gray-700 hover:text-black transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            
            <Link
              to="/carrito"
              className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ShoppingBag size={20} className="text-gray-700" />
              <span className="absolute -top-1 -right-1 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {getCartCount()}
              </span>
            </Link>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Search Bar
        {searchOpen && (
          <div className="pb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar productos..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                autoFocus
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <Search size={20} className="text-gray-400" />
              </button>
            </div>
          </div>
        )} */}

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4">
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="block py-2 px-2 text-sm font-medium text-gray-700 hover:text-black hover:bg-gray-50 rounded transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header