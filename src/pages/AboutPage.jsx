import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import { Award, Users, Clock, Shield, Star, MapPin, Phone, Mail } from 'lucide-react'

const AboutPage = () => {
  const team = [
    { name: 'María González', role: 'Fundadora & CEO', image: '👩' },
    { name: 'Carlos Rodríguez', role: 'Director Comercial', image: '👨' },
    { name: 'Ana Martínez', role: 'Especialista en Fragancias', image: '👩' },
    { name: 'Luis Fernández', role: 'Atención al Cliente', image: '👨' },
  ]

  const values = [
    { icon: <Award size={24} />, title: 'Excelencia', description: 'Solo trabajamos con las mejores marcas' },
    { icon: <Shield size={24} />, title: 'Confianza', description: 'Productos 100% originales garantizados' },
    { icon: <Users size={24} />, title: 'Personalización', description: 'Asesoramiento experto personalizado' },
    { icon: <Clock size={24} />, title: 'Compromiso', description: 'Más de 10 años en el mercado' },
  ]

  const milestones = [
    { year: '2010', title: 'Fundación', description: 'Apertura de nuestra primera tienda física' },
    { year: '2013', title: 'Expansión', description: 'Lanzamiento de tienda online' },
    { year: '2016', title: 'Certificación', description: 'Oficialmente distribuidores autorizados' },
    { year: '2020', title: 'Crecimiento', description: '+5000 clientes satisfechos' },
    { year: '2024', title: 'Innovación', description: 'Nueva plataforma e-commerce' },
  ]

  return (
    <div>
      <TopBar />
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Sobre Nosotros</h1>
            <p className="text-xl text-gray-300">
              Más de una década dedicada a traer las fragancias más exclusivas a Paraguay
            </p>
          </div>
        </div>
      </div>

      {/* Our Story */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Nuestra Historia</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fundada en 2010, Perfumería Elite nació con la visión de ofrecer a Paraguay 
                  acceso a las fragancias más exclusivas y prestigiosas del mundo. 
                </p>
                <p>
                  Comenzamos como una pequeña boutique en Asunción, con solo 50 fragancias 
                  cuidadosamente seleccionadas. Hoy, somos la perfumería de lujo más reconocida 
                  del país, con más de 500 marcas premium en nuestro catálogo.
                </p>
                <p>
                  Nuestro compromiso con la autenticidad y calidad nos ha permitido construir 
                  relaciones duraderas con las casas de perfumes más importantes del mundo, 
                  convirtiéndonos en distribuidores autorizados de marcas como Chanel, Dior, 
                  Gucci, Versace y muchas más.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-12 text-white text-center">
              <div className="text-8xl mb-6">✨</div>
              <p className="text-2xl font-light mb-2">Elegancia y Distinción</p>
              <p className="text-gray-300">Desde 2010</p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Values */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Valores</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Los principios que guían cada decisión que tomamos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-white">{value.icon}</div>
                </div>
                <h3 className="font-bold text-xl mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Nuestro Camino</h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gray-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Year Circle */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-black rounded-full z-10"></div>
                  
                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                      <div className="text-2xl font-bold text-black mb-2">{milestone.year}</div>
                      <h3 className="font-semibold text-lg mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestro Equipo</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Expertos apasionados por las fragancias que te asesorarán personalmente
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-gray-900 to-black rounded-full flex items-center justify-center text-5xl mx-auto mb-4">
                  {member.image}
                </div>
                <h3 className="font-bold text-xl mb-1">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">10+</div>
              <p className="text-gray-300">Años de Experiencia</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">500+</div>
              <p className="text-gray-300">Marcas Premium</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">5000+</div>
              <p className="text-gray-300">Clientes Satisfechos</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">100%</div>
              <p className="text-gray-300">Productos Originales</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Listo para descubrir tu fragancia ideal?</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Nuestros expertos están listos para asesorarte personalmente
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contacto" className="bg-black text-white px-8 py-4 font-semibold hover:bg-gray-800 transition-colors rounded-lg">
              Contactar Ahora
            </Link>
            <Link to="/productos" className="border-2 border-black text-black px-8 py-4 font-semibold hover:bg-black hover:text-white transition-colors rounded-lg">
              Ver Productos
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default AboutPage