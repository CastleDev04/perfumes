export const products = [
  {
    id: 1,
    name: "Elegance Noir",
    brand: "Luxe Paris",
    description: "Fragancia sofisticada con notas de bergamota y sándalo",
    category: "hombre",
    prices: {
      "30ml": 280000,
      "50ml": 450000,
      "100ml": 750000
    },
    rating: 4.8,
    reviewCount: 128,
    imageColor: "bg-gradient-to-br from-gray-900 to-black",
    isNew: true,
    isFeatured: true,
    notes: {
      top: ["Bergamota", "Cardamomo"],
      middle: ["Jazmín", "Rosa"],
      base: ["Sándalo", "Vetiver"]
    }
  },
  {
    id: 2,
    name: "Ocean Breeze",
    brand: "Aqua Essence",
    description: "Fragancia fresca con notas cítricas y acuáticas",
    category: "unisex",
    prices: {
      "30ml": 250000,
      "50ml": 380000,
      "100ml": 620000
    },
    rating: 4.7,
    reviewCount: 95,
    imageColor: "bg-gradient-to-br from-blue-800 to-gray-900",
    isSale: true,
    isFeatured: true,
    notes: {
      top: ["Limón", "Bergamota"],
      middle: ["Flor de Loto", "Jazmín"],
      base: ["Ámbar", "Almizcle"]
    }
  },
  {
    id: 3,
    name: "Midnight Rose",
    brand: "Fleur de Nuit",
    description: "Fragancia floral intensa para la mujer moderna",
    category: "mujer",
    prices: {
      "30ml": 320000,
      "50ml": 520000,
      "100ml": 850000
    },
    rating: 4.9,
    reviewCount: 156,
    imageColor: "bg-gradient-to-br from-pink-900 to-black",
    isNew: true,
    isFeatured: true,
    notes: {
      top: ["Rosa", "Frambuesa"],
      middle: ["Jazmín", "Peonía"],
      base: ["Vainilla", "Sándalo"]
    }
  },
  {
    id: 4,
    name: "Citrus Fresh",
    brand: "Natura Pure",
    description: "Energizante combinación de cítricos y hierbas",
    category: "unisex",
    prices: {
      "30ml": 190000,
      "50ml": 290000,
      "100ml": 480000
    },
    rating: 4.6,
    reviewCount: 87,
    imageColor: "bg-gradient-to-br from-green-800 to-gray-800",
    isFeatured: true,
    notes: {
      top: ["Limón", "Naranja"],
      middle: ["Menta", "Albahaca"],
      base: ["Cedro", "Ámbar"]
    }
  },
  {
    id: 5,
    name: "Urban Gentleman",
    brand: "Modern Man",
    description: "Fragancia moderna para el hombre urbano",
    category: "hombre",
    prices: {
      "30ml": 260000,
      "50ml": 420000,
      "100ml": 680000
    },
    rating: 4.5,
    reviewCount: 112,
    imageColor: "bg-gradient-to-br from-gray-800 to-black",
    notes: {
      top: ["Pimienta", "Cardamomo"],
      middle: ["Cuero", "Tabaco"],
      base: ["Vetiver", "Ámbar"]
    }
  },
  {
    id: 6,
    name: "Vanilla Dream",
    brand: "Sweet Scents",
    description: "Fragancia dulce y sensual con notas de vainilla",
    category: "mujer",
    prices: {
      "30ml": 240000,
      "50ml": 390000,
      "100ml": 640000
    },
    rating: 4.7,
    reviewCount: 103,
    imageColor: "bg-gradient-to-br from-amber-800 to-gray-900",
    isSale: true,
    notes: {
      top: ["Vainilla", "Almendra"],
      middle: ["Coco", "Jazmín"],
      base: ["Ámbar", "Sándalo"]
    }
  },
  {
    id: 7,
    name: "Mountain Air",
    brand: "Nature's Essence",
    description: "Fragancia fresca inspirada en la naturaleza",
    category: "unisex",
    prices: {
      "30ml": 220000,
      "50ml": 350000,
      "100ml": 580000
    },
    rating: 4.4,
    reviewCount: 78,
    imageColor: "bg-gradient-to-br from-teal-800 to-gray-900",
    notes: {
      top: ["Pino", "Eucalipto"],
      middle: ["Lavanda", "Romero"],
      base: ["Cedro", "Musk"]
    }
  },
  {
    id: 8,
    name: "Royal Velvet",
    brand: "Luxe Paris",
    description: "Fragancia lujosa con notas orientales",
    category: "mujer",
    prices: {
      "30ml": 350000,
      "50ml": 580000,
      "100ml": 950000
    },
    rating: 4.8,
    reviewCount: 134,
    imageColor: "bg-gradient-to-br from-purple-900 to-black",
    isNew: true,
    notes: {
      top: ["Azafrán", "Rosa"],
      middle: ["Oud", "Ámbar"],
      base: ["Sándalo", "Vainilla"]
    }
  }
]

// Función para obtener productos por categoría
export const getProductsByCategory = (category) => {
  if (!category || category === 'todos') return products
  return products.filter(product => product.category === category)
}

// Función para obtener producto por ID
export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id))
}