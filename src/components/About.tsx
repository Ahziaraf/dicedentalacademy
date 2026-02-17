import { Award, Target, Eye, Users, BookOpen, Trophy } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function About() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const storyAnimation = useScrollAnimation({ threshold: 0.2 });
  const whyChooseAnimation = useScrollAnimation({ threshold: 0.2 });
  const vision = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  const mission = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  const values = useScrollAnimation({ threshold: 0.2, triggerOnce: false });

  return (
    <section id="about" className="py-12 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="mb-8 md:mb-24">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-2xl md:text-7xl font-bold text-gray-900 mb-4 md:mb-6 tracking-tight scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            About <span className="text-[#085567]">DICE Dental Academy</span>
          </h2>
          <p className={`text-sm md:text-lg text-gray-700 max-w-3xl leading-relaxed font-light scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            DICE Dental Academy, located in F-8 Markaz, Islamabad, is a premier dental training institute dedicated to advancing dental education through hands-on learning, modern technology, and international collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 mb-8 md:mb-24">
          <div 
            ref={storyAnimation.elementRef}
            className={`scroll-slide-left ${storyAnimation.isVisible ? 'visible' : ''}`}
          >
            <h3 className="text-xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-6">Our Excellence in Dental Education</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 font-light">
              DICE Dental Academy stands as a beacon of excellence in dental education in Pakistan. We combine comprehensive theoretical knowledge with extensive clinical practice, preparing dentists for both local excellence and international practice.
            </p>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4 font-light">
              Our state-of-the-art facility in the heart of Islamabad provides an ideal learning environment where aspiring dentists gain hands-on experience with modern equipment, advanced techniques, and real patient interactions under expert supervision.
            </p>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed font-light">
              With strong international partnerships and a faculty of experienced practitioners, DICE prepares students not just for exams, but for successful careers in dentistry worldwide.
            </p>
          </div>

          <div 
            ref={whyChooseAnimation.elementRef}
            className={`group bg-gradient-to-br from-gray-50 to-white hover:from-[#085567] hover:to-[#064451] p-6 md:p-10 rounded-3xl border border-gray-200 hover:border-[#085567] shadow-lg hover:shadow-2xl hover:shadow-[#085567]/50 cursor-pointer transition-all duration-500 scroll-scale ${whyChooseAnimation.isVisible ? 'visible' : ''} hover:animate-[rotate-wobble_0.6s_ease-in-out_infinite]`}
          >
            <h3 className="text-lg md:text-3xl font-bold text-gray-900 mb-4 md:mb-8">Why Choose DICE</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Users className="text-gray-600 group-hover:text-white mr-3 flex-shrink-0 mt-1 transition-colors duration-300" size={22} />
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-white mb-1 transition-colors duration-300">Experienced Faculty</h4>
                  <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">Learn from practicing dentists and international trainers</p>
                </div>
              </li>
              <li className="flex items-start">
                <BookOpen className="text-gray-600 group-hover:text-white mr-3 flex-shrink-0 mt-1 transition-colors duration-300" size={22} />
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-white mb-1 transition-colors duration-300">Hands-On Clinical Exposure</h4>
                  <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">Real patient cases and mannequin-based practice</p>
                </div>
              </li>
              <li className="flex items-start">
                <Trophy className="text-gray-600 group-hover:text-white mr-3 flex-shrink-0 mt-1 transition-colors duration-300" size={22} />
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-white mb-1 transition-colors duration-300">International Exam Preparation</h4>
                  <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">Dedicated training for ORE, Abu Dhabi, Canada, USA, and BDE</p>
                </div>
              </li>
              <li className="flex items-start">
                <Target className="text-gray-600 group-hover:text-white mr-3 flex-shrink-0 mt-1 transition-colors duration-300" size={22} />
                <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-white mb-1 transition-colors duration-300">Career Counseling & Mentorship</h4>
                  <p className="text-sm text-gray-600 group-hover:text-white/90 transition-colors duration-300">Complete guidance from enrollment to career placement</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8">
          <div 
            ref={vision.elementRef}
            className={`group bg-white hover:bg-gradient-to-br hover:from-[#085567] hover:to-[#064451] p-6 md:p-10 rounded-3xl hover:shadow-2xl hover:shadow-[#085567]/50 transition-all duration-500 transform hover:scale-105 border border-gray-200 hover:border-[#085567] cursor-pointer scroll-scale ${vision.isVisible ? 'visible' : ''}`}
          >
            <Eye size={32} className="text-gray-600 group-hover:text-white mb-6 md:w-10 md:h-10 transition-colors duration-300" />
            <h4 className="text-lg md:text-2xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">Our Vision</h4>
            <p className="text-sm md:text-base text-gray-700 group-hover:text-white/90 leading-relaxed font-light transition-colors duration-300">
              To prepare dentists for local excellence and international practice, becoming the leading dental training center in Pakistan and a recognized name globally.
            </p>
          </div>

          <div 
            ref={mission.elementRef}
            className={`group bg-white hover:bg-gradient-to-br hover:from-[#085567] hover:to-[#064451] p-6 md:p-10 rounded-3xl hover:shadow-2xl hover:shadow-[#085567]/50 transition-all duration-500 transform hover:scale-105 border border-gray-200 hover:border-[#085567] cursor-pointer scroll-scale ${mission.isVisible ? 'visible' : ''}`}
          >
            <Target size={32} className="text-gray-600 group-hover:text-white mb-6 md:w-10 md:h-10 transition-colors duration-300" />
            <h4 className="text-lg md:text-2xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">Our Mission</h4>
            <p className="text-sm md:text-base text-gray-700 group-hover:text-white/90 leading-relaxed font-light transition-colors duration-300">
              To provide comprehensive dental education combining clinical practice, academic excellence, and global exposure through modern technology and international collaboration.
            </p>
          </div>

          <div 
            ref={values.elementRef}
            className={`group bg-white hover:bg-gradient-to-br hover:from-[#085567] hover:to-[#064451] p-6 md:p-10 rounded-3xl hover:shadow-2xl hover:shadow-[#085567]/50 transition-all duration-500 transform hover:scale-105 border border-gray-200 hover:border-[#085567] cursor-pointer scroll-scale ${values.isVisible ? 'visible' : ''}`}
          >
            <Award size={32} className="text-gray-600 group-hover:text-white mb-6 md:w-10 md:h-10 transition-colors duration-300" />
            <h4 className="text-lg md:text-2xl font-bold text-gray-900 group-hover:text-white mb-4 transition-colors duration-300">Our Values</h4>
            <p className="text-sm md:text-base text-gray-700 group-hover:text-white/90 leading-relaxed font-light transition-colors duration-300">
              Excellence in education, integrity in practice, innovation in techniques, and dedication to producing skilled, confident dentists ready for global opportunities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
