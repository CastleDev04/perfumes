import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import { Star, ShoppingBag, Heart, Truck, Shield, Plus, Minus, ChevronLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getProductById } from '../data/products'
import { useCart } from '../context/CartContext'

const ProductDetailPage = () => {
  const { id } = useParams()
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedSize, setSelectedSize] = useState('50ml')
  
  const { addToCart } = useCart()
  const product = getProductById(id)

  if (!product) {
    return (
      <div>
        <TopBar />
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Producto no encontrado</h1>
            <Link to="/productos" className="text-blue-600 hover:underline">
              Volver a productos
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    const productWithPrice = {
      ...product,
      price: product.prices[selectedSize],
      size: selectedSize
    }
    addToCart(productWithPrice, selectedSize, quantity)
    alert(`${product.name} (${selectedSize}) x${quantity} agregado al carrito!`)
  }

  const sizes = Object.keys(product.prices)
  const currentPrice = product.prices[selectedSize]

  const relatedProducts = [
    getProductById(1),
    getProductById(2),
    getProductById(4),
    getProductById(5)
  ].filter(p => p && p.id !== product.id)

  return (
    <div>
      <TopBar />
      <Header />

      <div className="bg-white min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-600">
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Inicio
                </Link>
              </li>
              <li className="flex items-center">
                <ChevronLeft size={16} className="rotate-180" />
              </li>
              <li>
                <Link to="/productos" className="hover:text-black transition-colors">
                  Productos
                </Link>
              </li>
              <li className="flex items-center">
                <ChevronLeft size={16} className="rotate-180" />
              </li>
              <li className="text-black font-semibold capitalize">
                {product.category === 'hombre' ? 'Hombre' : 
                 product.category === 'mujer' ? 'Mujer' : 'Unisex'}
              </li>
              <li className="flex items-center">
                <ChevronLeft size={16} className="rotate-180" />
              </li>
              <li className="text-black font-semibold">{product.name}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="bg-gradient-to-br from-gray-900 to-black aspect-square rounded-2xl mb-4 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-9xl mb-6 opacity-20">✨</div>
                    <p className="text-2xl font-light">{product.name}</p>
                  </div>
                </div>
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                    product.category === 'hombre' ? 'bg-blue-600 text-white' :
                    product.category === 'mujer' ? 'bg-pink-600 text-white' :
                    'bg-purple-600 text-white'
                  }`}>
                    {product.category === 'hombre' ? 'HOMBRE' : 
                     product.category === 'mujer' ? 'MUJER' : 'UNISEX'}
                  </span>
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-500 mb-2">{product.brand}</p>
                <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className={`${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">{product.rating} ({product.reviewCount} reseñas)</span>
                </div>

                {/* Description */}
                <div className="mb-8">
                  <p className="text-gray-600 leading-relaxed">{product.description}</p>
                </div>

                {/* Size Selection with Prices */}
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-4">Selecciona Tamaño</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`p-4 border-2 rounded-xl font-semibold transition-all text-center ${
                          selectedSize === size
                            ? 'border-black bg-black text-white'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <div className="text-lg mb-1">{size}</div>
                        <div className="text-sm font-normal">
                          ₲{product.prices[size].toLocaleString()}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Display */}
                <div className="mb-8 p-6 bg-gray-50 rounded-xl">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-gray-500 mb-2">Precio seleccionado:</p>
                      <p className="text-5xl font-bold">₲{currentPrice.toLocaleString()}</p>
                      <p className="text-sm text-gray-500 mt-2">Tamaño: {selectedSize}</p>
                    </div>
                    {product.isSale && (
                      <div className="text-right">
                        <div className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                          ¡Oferta Especial!
                        </div>
                        <p className="text-sm text-gray-500 mt-2">Ahorra hasta 20%</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quantity & Actions */}
                <div className="mb-12">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Quantity */}
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-3 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="px-6 py-3 font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-3 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    {/* Add to Cart */}
                    <button
                      onClick={handleAddToCart}
                      className="flex-grow bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center"
                    >
                      <ShoppingBag size={20} className="mr-2" />
                      Añadir al Carrito - ₲{(currentPrice * quantity).toLocaleString()}
                    </button>

                    {/* Favorite */}
                    <button
                      onClick={() => setIsFavorite(!isFavorite)}
                      className={`w-14 border rounded-lg flex items-center justify-center transition-colors ${
                        isFavorite
                          ? 'border-red-500 text-red-500'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <Heart size={20} className={isFavorite ? 'fill-red-500' : ''} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold mb-8">Productos Relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  to={`/producto/${related.id}`}
                  className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-all p-4 border border-gray-100"
                >
                  <div className={`${related.imageColor} aspect-square rounded-lg mb-4 relative`}>
                    <span className={`absolute top-2 left-2 px-2 py-1 text-xs font-semibold rounded-full ${
                      related.category === 'hombre' ? 'bg-blue-600 text-white' :
                      related.category === 'mujer' ? 'bg-pink-600 text-white' :
                      'bg-purple-600 text-white'
                    }`}>
                      {related.category === 'hombre' ? 'H' : 
                       related.category === 'mujer' ? 'M' : 'U'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">{related.brand}</p>
                  <h3 className="font-semibold mb-2 truncate">{related.name}</h3>
                  <div className="flex items-center justify-between">
                    <p className="font-bold">₲{related.prices['50ml'].toLocaleString()}</p>
                    <div className="flex items-center">
                      <Star size={14} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-sm text-gray-500 ml-1">{related.rating}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ProductDetailPage