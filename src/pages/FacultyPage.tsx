import { Users, Award, Globe2, GraduationCap, BookOpen, Stethoscope } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface FacultyMemberProps {
  name: string;
  title: string;
  specialization: string;
  image?: string;
  international?: boolean;
}

function FacultyCard({ name, title, specialization, image, international }: FacultyMemberProps) {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  
  return (
    <div 
      ref={elementRef}
      className={`relative overflow-hidden bg-white p-6 rounded-2xl border border-[#99dde6] hover:shadow-2xl transition-all duration-500 transform hover:scale-105 scroll-scale ${isVisible ? 'visible' : ''}`}
    >
      {image && (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </>
      )}
      
      <div className="relative z-10">
        <div className={`${image ? 'bg-white/20 backdrop-blur-sm' : 'bg-gradient-to-br from-[#085567] to-[#064451]'} w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4`}>
          <Users size={40} className="text-white" />
        </div>
        
        {international && (
          <div className="flex items-center justify-center gap-2 mb-2">
            <Globe2 size={16} className={image ? "text-white" : "text-[#085567]"} />
            <span className={`text-xs font-semibold ${image ? "text-white" : "text-[#085567]"}`}>International Faculty</span>
          </div>
        )}
        
        <h3 className={`text-xl font-bold text-center mb-2 ${image ? 'text-white' : 'text-[#043239]'}`}>{name}</h3>
        <p className={`text-center font-semibold mb-2 ${image ? 'text-white/90' : 'text-[#085567]'}`}>{title}</p>
        <p className={`text-center text-sm ${image ? 'text-white/80' : 'text-[#0a6b7d]'}`}>{specialization}</p>
      </div>
    </div>
  );
}

