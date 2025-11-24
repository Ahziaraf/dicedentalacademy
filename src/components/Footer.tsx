import { Facebook, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] border-t border-gray-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-2">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">TRAYDIA LLC</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Global leader in BPO, IT development, and creative media solutions.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Divisions</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#divisions" className="text-gray-400 hover:text-white transition-colors">
                  TRAYDIA BPO
                </a>
              </li>
              <li>
                <a href="#divisions" className="text-gray-400 hover:text-white transition-colors">
                  TRAYDIA DevWorks
                </a>
              </li>
              <li>
                <a href="#divisions" className="text-gray-400 hover:text-white transition-colors">
                  TRAYDIA MediaWorks
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-[#2a2a2a] w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all border border-gray-600"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-[#2a2a2a] w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all border border-gray-600"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="bg-[#2a2a2a] w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all border border-gray-600"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:info@traydia.com"
                className="bg-[#2a2a2a] w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all border border-gray-600"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} TRAYDIA LLC. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm mt-4 md:mt-0">
              Founded by Akif Abbasi
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
