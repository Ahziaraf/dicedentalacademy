import { Clock, Users, Award, Sparkles, Microscope, Heart, Brush, Crown, Zap } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';

interface CourseCardProps {
  title: string;
  description: string;
  duration: string;
  icon: React.ReactNode;
  highlights: string[];
  featured?: boolean;
  delay?: string;
  enableHover?: boolean;
}

function CourseCard({ title, description, duration, icon, highlights, featured = false, delay = '', enableHover = false }: CourseCardProps) {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  const navigate = useNavigate();
  
  return (
    <div
      ref={elementRef}
      className={`group ${featured ? 'bg-gradient-to-br from-[#085567] to-[#064451] text-white' : 'bg-white'} ${enableHover && !featured ? 'hover:bg-gradient-to-br hover:from-[#085567] hover:to-[#064451]' : ''} p-6 md:p-8 rounded-2xl border ${featured ? 'border-[#064451]' : 'border-gray-200'} ${enableHover ? 'hover:border-[#085567] hover:shadow-2xl hover:shadow-[#085567]/50 cursor-pointer' : 'hover:shadow-2xl'} transition-all duration-500 transform hover:scale-105 scroll-scale ${isVisible ? 'visible' : ''} ${delay} ${featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      <div className={`${featured ? 'bg-white/20' : 'bg-gray-100'} ${enableHover && !featured ? 'group-hover:bg-[#085567]' : ''} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300`}>
        {icon}
      </div>
      
      <h3 className={`text-xl md:text-2xl font-bold mb-3 ${featured ? 'text-white' : enableHover ? 'text-gray-900 group-hover:text-white' : 'text-gray-900'} transition-colors duration-300`}>
        {title}
      </h3>
      
      <div className="flex items-center gap-2 mb-4">
        <Clock size={18} className={`${featured ? 'text-gray-200' : enableHover ? 'text-gray-600 group-hover:text-white' : 'text-gray-600'} transition-colors duration-300`} />
        <span className={`text-sm font-medium ${featured ? 'text-gray-100' : enableHover ? 'text-gray-600 group-hover:text-white' : 'text-gray-600'} transition-colors duration-300`}>{duration}</span>
      </div>
      
      <p className={`${featured ? 'text-gray-50' : enableHover ? 'text-gray-600 group-hover:text-white/90' : 'text-gray-600'} leading-relaxed mb-4 text-sm transition-colors duration-300`}>
        {description}
      </p>
      
      <div className="space-y-2 mb-6">
        {highlights.map((highlight, index) => (
          <div key={index} className="flex items-start">
            <Award size={16} className={`${featured ? 'text-gray-200' : enableHover ? 'text-gray-600 group-hover:text-white' : 'text-gray-600'} mr-2 flex-shrink-0 mt-0.5 transition-colors duration-300`} />
            <span className={`text-sm ${featured ? 'text-gray-50' : enableHover ? 'text-gray-600 group-hover:text-white/90' : 'text-gray-600'} transition-colors duration-300`}>{highlight}</span>
          </div>
        ))}
      </div>
      
      <button 
        onClick={() => navigate('/contact')}
        className={`w-full py-3 px-6 rounded-full font-semibold transition-all ${featured ? 'bg-white text-[#085567] hover:bg-[#e6f7f9]' : enableHover ? 'bg-[#085567] text-white group-hover:bg-white group-hover:text-[#085567]' : 'bg-[#085567] text-white hover:bg-[#064451]'}`}
      >
        Enroll Now
      </button>
    </div>
  );
}

export default function Courses() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const pgTitleAnimation = useScrollAnimation({ threshold: 0.2 });
  const aestheticTitleAnimation = useScrollAnimation({ threshold: 0.2 });
  const shortCourseTitleAnimation = useScrollAnimation({ threshold: 0.2 });
  const navigate = useNavigate();

  return (
    <section id="courses" className="py-12 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Main Title */}
        <div className="text-center mb-12 md:mb-20">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-3xl md:text-7xl font-bold text-gray-900 mb-4 md:mb-6 tracking-tight scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            Our <span className="text-[#085567]">Programs</span>
          </h2>
          <p className={`text-sm md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            Comprehensive training programs designed to elevate your dental practice and prepare you for global opportunities
          </p>
        </div>

        {/* Postgraduate Diplomas */}
        <div className="mb-16 md:mb-24">
          <h3 
            ref={pgTitleAnimation.elementRef}
            className={`text-2xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12 scroll-fade-up ${pgTitleAnimation.isVisible ? 'visible' : ''}`}
          >
            Postgraduate Diplomas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <CourseCard
              title="PG Diploma in Orthodontics"
              description="Master the art and science of orthodontic treatment with comprehensive theoretical knowledge and extensive hands-on practice."
              duration="12-18 Months"
              icon={<Microscope size={32} className="text-gray-600" />}
              highlights={[
                "Fixed & removable appliances",
                "Digital orthodontics & 3D planning",
                "Case studies and patient management",
                "International certification standards"
              ]}
              delay="stagger-1"
              enableHover={true}
            />
            
            <CourseCard
              title="PG Diploma in Aesthetic Dentistry"
              description="Transform smiles with advanced cosmetic procedures and aesthetic techniques used by top practitioners worldwide."
              duration="12 Months"
              icon={<Sparkles size={32} className="text-gray-600" />}
              highlights={[
                "Veneers and smile design",
                "Whitening and bonding techniques",
                "Digital smile makeovers",
                "Hands-on clinical practice"
              ]}
              delay="stagger-2"
              enableHover={true}
            />
            
            <CourseCard
              title="PG Diploma in Interceptive Orthodontics"
              description="Early intervention strategies for developing dentition to prevent complex orthodontic problems."
              duration="9-12 Months"
              icon={<Heart size={32} className="text-gray-600" />}
              highlights={[
                "Pediatric orthodontic assessment",
                "Growth & development analysis",
                "Functional appliances",
                "Preventive orthodontics"
              ]}
              delay="stagger-3"
              enableHover={true}
            />
          </div>
        </div>

        {/* One-Year Aesthetic Program with HSA */}
        <div className="mb-16 md:mb-24">
          <h3 
            ref={aestheticTitleAnimation.elementRef}
            className={`text-2xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12 scroll-fade-up ${aestheticTitleAnimation.isVisible ? 'visible' : ''}`}
          >
            Featured Program
          </h3>
          <div className="grid grid-cols-1 gap-6 md:gap-8">
            <CourseCard
              title="One-Year Aesthetic Dentistry Program (in collaboration with HSA)"
              description="An intensive, internationally recognized program covering advanced aesthetic and restorative dentistry with direct mentorship from HSA experts. This flagship program combines cutting-edge techniques, digital workflows, and extensive clinical experience."
              duration="12 Months | Full-Time"
              icon={<Brush size={36} className="text-gray-600" />}
              highlights={[
                "Advanced smile design and comprehensive aesthetic planning",
                "Veneers, crowns & bridges - from preparation to delivery",
                "Digital dentistry integration including CAD/CAM workflows",
                "Clinical cases with real patients under expert supervision",
                "International certification upon completion",
                "HSA faculty mentorship and global networking"
              ]}
              featured={true}
            />
          </div>
        </div>

        {/* Short & Advanced Clinical Courses */}
        <div>
          <h3 
            ref={shortCourseTitleAnimation.elementRef}
            className={`text-2xl md:text-4xl font-bold text-gray-900 mb-8 md:mb-12 scroll-fade-up ${shortCourseTitleAnimation.isVisible ? 'visible' : ''}`}
          >
            Short & Advanced Clinical Courses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <CourseCard
              title="Orthodontics & Clear Aligners"
              description="Modern aligner therapy and digital treatment planning for contemporary orthodontic practice."
              duration="3-6 Months"
              icon={<Microscope size={28} className="text-gray-600" />}
              highlights={[
                "Invisalign & clear aligner systems",
                "3D treatment planning software",
                "Patient case selection",
                "Marketing aesthetic orthodontics"
              ]}
              delay="stagger-1"
            />
            
            <CourseCard
              title="Advanced Endodontics"
              description="Master root canal therapy with modern techniques, rotary systems, and microscope use."
              duration="2-4 Months"
              icon={<Zap size={28} className="text-gray-600" />}
              highlights={[
                "Rotary endodontics",
                "Microscope-assisted procedures",
                "Complex anatomy management",
                "Obturation techniques"
              ]}
              delay="stagger-2"
            />
            
            <CourseCard
              title="Veneers & Smile Design"
              description="Create stunning smile transformations with porcelain veneers and comprehensive aesthetic planning."
              duration="1-3 Months"
              icon={<Sparkles size={28} className="text-gray-600" />}
              highlights={[
                "Minimal prep veneer techniques",
                "Digital smile design",
                "Color matching and cementation",
                "Patient communication skills"
              ]}
              delay="stagger-3"
            />
            
            <CourseCard
              title="Crown & Bridge"
              description="Comprehensive fixed prosthodontics training covering all aspects of indirect restorations."
              duration="2-4 Months"
              icon={<Crown size={28} className="text-gray-600" />}
              highlights={[
                "Preparation techniques",
                "Impression and temporization",
                "Material selection",
                "Cementation protocols"
              ]}
              delay="stagger-1"
            />
            
            <div className="md:col-span-2 flex justify-center">
              <div className="w-full max-w-md">
                <CourseCard
                  title="Complete Prosthodontics"
                  description="Removable and fixed prosthodontics including dentures, implant-supported prostheses, and full mouth rehabilitation."
                  duration="3-6 Months"
                  icon={<Users size={28} className="text-gray-600" />}
                  highlights={[
                    "Complete and partial dentures",
                    "Implant prosthodontics",
                    "Occlusion and TMJ",
                    "Full mouth rehabilitation"
                  ]}
                  delay="stagger-2"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 md:mt-24 text-center bg-gradient-to-r from-[#085567] to-[#064451] rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
            Ready to Advance Your Career?
          </h3>
          <p className="text-gray-100 mb-8 max-w-2xl mx-auto">
            Join DICE Dental Academy and gain the skills, confidence, and credentials to excel in dentistry locally and internationally.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/contact')}
              className="bg-white text-gray-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all transform hover:scale-105"
            >
              Schedule a Consultation
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-700 transition-all transform hover:scale-105 hover:shadow-xl"
            >
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
