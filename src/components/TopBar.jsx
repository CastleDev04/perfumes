import React from 'react';
import { Phone, Clock, Instagram, Facebook, MessageCircle, ChevronDown } from 'lucide-react';

const TopBar = () => {
  // const currencies = ['PYG', 'USD', 'BRL', 'ARS'];
  // const languages = ['ES', 'EN', 'PT'];

  return (
    <div className="bg-gray-900 text-white text-sm">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center py-2">
          {/* Left Side */}
          <div className="flex items-center space-x-6 mb-2 md:mb-0">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>0991 111 111</span>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <Clock size={14} />
              <span>Lun-Vie: 07:00 - 18:00 | Sáb: 07:00 - 12:00</span>
            </div>
          </div>
          
          {/* Right Side */}
          <div className="flex items-center space-x-6">
            {/* Currency Selector */}
            {/* <div className="hidden md:flex items-center space-x-2">
              <span className="text-gray-300">Moneda:</span>
              <div className="relative group">
                <button className="flex items-center space-x-1 hover:text-gray-300 transition-colors">
                  <span>PYG</span>
                  <ChevronDown size={16} />
                </button>
                <div className="absolute top-full left-0 mt-2 bg-white text-gray-800 rounded-lg shadow-xl 
                              opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                              transition-all duration-200 z-50 min-w-[100px]">
                  {currencies.map((currency) => (
                    <button
                      key={currency}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                    >
                      {currency}
                    </button>
                  ))}
                </div>
              </div>
            </div> */}
            
            {/* Language Selector */}
            {/* <div className="flex items-center space-x-2">
              <div className="relative group">
                <button className="flex items-center space-x-1 hover:text-gray-300 transition-colors">
                  <span>ES</span>
                  <ChevronDown size={16} />
                </button>
                <div className="absolute top-full left-0 mt-2 bg-white text-gray-800 rounded-lg shadow-xl 
                              opacity-0 invisible group-hover:opacity-100 group-hover:visible 
                              transition-all duration-200 z-50 min-w-[80px]">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 first:rounded-t-lg last:rounded-b-lg"
                    >
                      {lang}
                    </button>
                  ))}
                </div> */}
              {/* </div>*/}
            {/* </div>  */}
            
            {/* Social Media */}
            <div className="flex items-center space-x-4 border-l border-gray-700 pl-4">
              <a href="https://instagram.com" className="hover:text-gray-300 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="https://facebook.com" className="hover:text-gray-300 transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://wa.me/595991111111" className="hover:text-gray-300 transition-colors">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;