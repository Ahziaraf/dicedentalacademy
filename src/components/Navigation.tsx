import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 overflow-hidden transition-all duration-300 ${isScrolled ? 'bg-white/60 backdrop-blur-lg shadow-md' : 'bg-[#1a1a1a]/90 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-2 pr-4 md:px-6 lg:px-8 overflow-hidden">
        <div className="flex items-center justify-between h-16 md:h-20 overflow-hidden">
          <div className="flex items-center gap-2 overflow-hidden">
            <Link to="/" className="flex items-center gap--1 group">
              <img 
                src="/dice-logo.png" 
                alt="DICE Logo" 
                className="h-20 md:h-19 w-auto transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
              />
              <span className={`font-heading font-semibold text-2xl md:text-4xl transition-colors ${isScrolled ? 'text-[#043239] group-hover:text-[#085567]' : 'text-white group-hover:text-[#66ccd9]'}`}>
                DICE
              </span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <Link to="/" className={`transition-colors font-medium relative group ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}>
                Home
                <span className={`absolute left-0 -bottom-1 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-[#043239]' : 'bg-white'}`}></span>
              </Link>
              <Link to="/about" className={`transition-colors font-medium relative group ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}>
                About
                <span className={`absolute left-0 -bottom-1 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-[#043239]' : 'bg-white'}`}></span>
              </Link>
              <Link to="/courses" className={`transition-colors font-medium relative group ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}>
                Courses
                <span className={`absolute left-0 -bottom-1 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-[#043239]' : 'bg-white'}`}></span>
              </Link>
              <Link to="/faculty" className={`transition-colors font-medium relative group ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}>
                Faculty
                <span className={`absolute left-0 -bottom-1 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-[#043239]' : 'bg-white'}`}></span>
              </Link>
              <Link to="/facilities" className={`transition-colors font-medium relative group ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}>
                Facilities
                <span className={`absolute left-0 -bottom-1 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-[#043239]' : 'bg-white'}`}></span>
              </Link>
              <Link to="/contact" className={`transition-colors font-medium relative group ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}>
                Contact
                <span className={`absolute left-0 -bottom-1 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-[#043239]' : 'bg-white'}`}></span>
              </Link>
              <Link to="/contact" className="bg-white text-[#043239] rounded-full px-6 py-2.5 font-semibold transition-all transform hover:scale-105 hover:bg-[#064451] hover:text-white shadow-lg hover:shadow-xl">
                Apply Now
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`transition-colors ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className={`md:hidden border-t transition-colors ${isScrolled ? 'bg-white border-[#66ccd9]' : 'bg-[#1a1a1a] border-[#064451]'}`}>
          <div className="px-6 py-4 space-y-4">
            <Link
              to="/"
              className={`block transition-colors font-medium py-2 ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`block transition-colors font-medium py-2 ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              to="/courses"
              className={`block transition-colors font-medium py-2 ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}
              onClick={() => setIsOpen(false)}
            >
              Courses
            </Link>
            <Link
              to="/faculty"
              className={`block transition-colors font-medium py-2 ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}
              onClick={() => setIsOpen(false)}
            >
              Faculty
            </Link>
            <Link
              to="/facilities"
              className={`block transition-colors font-medium py-2 ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}
              onClick={() => setIsOpen(false)}
            >
              Facilities
            </Link>
            <Link
              to="/contact"
              className={`block transition-colors font-medium py-2 ${isScrolled ? 'text-[#043239] hover:text-[#085567]' : 'text-white hover:text-[#66ccd9]'}`}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <Link to="/contact" className={`w-full px-6 py-3 rounded-full font-semibold transition-all block text-center ${isScrolled ? 'bg-[#043239] text-white hover:bg-[#064451]' : 'bg-white text-black hover:bg-[#99dde6]'}`} onClick={() => setIsOpen(false)}>
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
