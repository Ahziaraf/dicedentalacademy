import { CheckCircle, Globe2, Stethoscope, Award } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';

export default function Divisions() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const facilitiesLeft = useScrollAnimation({ threshold: 0.2 });
  const facilitiesRight = useScrollAnimation({ threshold: 0.2 });
  const examLeft = useScrollAnimation({ threshold: 0.2 });
  const examRight = useScrollAnimation({ threshold: 0.2 });
  const supportLeft = useScrollAnimation({ threshold: 0.2 });
  const supportRight = useScrollAnimation({ threshold: 0.2 });
  const navigate = useNavigate();

  return (
    <section id="facilities" className="py-12 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-24">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-2xl md:text-7xl font-bold text-black mb-3 md:mb-6 tracking-tight scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            Facilities & <span className="text-[#085567]">Global Pathways</span>
          </h2>
          <p className={`text-sm md:text-lg text-[#064451] max-w-2xl mx-auto font-light scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            World-class training facilities and comprehensive international exam preparation
          </p>
        </div>

        <div className="space-y-12 md:space-y-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-center">
            <div 
              ref={facilitiesLeft.elementRef}
              className={`order-2 lg:order-1 scroll-slide-left ${facilitiesLeft.isVisible ? 'visible' : ''}`}
            >
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-[#085567] to-[#043239] rounded-full"></div>
                <h3 className="text-xl md:text-5xl font-bold text-black tracking-tight">Training Facilities & Infrastructure</h3>
              </div>
              <p className="text-sm md:text-lg text-[#064451] mb-4 md:mb-8 leading-relaxed font-light">
                State-of-the-art training labs equipped with modern dental technology in the heart of Islamabad.
              </p>
              <ul className="space-y-2 md:space-y-4 mb-6 md:mb-10">
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-1 ${facilitiesLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Fully equipped training labs with latest equipment</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-2 ${facilitiesLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Mannequin-based exam practice stations</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-3 ${facilitiesLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Clinical setups for real patient treatment</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-4 ${facilitiesLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Digital dentistry tools & AI integration</span>
                </li>
              </ul>
              <button 
                onClick={() => navigate('/contact')}
                className="bg-[#085567] text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:bg-[#064451] hover:shadow-2xl shadow-lg"
              >
                Schedule a Visit
              </button>
            </div>
            <div 
              ref={facilitiesRight.elementRef}
              className={`order-1 lg:order-2 relative overflow-hidden rounded-3xl h-64 md:h-96 scroll-scale ${facilitiesRight.isVisible ? 'visible' : ''}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/facilities/clinic-interior.jpg)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20 flex items-center justify-center">
                <Stethoscope size={120} className="text-white/90" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-center">
            <div 
              ref={examLeft.elementRef}
              className={`relative overflow-hidden rounded-3xl h-64 md:h-96 border border-[#0a6b7d] scroll-scale ${examLeft.isVisible ? 'visible' : ''}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/facilities/global-training.jpg)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20 flex items-center justify-center">
                <Globe2 size={120} className="text-white/90" />
              </div>
            </div>
            <div 
              ref={examRight.elementRef}
              className={`scroll-slide-right ${examRight.isVisible ? 'visible' : ''}`}
            >
              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-[#085567] to-[#043239] rounded-full"></div>
                <h3 className="text-xl md:text-5xl font-bold text-black tracking-tight">International Licensing Pathways</h3>
              </div>
              <p className="text-sm md:text-lg text-[#064451] mb-4 md:mb-8 leading-relaxed font-light">
                Comprehensive preparation for global dental licensing exams and international practice.
              </p>
              <ul className="space-y-2 md:space-y-4 mb-6 md:mb-10">
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-1 ${examRight.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">ORE Part 1 & Part 2 (UK) preparation</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-2 ${examRight.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Abu Dhabi, Canada & USA licensing paths</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-3 ${examRight.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">BDE exam preparation & mock tests</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-4 ${examRight.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Exam simulations & clinical mock stations</span>
                </li>
              </ul>
              <button 
                onClick={() => navigate('/contact')}
                className="bg-[#085567] text-white px-6 md:px-8 py-2 md:py-3 text-sm md:text-base rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:bg-[#064451] hover:shadow-2xl shadow-lg"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 items-center">
            <div 
              ref={supportLeft.elementRef}
              className={`order-2 lg:order-1 scroll-slide-left ${supportLeft.isVisible ? 'visible' : ''}`}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-2 h-12 bg-gradient-to-b from-[#085567] to-[#043239] rounded-full"></div>
                <h3 className="text-xl md:text-5xl font-bold text-black tracking-tight">Student Support & Success</h3>
              </div>
              <p className="text-sm md:text-lg text-[#064451] mb-4 md:mb-8 leading-relaxed font-light">
                Complete guidance system from enrollment to career placement and international licensing.
              </p>
              <ul className="space-y-2 md:space-y-4 mb-6 md:mb-10">
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-1 ${supportLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Career counseling & pathway guidance</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-2 ${supportLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Flexible schedules for working dentists</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-3 ${supportLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">Exam mentoring & preparation support</span>
                </li>
                <li className={`flex items-center gap-3 text-[#043239] scroll-fade-up stagger-4 ${supportLeft.isVisible ? 'visible' : ''}`}>
                  <CheckCircle size={24} className="text-[#085567] flex-shrink-0" />
                  <span className="font-light">International certification assistance</span>
                </li>
              </ul>
              <button 
                onClick={() => navigate('/contact')}
                className="bg-[#085567] text-white px-6 md:px-8 py-2 md:py-3 text-sm md:text-base rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:bg-[#064451] hover:shadow-2xl shadow-lg"
              >
                Contact Us
              </button>
            </div>
            <div 
              ref={supportRight.elementRef}
              className={`order-1 lg:order-2 relative overflow-hidden rounded-3xl h-64 md:h-96 scroll-scale ${supportRight.isVisible ? 'visible' : ''}`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url(/facilities/student-support.jpg)' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20 flex items-center justify-center">
                <Award size={120} className="text-white/90" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