export default function FacultyPage() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const localFacultyAnimation = useScrollAnimation({ threshold: 0.2 });
  const internationalAnimation = useScrollAnimation({ threshold: 0.2 });
  const collaborationAnimation = useScrollAnimation({ threshold: 0.2 });
  const expertiseAnimation = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  const practiceAnimation = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  const standardsAnimation = useScrollAnimation({ threshold: 0.2, triggerOnce: false });

  const localFaculty = [
    {
      name: "Dr. Muhammad Ahmad",
      title: "Program Director",
      specialization: "Orthodontics & Dentofacial Orthopedics",
      image: "/faculty/dr-ahmad.jpg"
    },
    {
      name: "Dr. Sarah Khan",
      title: "Senior Instructor",
      specialization: "Aesthetic & Cosmetic Dentistry",
      image: "/faculty/dr-sarah.jpg"
    },
    {
      name: "Dr. Ali Hassan",
      title: "Clinical Supervisor",
      specialization: "Prosthodontics & Implantology",
      image: "/faculty/dr-ali.jpg"
    },
    {
      name: "Dr. Ayesha Malik",
      title: "Lead Faculty",
      specialization: "Endodontics & Restorative Dentistry",
      image: "/faculty/dr-ayesha.jpg"
    }
  ];

  const internationalFaculty = [
    {
      name: "Dr. James Wilson",
      title: "Visiting Professor",
      specialization: "Digital Dentistry & CAD/CAM",
      international: true,
      image: "/faculty/dr-james.jpg"
    },
    {
      name: "Dr. Emma Rodriguez",
      title: "International Trainer",
      specialization: "Advanced Smile Design",
      international: true,
      image: "/faculty/dr-emma.jpg"
    },
    {
      name: "Dr. David Chen",
      title: "Guest Lecturer",
      specialization: "Orthodontic Biomechanics",
      international: true,
      image: "/faculty/dr-david.jpg"
    }
  ];

  return (
    <section className="py-12 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <h1 
            ref={titleAnimation.elementRef}
            className={`text-3xl md:text-7xl font-bold text-[#043239] mb-4 md:mb-6 tracking-tight scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            Our <span className="text-[#085567]">Faculty</span>
          </h1>
          <p className={`text-sm md:text-lg text-[#064451] max-w-3xl mx-auto leading-relaxed scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            Learn from experienced practitioners, international experts, and dedicated educators committed to your success
          </p>
        </div>

        {/* Local Faculty */}
        <div className="mb-16 md:mb-24">
          <h2 
            ref={localFacultyAnimation.elementRef}
            className={`text-2xl md:text-4xl font-bold text-[#043239] mb-8 md:mb-12 scroll-fade-up ${localFacultyAnimation.isVisible ? 'visible' : ''}`}
          >
            Core Faculty Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {localFaculty.map((faculty, index) => (
              <FacultyCard key={index} {...faculty} />
            ))}
          </div>
        </div>

        {/* International Faculty */}
        <div className="mb-16 md:mb-24">
          <h2 
            ref={internationalAnimation.elementRef}
            className={`text-2xl md:text-4xl font-bold text-[#043239] mb-8 md:mb-12 scroll-fade-up ${internationalAnimation.isVisible ? 'visible' : ''}`}
          >
            International Trainers & Visiting Faculty
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {internationalFaculty.map((faculty, index) => (
              <FacultyCard key={index} {...faculty} />
            ))}
          </div>
        </div>

        {/* Collaborations */}
        <div 
          ref={collaborationAnimation.elementRef}
          className={`bg-gradient-to-br from-[#e6f7f9] to-white p-8 md:p-12 rounded-3xl border border-[#99dde6] scroll-fade-up ${collaborationAnimation.isVisible ? 'visible' : ''}`}
        >
          <h2 className="text-2xl md:text-4xl font-bold text-[#043239] mb-8 text-center">
            International Collaborations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#085567] to-[#064451] w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-white" />
              </div>
              <h3 className="font-bold text-[#043239] mb-2">HSA Partnership</h3>
              <p className="text-[#085567] text-sm">
                Exclusive collaboration for advanced aesthetic dentistry training
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#085567] to-[#064451] w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Globe2 size={32} className="text-white" />
              </div>
              <h3 className="font-bold text-[#043239] mb-2">Global Dental Academies</h3>
              <p className="text-[#085567] text-sm">
                Partnerships with leading international dental institutions
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-gradient-to-br from-[#085567] to-[#064451] w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={32} className="text-white" />
              </div>
              <h3 className="font-bold text-[#043239] mb-2">Licensing Body Trainers</h3>
              <p className="text-[#085567] text-sm">
                Direct access to examiners and trainers from ORE, DHA, and other licensing bodies
              </p>
            </div>
          </div>
        </div>

        {/* Why Our Faculty */}
        <div className="mt-16 md:mt-24">
          <h2 className="text-2xl md:text-4xl font-bold text-[#043239] mb-8 md:mb-12 text-center">
            Why Learn from DICE Faculty?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div 
              ref={expertiseAnimation.elementRef}
              className={`group bg-white hover:bg-gradient-to-br hover:from-[#085567] hover:to-[#064451] p-6 rounded-2xl border border-[#99dde6] hover:border-[#085567] hover:shadow-2xl hover:shadow-[#085567]/50 cursor-pointer transition-all duration-500 transform hover:scale-105 scroll-scale ${expertiseAnimation.isVisible ? 'visible' : ''}`}
            >
              <BookOpen size={32} className="text-[#085567] group-hover:text-white mb-4 transition-colors duration-300" />
              <h3 className="text-xl font-bold text-[#043239] group-hover:text-white mb-3 transition-colors duration-300">Diverse Expertise</h3>
              <p className="text-black group-hover:text-white/90 text-sm leading-relaxed transition-colors duration-300">
                Learn from specialists across all dental disciplines with years of practical experience
              </p>
            </div>
            
            <div 
              ref={practiceAnimation.elementRef}
              className={`group bg-white hover:bg-gradient-to-br hover:from-[#085567] hover:to-[#064451] p-6 rounded-2xl border border-[#99dde6] hover:border-[#085567] hover:shadow-2xl hover:shadow-[#085567]/50 cursor-pointer transition-all duration-500 transform hover:scale-105 scroll-scale ${practiceAnimation.isVisible ? 'visible' : ''}`}
            >
              <Stethoscope size={32} className="text-[#085567] group-hover:text-white mb-4 transition-colors duration-300" />
              <h3 className="text-xl font-bold text-[#043239] group-hover:text-white mb-3 transition-colors duration-300">Clinical Practice</h3>
              <p className="text-black group-hover:text-white/90 text-sm leading-relaxed transition-colors duration-300">
                All faculty members are active practitioners bringing real-world insights to training
              </p>
            </div>
            
            <div 
              ref={standardsAnimation.elementRef}
              className={`group bg-white hover:bg-gradient-to-br hover:from-[#085567] hover:to-[#064451] p-6 rounded-2xl border border-[#99dde6] hover:border-[#085567] hover:shadow-2xl hover:shadow-[#085567]/50 cursor-pointer transition-all duration-500 transform hover:scale-105 scroll-scale ${standardsAnimation.isVisible ? 'visible' : ''}`}
            >
              <Globe2 size={32} className="text-[#085567] group-hover:text-white mb-4 transition-colors duration-300" />
              <h3 className="text-xl font-bold text-[#043239] group-hover:text-white mb-3 transition-colors duration-300">Global Standards</h3>
              <p className="text-black group-hover:text-white/90 text-sm leading-relaxed transition-colors duration-300">
                Training aligned with international best practices and licensing requirements
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 md:mt-24 text-center bg-gradient-to-r from-[#085567] to-[#064451] rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
            Learn from the Best
          </h3>
          <p className="text-[#cceef2] mb-8 max-w-2xl mx-auto">
            Join DICE Dental Academy and benefit from personalized mentorship by experienced faculty
          </p>
          <button 
            onClick={() => window.location.href = '/contact'}
            className="bg-white text-[#085567] px-8 py-4 rounded-full font-semibold hover:bg-[#064451] hover:text-white transition-all transform hover:scale-105 hover:shadow-xl"
          >
            Meet Our Faculty
          </button>
        </div>
      </div>
    </section>
  );
}
