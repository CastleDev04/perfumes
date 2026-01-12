import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import { ChevronRight, Star, Truck, Shield, CreditCard } from 'lucide-react'
import { products } from '../data/products'

const HomePage = () => {
  const featuredProducts = products.filter(p => p.isFeatured)

  const categories = [
    { name: "Para Él", count: "45 productos", color: "bg-gradient-to-br from-gray-800 to-black", link:"?categoria=hombre"},
    { name: "Para Ella", count: "52 productos", color: "bg-gradient-to-br from-gray-700 to-gray-900", link:"?categoria=mujer"},
    { name: "Unisex", count: "28 productos", color: "bg-gradient-to-br from-gray-600 to-gray-800", link:"?categoria=unisex"},
  ]

  return (
    <div>
      <TopBar />
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-widest mb-4 text-gray-300">COLECCIÓN EXCLUSIVA 2024</p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Descubre tu
              <span className="block text-gray-300">Esencia Única</span>
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-xl">
              Fragancias de lujo que definen tu estilo y personalidad. Elegancia en cada gota.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/productos" className="bg-white text-black px-8 py-4 font-semibold hover:bg-gray-200 transition-colors rounded-lg flex items-center justify-center">
                EXPLORAR COLECCIÓN
                <ChevronRight size={20} className="ml-2" />
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white hover:text-black transition-colors rounded-lg">
                VER OFERTAS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <Truck className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Envío Gratis</h3>
                <p className="text-sm text-gray-600">En compras +₲500.000</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <Shield className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Garantía</h3>
                <p className="text-sm text-gray-600">Productos 100% originales</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
                <CreditCard className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Pago Seguro</h3>
                <p className="text-sm text-gray-600">Múltiples métodos</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <p className="text-sm font-semibold tracking-widest text-gray-500 mb-2">LO MÁS VENDIDO</p>
              <h2 className="text-3xl md:text-4xl font-bold">Productos Destacados</h2>
            </div>
            <Link to="/productos" className="hidden md:flex items-center text-black font-semibold hover:text-gray-600 transition-colors">
              Ver todos
              <ChevronRight size={20} className="ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest text-gray-500 mb-2">EXPLORA</p>
            <h2 className="text-3xl md:text-4xl font-bold">Nuestras Categorías</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <div
                key={index}
                className={`${category.color} rounded-xl p-8 text-white hover:shadow-2xl transition-all duration-300`}
              >
                <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                <p className="text-gray-300 mb-4">{category.count}</p>
                <Link to={`/productos${category.link}`} className="inline-flex items-center text-sm hover:text-gray-300 transition-colors">
                  Ver productos
                  <ChevronRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para encontrar tu fragancia perfecta?</h2>
            <p className="text-gray-300 mb-8 text-lg max-w-2xl mx-auto">
              Visita nuestra tienda o contáctanos para asesoramiento personalizado
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/productos" className="bg-white text-black px-8 py-4 font-semibold hover:bg-gray-200 transition-colors rounded-lg">
                VER CATÁLOGO
              </Link>
              <button className="border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white hover:text-black transition-colors rounded-lg">
                CONTACTAR
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default HomePage