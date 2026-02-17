import { Facebook, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const footerAnimation = useScrollAnimation({ threshold: 0.1, triggerOnce: false });

  return (
    <footer className="bg-black border-t border-[#043239]">
      <div 
        ref={footerAnimation.elementRef}
        className={`max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8 scroll-scale ${footerAnimation.isVisible ? 'visible' : ''}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-white mb-6">DICE Dental Academy</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Premier dental training institute in Pakistan, preparing dentists for local excellence and international practice.
            </p>
            <p className="text-gray-400 text-sm italic">
              "Learn Locally. Practice Confidently. Qualify Globally."
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Programs</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/courses" className="text-gray-400 hover:text-white transition-colors">
                  Postgraduate Diplomas
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-400 hover:text-white transition-colors">
                  Aesthetic Dentistry
                </Link>
              </li>
              <li>
                <Link to="/courses" className="text-gray-400 hover:text-white transition-colors">
                  Short Courses
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-gray-400 hover:text-white transition-colors">
                  International Licensing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="text-gray-400 hover:text-white transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-gray-400 hover:text-white transition-colors">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-gray-400">
                <Phone size={16} />
                <span>+92 51 2345678</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Mail size={16} />
                <a href="mailto:info@dicedentalacademy.com" className="hover:text-white transition-colors">
                  info@dicedentalacademy.com
                </a>
              </div>
              <p className="text-gray-400">F-8 Markaz, Islamabad</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} DICE Dental Academy. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm uppercase tracking-wider">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
