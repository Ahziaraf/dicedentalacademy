import { Award, Target, Eye } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const storyAnimation = useScrollAnimation({ threshold: 0.2 });
  const ceoAnimation = useScrollAnimation({ threshold: 0.2 });
  const vision = useScrollAnimation({ threshold: 0.2 });
  const mission = useScrollAnimation({ threshold: 0.2 });
  const values = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="about" className="py-12 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="mb-8 md:mb-24">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-2xl md:text-7xl font-bold text-black mb-4 md:mb-6 tracking-tight scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            About <span className="text-gray-900">TRAYDIA LLC</span>
          </h2>
          <p className={`text-sm md:text-lg text-gray-700 max-w-3xl leading-relaxed font-light scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            Founded with a vision to revolutionize global business solutions, TRAYDIA LLC brings together expertise in customer relations, technology development, and creative media services under one unified platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 mb-8 md:mb-24">
          <div 
            ref={storyAnimation.elementRef}
            className={`scroll-slide-left ${storyAnimation.isVisible ? 'visible' : ''}`}
          >
            <h3 className="text-xl md:text-4xl font-bold text-black mb-3 md:mb-6">Our Story</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 font-light">
              TRAYDIA LLC was established by visionary entrepreneur Akif Abbasi with a singular mission: to provide comprehensive, world-class outsourcing and digital solutions to businesses worldwide. Starting as a boutique service provider, we've grown into a powerhouse spanning three dynamic divisions.
            </p>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
              Today, TRAYDIA LLC serves hundreds of global clients across multiple industries, delivering excellence through our customer-focused approach, cutting-edge technology, and creative innovation.
            </p>
          </div>

          <div 
            ref={ceoAnimation.elementRef}
            className={`p-6 md:p-10 rounded-3xl border bg-gray-300 scroll-scale ${ceoAnimation.isVisible ? 'visible' : ''}`}
          >
            <h3 className="text-lg md:text-3xl font-bold text-gray-700 mb-4 md:mb-8 text-center">CEO & Founder</h3>
            <div className="bg-gray-100 w-56 h-56 mx-auto rounded-2xl mb-8 flex items-center justify-center overflow-hidden border border-gray-300 shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src="/ceo_akif.jpeg"
                alt="Akif Abbasi"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <h4 className="text-xl md:text-3xl font-bold text-black mb-2 text-center">Akif Abbasi</h4>
            <p className="text-sm md:text-base text-blue-600 mb-4 font-semibold text-center">Founder & Chief Executive Officer</p>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light text-center">
              Akif Abbasi is a visionary leader with over two decades of experience in building scalable business solutions. His strategic direction has positioned TRAYDIA LLC as an industry leader in BPO, IT development, and media services.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          <div 
            ref={vision.elementRef}
            className={`bg-gray-300 p-6 md:p-10 rounded-3xl hover:bg-gray-300 transition-all duration-300 transform hover:scale-105 border border-gray-300 scroll-fade-up stagger-1 ${vision.isVisible ? 'visible' : ''}`}
          >
            <Eye size={32} className="text-gray-600 mb-6 md:w-10 md:h-10" />
            <h4 className="text-lg md:text-2xl font-bold text-black mb-4">Our Vision</h4>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
              To become the global leader in integrated business solutions, empowering companies worldwide with exceptional services that drive growth, innovation, and success.
            </p>
          </div>

          <div 
            ref={mission.elementRef}
            className={`bg-gray-300 p-6 md:p-10 rounded-3xl hover:bg-gray-300 transition-all duration-300 transform hover:scale-105 border border-gray-300 scroll-fade-up stagger-2 ${mission.isVisible ? 'visible' : ''}`}
          >
            <Target size={32} className="text-gray-600 mb-6 md:w-10 md:h-10" />
            <h4 className="text-lg md:text-2xl font-bold text-black mb-4">Our Mission</h4>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
              To deliver world-class outsourcing, development, and creative services with unwavering commitment to quality, integrity, and client success.
            </p>
          </div>

          <div 
            ref={values.elementRef}
            className={`bg-gray-300 p-6 md:p-10 rounded-3xl hover:bg-gray-300 transition-all duration-300 transform hover:scale-105 border border-gray-300 scroll-fade-up stagger-3 ${values.isVisible ? 'visible' : ''}`}
          >
            <Award size={32} className="text-gray-600 mb-6 md:w-10 md:h-10" />
            <h4 className="text-lg md:text-2xl font-bold text-black mb-4">Our Values</h4>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
              Excellence, reliability, innovation, and client-centricity guide every decision. We believe in building long-term partnerships based on trust and mutual success.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
