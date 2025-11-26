import { CheckCircle } from 'lucide-react';

export default function Divisions() {
  return (
    <section id="divisions" className="py-12 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-24">
          <h2 className="text-2xl md:text-7xl font-bold text-black mb-3 md:mb-6 tracking-tight">
            Our <span className="text-gray-900">Three Divisions</span>
          </h2>
          <p className="text-sm md:text-lg text-gray-700 max-w-2xl mx-auto font-light">
            Comprehensive solutions designed to transform your business
          </p>
        </div>

        <div className="space-y-12 md:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-center">
            <div className="order-2 lg:order-1 animate-slide-in-left">
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-gray-600 to-gray-800 rounded-full"></div>
                <h3 className="text-xl md:text-5xl font-bold text-black tracking-tight">TRAYDIA BPO</h3>
              </div>
              <p className="text-sm md:text-lg text-gray-700 mb-4 md:mb-8 leading-relaxed font-light">
                Global customer service excellence powering businesses worldwide.
              </p>
              <ul className="space-y-2 md:space-y-4 mb-6 md:mb-10">
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-1">
                  <CheckCircle size={24} className="text-gray-400 flex-shrink-0" />
                  <span className="font-light">Customer Support & Service</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-2">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Client Relations Management</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-3">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">24/7 Multilingual Support</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-4">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Quality Assurance Excellence</span>
                </li>
              </ul>
              <button className="bg-white text-black px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-gray-200 shadow-lg">
                Learn More
              </button>
            </div>
            <div className="order-1 lg:order-2 bg-[#1a1a1a] rounded-3xl p-8 md:p-16 h-64 md:h-96 flex items-center justify-center animate-scale-in">
              <img
                src="/Traydia bpo logo.JPG"
                alt="TRAYDIA BPO"
                className="h-48 md:h-80 w-auto object-contain filter drop-shadow-2xl hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-center">
            <div className="bg-[#1a1a1a] rounded-3xl p-8 md:p-16 h-64 md:h-96 flex items-center justify-center animate-scale-in border border-gray-200">
              <img
                src="/traydia DevWorks logo (4).png"
                alt="TRAYDIA DevWorks"
                className="h-48 md:h-80 w-auto object-contain filter drop-shadow-2xl hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="animate-slide-in-right">
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-gray-600 to-gray-800 rounded-full"></div>
                <h3 className="text-xl md:text-5xl font-bold text-black tracking-tight">TRAYDIA DevWorks</h3>
              </div>
              <p className="text-sm md:text-lg text-gray-700 mb-4 md:mb-8 leading-relaxed font-light">
                Cutting-edge technology solutions driving digital transformation.
              </p>
              <ul className="space-y-2 md:space-y-4 mb-6 md:mb-10">
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-1">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Custom Software Development</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-2">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Web & Mobile Applications</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-3">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Cloud Solutions & Infrastructure</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-4">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Digital Transformation Consulting</span>
                </li>
              </ul>
              <button className="bg-white text-black px-6 md:px-8 py-2 md:py-3 text-sm md:text-base rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-gray-200 shadow-lg">
                Learn More
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-center">
            <div className="order-2 lg:order-1 animate-slide-in-left">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-gray-600 to-gray-800 rounded-full"></div>
                <h3 className="text-xl md:text-5xl font-bold text-black tracking-tight">TRAYDIA MediaWorks</h3>
              </div>
              <p className="text-sm md:text-lg text-gray-700 mb-4 md:mb-8 leading-relaxed font-light">
                Premium creative services elevating your brand through visual excellence.
              </p>
              <ul className="space-y-2 md:space-y-4 mb-6 md:mb-10">
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-1">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Professional Video Production</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-2">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Advanced Video Editing</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-3">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Graphic Design & Branding</span>
                </li>
                <li className="flex items-center gap-3 text-gray-800 animate-fade-in-up stagger-4">
                  <CheckCircle size={24} className="text-gray-600 flex-shrink-0" />
                  <span className="font-light">Animation & Motion Graphics</span>
                </li>
              </ul>
              <button className="bg-white text-black px-6 md:px-8 py-2 md:py-3 text-sm md:text-base rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-gray-200 shadow-lg">
                Learn More
              </button>
            </div>
            <div className="order-1 lg:order-2 bg-[#1a1a1a] rounded-3xl p-8 md:p-16 h-64 md:h-96 flex items-center justify-center animate-scale-in">
              <img
                src="/TRAYDIA MEDIA WORKS LOGO  copy.png"
                alt="TRAYDIA MediaWorks"
                className="h-48 md:h-80 w-auto object-contain filter drop-shadow-2xl hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
