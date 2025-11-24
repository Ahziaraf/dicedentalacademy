import { CheckCircle } from 'lucide-react';

export default function Divisions() {
  return (
    <section id="divisions" className="py-32 bg-gradient-to-b from-black via-black to-black/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Our <span className="bg-gradient-to-r from-blue-300 via-white to-gray-400 bg-clip-text text-transparent">Three Divisions</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto font-light">
            Comprehensive solutions designed to transform your business
          </p>
        </div>

        <div className="space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 animate-slide-in-left">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full"></div>
                <h3 className="text-5xl font-bold text-white tracking-tight">Traydia BPO</h3>
              </div>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed font-light">
                Global customer service excellence powering businesses worldwide.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-1">
                  <CheckCircle size={24} className="text-blue-400 flex-shrink-0" />
                  <span className="font-light">Customer Support & Service</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-2">
                  <CheckCircle size={24} className="text-blue-400 flex-shrink-0" />
                  <span className="font-light">Client Relations Management</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-3">
                  <CheckCircle size={24} className="text-blue-400 flex-shrink-0" />
                  <span className="font-light">24/7 Multilingual Support</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-4">
                  <CheckCircle size={24} className="text-blue-400 flex-shrink-0" />
                  <span className="font-light">Quality Assurance Excellence</span>
                </li>
              </ul>
              <button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/50">
                Learn More
              </button>
            </div>
            <div className="order-1 lg:order-2 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-16 h-96 flex items-center justify-center animate-scale-in">
              <img
                src="/Traydia bpo logo.JPG"
                alt="Traydia BPO"
                className="h-80 w-auto object-contain filter drop-shadow-2xl hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-16 h-96 flex items-center justify-center animate-scale-in">
              <img
                src="/traydia DevWorks logo (4).png"
                alt="Traydia DevWorks"
                className="h-80 w-auto object-contain filter drop-shadow-2xl hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="animate-slide-in-right">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-purple-400 to-purple-600 rounded-full"></div>
                <h3 className="text-5xl font-bold text-white tracking-tight">Traydia DevWorks</h3>
              </div>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed font-light">
                Cutting-edge technology solutions driving digital transformation.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-1">
                  <CheckCircle size={24} className="text-purple-400 flex-shrink-0" />
                  <span className="font-light">Custom Software Development</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-2">
                  <CheckCircle size={24} className="text-purple-400 flex-shrink-0" />
                  <span className="font-light">Web & Mobile Applications</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-3">
                  <CheckCircle size={24} className="text-purple-400 flex-shrink-0" />
                  <span className="font-light">Cloud Solutions & Infrastructure</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-4">
                  <CheckCircle size={24} className="text-purple-400 flex-shrink-0" />
                  <span className="font-light">Digital Transformation Consulting</span>
                </li>
              </ul>
              <button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50">
                Learn More
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 animate-slide-in-left">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full"></div>
                <h3 className="text-5xl font-bold text-white tracking-tight">Traydia MediaWorks</h3>
              </div>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed font-light">
                Premium creative services elevating your brand through visual excellence.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-1">
                  <CheckCircle size={24} className="text-amber-400 flex-shrink-0" />
                  <span className="font-light">Professional Video Production</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-2">
                  <CheckCircle size={24} className="text-amber-400 flex-shrink-0" />
                  <span className="font-light">Advanced Video Editing</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-3">
                  <CheckCircle size={24} className="text-amber-400 flex-shrink-0" />
                  <span className="font-light">Graphic Design & Branding</span>
                </li>
                <li className="flex items-center gap-3 text-gray-200 animate-fade-in-up stagger-4">
                  <CheckCircle size={24} className="text-amber-400 flex-shrink-0" />
                  <span className="font-light">Animation & Motion Graphics</span>
                </li>
              </ul>
              <button className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/50">
                Learn More
              </button>
            </div>
            <div className="order-1 lg:order-2 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-3xl p-16 h-96 flex items-center justify-center animate-scale-in">
              <img
                src="/TRAYDIA MEDIA WORKS LOGO  copy.png"
                alt="Traydia MediaWorks"
                className="h-80 w-auto object-contain filter drop-shadow-2xl hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
