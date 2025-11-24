import { Award, Target, Eye } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-black/50 to-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-24">
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            About <span className="bg-gradient-to-r from-blue-300 via-white to-gray-400 bg-clip-text text-transparent">Traydia LLC</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl leading-relaxed font-light">
            Founded with a vision to revolutionize global business solutions, Traydia LLC brings together expertise in customer relations, technology development, and creative media services under one unified platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="animate-slide-in-left">
            <h3 className="text-4xl font-bold text-white mb-6">Our Story</h3>
            <p className="text-gray-300 leading-relaxed mb-4 font-light">
              Traydia LLC was established by visionary entrepreneur Akif Abbasi with a singular mission: to provide comprehensive, world-class outsourcing and digital solutions to businesses worldwide. Starting as a boutique service provider, we've grown into a powerhouse spanning three dynamic divisions.
            </p>
            <p className="text-gray-300 leading-relaxed font-light">
              Today, Traydia LLC serves hundreds of global clients across multiple industries, delivering excellence through our customer-focused approach, cutting-edge technology, and creative innovation.
            </p>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-10 rounded-3xl animate-scale-in">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">CEO & Founder</h3>
            <div className="bg-gradient-to-br from-white/15 to-white/5 w-56 h-56 mx-auto rounded-2xl mb-8 flex items-center justify-center overflow-hidden border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src="/ceo_akif.jpeg"
                alt="Akif Abbasi"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h4 className="text-3xl font-bold text-white mb-2 text-center">Akif Abbasi</h4>
            <p className="text-blue-400 mb-4 font-semibold text-center">Founder & Chief Executive Officer</p>
            <p className="text-gray-300 leading-relaxed font-light text-center">
              Akif Abbasi is a visionary leader with over two decades of experience in building scalable business solutions. His strategic direction has positioned Traydia LLC as an industry leader in BPO, IT development, and media services.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-10 rounded-3xl hover:from-white/15 hover:to-white/8 transition-all duration-300 transform hover:scale-105 animate-fade-in-up stagger-1">
            <Eye size={40} className="text-blue-400 mb-6" />
            <h4 className="text-2xl font-bold text-white mb-4">Our Vision</h4>
            <p className="text-gray-300 leading-relaxed font-light">
              To become the global leader in integrated business solutions, empowering companies worldwide with exceptional services that drive growth, innovation, and success.
            </p>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-10 rounded-3xl hover:from-white/15 hover:to-white/8 transition-all duration-300 transform hover:scale-105 animate-fade-in-up stagger-2">
            <Target size={40} className="text-purple-400 mb-6" />
            <h4 className="text-2xl font-bold text-white mb-4">Our Mission</h4>
            <p className="text-gray-300 leading-relaxed font-light">
              To deliver world-class outsourcing, development, and creative services with unwavering commitment to quality, integrity, and client success.
            </p>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-10 rounded-3xl hover:from-white/15 hover:to-white/8 transition-all duration-300 transform hover:scale-105 animate-fade-in-up stagger-3">
            <Award size={40} className="text-amber-400 mb-6" />
            <h4 className="text-2xl font-bold text-white mb-4">Our Values</h4>
            <p className="text-gray-300 leading-relaxed font-light">
              Excellence, reliability, innovation, and client-centricity guide every decision. We believe in building long-term partnerships based on trust and mutual success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
