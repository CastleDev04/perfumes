import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, getCartTotal } = useCart()

  const handleCheckout = () => {
    alert('Procediendo al pago...')
    // Aquí iría la lógica real de checkout
  }

  return (
    <div>
      <TopBar />
      <Header />

      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Tu Carrito de Compras</h1>
            <div className="flex items-center text-gray-600">
              <ShoppingBag size={20} className="mr-2" />
              {cart.length} {cart.length === 1 ? 'producto' : 'productos'} en tu carrito
            </div>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm">
              <div className="text-6xl mb-6">🛒</div>
              <h2 className="text-2xl font-bold mb-4">Tu carrito está vacío</h2>
              <p className="text-gray-600 mb-8">Agrega productos para continuar con tu compra.</p>
              <Link to="/productos" className="inline-flex items-center bg-black text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                <ArrowLeft size={20} className="mr-2" />
                Explorar Productos
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Items List */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={item.cartId} className="flex flex-col sm:flex-row items-start gap-6 pb-6 border-b border-gray-200 last:border-b-0">
                        {/* Product Image */}
                        <div className={`${item.imageColor} w-24 h-24 rounded-lg flex-shrink-0`} />
                        
                        {/* Product Info */}
                        <div className="flex-grow">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <p className="text-sm text-gray-500">{item.brand}</p>
                              <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                              <p className="text-sm text-gray-600">Tamaño: {item.size}</p>
                              <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full mt-1 ${
                                item.category === 'hombre' ? 'bg-blue-100 text-blue-800' :
                                item.category === 'mujer' ? 'bg-pink-100 text-pink-800' :
                                'bg-purple-100 text-purple-800'
                              }`}>
                                {item.category === 'hombre' ? 'HOMBRE' : 
                                 item.category === 'mujer' ? 'MUJER' : 'UNISEX'}
                              </span>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.cartId)}
                              className="text-gray-400 hover:text-red-500 transition-colors p-2"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            {/* Quantity Controls */}
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                className="px-3 py-2 hover:bg-gray-100 transition-colors"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="px-4 py-2 font-semibold">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                className="px-3 py-2 hover:bg-gray-100 transition-colors"
                              >
                                <Plus size={16} />
                              </button>
                            </div>
                            
                            {/* Price */}
                            <div className="text-right">
                              <p className="text-2xl font-bold">₲{(item.price * item.quantity).toLocaleString()}</p>
                              <p className="text-sm text-gray-500">₲{item.price.toLocaleString()} c/u</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Continue Shopping */}
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <Link
                      to="/productos"
                      className="inline-flex items-center text-black hover:text-gray-600 transition-colors font-medium"
                    >
                      <ArrowLeft size={16} className="mr-2" />
                      Continuar comprando
                    </Link>
                  </div>
                </div>
              </div>
              
              {/* Order Summary - SIMPLIFICADO */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                  <h3 className="font-bold text-xl mb-6">Resumen del Pedido</h3>
                  
                  {/* Solo muestra el total simple */}
                  <div className="mb-6">
                    <div className="text-center mb-4">
                      <p className="text-sm text-gray-600 mb-1">Total a pagar</p>
                      <p className="text-4xl font-bold">₲{getCartTotal().toLocaleString()}</p>
                    </div>
                    <p className="text-sm text-gray-500 text-center">
                      Precio total de los productos seleccionados
                    </p>
                  </div>
                  
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors mb-4"
                  >
                    Proceder al Pago
                  </button>

                  {/* Información simple */}
                  <div className="space-y-3 text-sm text-gray-500">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>Precio final - sin cargos adicionales</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>Entrega en 24-48 horas</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span>Garantía de autenticidad</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default CartPage