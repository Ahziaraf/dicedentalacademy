import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-[#1a1a1a] overflow-hidden">
      <div className="max-w-7xl mx-auto px-2 pr-4 md:px-6 lg:px-8 overflow-hidden">
        <div className="flex items-center justify-between h-16 md:h-20 overflow-hidden">
          <div className="flex items-center overflow-hidden">
            <img
              src="/main_logo.png"
              alt="TRAYDIA LLC"
              className="h-20 md:h-40 w-auto"
            />
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <a href="#home" className="text-white hover:text-gray-300 transition-colors font-medium scroll-smooth">
                Home
              </a>
              <a href="#about" className="text-white hover:text-gray-300 transition-colors font-medium scroll-smooth">
                About
              </a>
              <a href="#divisions" className="text-white hover:text-gray-300 transition-colors font-medium scroll-smooth">
                Divisions
              </a>
              <a href="#contact" className="text-white hover:text-gray-300 transition-colors font-medium scroll-smooth">
                Contact
              </a>
              <a href="#contact" className="bg-white rounded-full text-black px-6 py-2.5  font-semibold hover:bg-gray-200 transition-all transform hover:scale-105">
                Get in Touch
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-300 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#1a1a1a] border-t border-gray-700">
          <div className="px-6 py-4 space-y-4">
            <a
              href="#home"
              className="block text-white hover:text-gray-300 transition-colors font-medium py-2 scroll-smooth"
              onClick={() => setIsOpen(false)}
            >
              Home
            </a>
            <a
              href="#about"
              className="block text-white hover:text-gray-300 transition-colors font-medium py-2 scroll-smooth"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a
              href="#divisions"
              className="block text-white hover:text-gray-300 transition-colors font-medium py-2 scroll-smooth"
              onClick={() => setIsOpen(false)}
            >
              Divisions
            </a>
            <a
              href="#contact"
              className="block text-white hover:text-gray-300 transition-colors font-medium py-2 scroll-smooth"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
            <a href="#contact" className="w-full bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition-all block text-center" onClick={() => setIsOpen(false)}>
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
