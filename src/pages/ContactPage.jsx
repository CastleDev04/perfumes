
import Header from '../components/Header'
import TopBar from '../components/TopBar'
import Footer from '../components/Footer'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageCircle, Instagram, Facebook } from 'lucide-react'

const ContactPage = () => {
  

 
    

  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: 'Teléfono / WhatsApp',
      details: ['0991 111 111', '021 222 222'],
      action: 'Llamar o escribir'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email',
      details: ['ventas@perfumeriaelite.com.py', 'info@perfumeriaelite.com.py'],
      action: 'Enviar correo'
    },
    {
      icon: <Clock size={24} />,
      title: 'Horario de Atención',
      details: ['Lunes a Viernes: 07:00 - 18:00', 'Sábado: 07:00 - 12:00'],
      action: 'Visítanos'
    }
  ]

  return (
    <div>
      <TopBar />
      <Header />

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Contáctanos</h1>
            <p className="text-xl text-gray-300">
              Estamos aquí para ayudarte a encontrar la fragancia perfecta
            </p>
          </div>
        </div>
      </div>

      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Información de Contacto</h2>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-white">{info.icon}</div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-lg mb-2">{info.title}</h3>
                      {info.details.map((detail, i) => (
                        <p key={i} className="text-gray-600">{detail}</p>
                      ))}
                      <p className="text-sm text-gray-500 mt-2">{info.action}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp Direct */}
              <div className="mb-8">
                <a
                  href="https://wa.me/595991111111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-center mb-3">
                    <MessageCircle size={32} className="mr-3" />
                    <span className="text-xl font-bold">WhatsApp Directo</span>
                  </div>
                  <p className="mb-4">Chatea con nosotros en tiempo real</p>
                  <div className="text-2xl font-bold">0991 111 111</div>
                </a>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="font-semibold text-lg mb-4">Síguenos en Redes Sociales</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow"
                  >
                    <Instagram size={24} className="mx-auto mb-2" />
                    <span className="font-medium">Instagram</span>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4 text-center hover:shadow-lg transition-shadow"
                  >
                    <Facebook size={24} className="mx-auto mb-2" />
                    <span className="font-medium">Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          
          
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default ContactPage