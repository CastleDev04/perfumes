import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState('50ml')
  const { addToCart } = useCart()

  const handleAddToCart = () => {
    const productWithPrice = {
      ...product,
      price: product.prices[selectedSize],
      size: selectedSize
    }
    addToCart(productWithPrice, selectedSize)
    
    // Mostrar notificación (puedes implementar toast más tarde)
    alert(`${product.name} (${selectedSize}) agregado al carrito!`)
  }

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-xl transition-shadow border border-gray-100 overflow-hidden">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <div className={`${product.imageColor} w-full h-full`}>
          {product.isNew && (
            <div className="absolute top-3 left-3 bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">
              NUEVO
            </div>
          )}
          {product.isSale && (
            <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 text-xs font-semibold rounded-full">
              -20%
            </div>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs font-semibold text-gray-500 mb-1">{product.brand}</p>
        <h3 className="font-bold text-lg mb-2 truncate">{product.name}</h3>
        
        {/* Category Badge */}
        <div className="mb-2">
          <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
            product.category === 'hombre' ? 'bg-blue-100 text-blue-800' :
            product.category === 'mujer' ? 'bg-pink-100 text-pink-800' :
            'bg-purple-100 text-purple-800'
          }`}>
            {product.category === 'hombre' ? 'HOMBRE' : 
             product.category === 'mujer' ? 'MUJER' : 'UNISEX'}
          </span>
        </div>
        
        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={`${i < Math.floor(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 ml-2">({product.rating})</span>
        </div>

        {/* Size Selector */}
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Tamaño:</p>
          <div className="flex space-x-2">
            {Object.keys(product.prices).map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`px-3 py-1 text-sm rounded-lg border ${
                  selectedSize === size
                    ? 'border-black bg-black text-white'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xl font-bold">₲{product.prices[selectedSize].toLocaleString()}</p>
            {product.isSale && selectedSize === '50ml' && (
              <p className="text-sm text-gray-500 line-through">
                ₲{(product.prices[selectedSize] * 1.25).toLocaleString()}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center"
          >
            <ShoppingBag size={18} className="mr-2" />
            Agregar
          </button>
          <Link
            to={`/producto/${product.id}`}
            className="flex-1 text-center py-3 text-sm font-medium border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Ver
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductCard