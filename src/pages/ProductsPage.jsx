import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import { Filter, Grid, List, ChevronDown } from 'lucide-react'
import { products, getProductsByCategory } from '../data/products'

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filteredProducts, setFilteredProducts] = useState(products)
  
  // Estados para filtros
  const [selectedCategory, setSelectedCategory] = useState('todos')
  const [selectedBrands, setSelectedBrands] = useState([])
  const [priceRange, setPriceRange] = useState([0, 1000000])
  const [sortBy, setSortBy] = useState('popularidad')

  // Obtener categoría de la URL
  const categoryFromUrl = searchParams.get('categoria')

  // Extraer marcas únicas de los productos
  const brands = [...new Set(products.map(p => p.brand))]

  useEffect(() => {
    // Aplicar filtro de categoría desde URL
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl)
    }
    
    // Filtrar productos
    let result = getProductsByCategory(selectedCategory)
    
    // Filtrar por marcas seleccionadas
    if (selectedBrands.length > 0) {
      result = result.filter(product => selectedBrands.includes(product.brand))
    }
    
    // Filtrar por rango de precio (usamos el precio de 50ml como referencia)
    result = result.filter(product => {
      const price = product.prices['50ml']
      return price >= priceRange[0] && price <= priceRange[1]
    })
    
    // Ordenar productos
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'precio-asc':
          return a.prices['50ml'] - b.prices['50ml']
        case 'precio-desc':
          return b.prices['50ml'] - a.prices['50ml']
        case 'nuevos':
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)
        case 'rating':
          return b.rating - a.rating
        default: // popularidad
          return b.reviewCount - a.reviewCount
      }
    })
    
    setFilteredProducts(result)
  }, [selectedCategory, selectedBrands, priceRange, sortBy, categoryFromUrl])

  const handleBrandToggle = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    )
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    // Actualizar URL
    if (category === 'todos') {
      searchParams.delete('categoria')
    } else {
      searchParams.set('categoria', category)
    }
    setSearchParams(searchParams)
  }

  const clearFilters = () => {
    setSelectedCategory('todos')
    setSelectedBrands([])
    setPriceRange([0, 1000000])
    setSortBy('popularidad')
    searchParams.delete('categoria')
    setSearchParams(searchParams)
  }

  const categories = [
    { value: 'todos', label: 'Todos los Productos' },
    { value: 'hombre', label: 'Perfumes Hombre' },
    { value: 'mujer', label: 'Perfumes Mujer' },
    { value: 'unisex', label: 'Fragancias Unisex' },
  ]

  const sortOptions = [
    { value: 'popularidad', label: 'Más Populares' },
    { value: 'precio-asc', label: 'Precio: Menor a Mayor' },
    { value: 'precio-desc', label: 'Precio: Mayor a Menor' },
    { value: 'nuevos', label: 'Más Nuevos' },
    { value: 'rating', label: 'Mejor Valorados' },
  ]

  return (
    <div>
      <TopBar />
      <Header />

      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              {selectedCategory === 'todos' ? 'Todos los Productos' : 
               selectedCategory === 'hombre' ? 'Perfumes para Hombre' :
               selectedCategory === 'mujer' ? 'Perfumes para Mujer' : 'Fragancias Unisex'}
            </h1>
            <p className="text-gray-600">{filteredProducts.length} productos encontrados</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-1/4">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="lg:hidden w-full flex items-center justify-between p-4 bg-white rounded-lg shadow-sm mb-4"
              >
                <div className="flex items-center space-x-2">
                  <Filter size={20} />
                  <span className="font-semibold">Filtros</span>
                </div>
                <ChevronDown size={20} className={`transform ${filtersOpen ? 'rotate-180' : ''}`} />
              </button>

              <div className={`${filtersOpen ? 'block' : 'hidden lg:block'} bg-white rounded-lg shadow-sm p-6`}>
                {/* Clear Filters */}
                <div className="mb-6">
                  <button
                    onClick={clearFilters}
                    className="w-full text-sm text-gray-600 hover:text-black transition-colors py-2"
                  >
                    Limpiar todos los filtros
                  </button>
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-4">Categoría</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category.value}
                        onClick={() => handleCategoryChange(category.value)}
                        className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${
                          selectedCategory === category.value
                            ? 'bg-black text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {category.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brand Filter */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-4">Marcas</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center space-x-3 cursor-pointer py-1">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => handleBrandToggle(brand)}
                          className="rounded text-black focus:ring-black"
                        />
                        <span className="text-sm">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h3 className="font-semibold mb-4">Rango de Precio</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>₲{priceRange[0].toLocaleString()}</span>
                      <span>₲{priceRange[1].toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1000000"
                      step="50000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      {[300000, 500000, 800000].map((price) => (
                        <button
                          key={price}
                          onClick={() => setPriceRange([0, price])}
                          className={`text-xs py-2 rounded ${
                            priceRange[1] === price
                              ? 'bg-black text-white'
                              : 'bg-gray-100 hover:bg-gray-200'
                          }`}
                        >
                          Hasta ₲{price.toLocaleString()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Content */}
            <div className="lg:w-3/4">
              {/* Toolbar */}
              <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                  {/* View Toggle */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                    >
                      <Grid size={20} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                    >
                      <List size={20} />
                    </button>
                  </div>

                  {/* Active Filters */}
                  <div className="flex flex-wrap gap-2">
                    {selectedCategory !== 'todos' && (
                      <span className="px-3 py-1 bg-black text-white text-sm rounded-full">
                        {selectedCategory === 'hombre' ? 'Hombre' : 
                         selectedCategory === 'mujer' ? 'Mujer' : 'Unisex'}
                      </span>
                    )}
                    {selectedBrands.map(brand => (
                      <span key={brand} className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full">
                        {brand}
                      </span>
                    ))}
                  </div>

                  {/* Sort */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black bg-white"
                    >
                      {sortOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          Ordenar por: {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className={`${viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' 
                : 'space-y-6'
              }`}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* No Results */}
              {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                  <div className="text-6xl mb-6">🔍</div>
                  <h3 className="text-2xl font-bold mb-4">No se encontraron productos</h3>
                  <p className="text-gray-600 mb-8">
                    Intenta ajustar los filtros para ver más productos
                  </p>
                  <button
                    onClick={clearFilters}
                    className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
                  >
                    Ver todos los productos
                  </button>
                </div>
              )}

              {/* Pagination */}
              {filteredProducts.length > 0 && (
                <div className="mt-12 flex justify-center">
                  <nav className="flex items-center space-x-2">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100">
                      ←
                    </button>
                    {[1, 2, 3].map((page) => (
                      <button
                        key={page}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                          page === 1
                            ? 'bg-black text-white'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-100">
                      →
                    </button>
                  </nav>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ProductsPage