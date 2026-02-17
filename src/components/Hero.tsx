import { ArrowRight, Microscope, GraduationCap, Globe2, Sparkles, BookOpen, Beaker } from 'lucide-react';
import { useEffect, useRef, ReactNode } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';

interface HighlightCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  delay?: string;
  featured?: boolean;
  animationType?: 'slide-left' | 'slide-right' | 'scale' | 'fade-up';
}

function HighlightCard({ title, description, icon, delay = '', featured = false, animationType = 'fade-up' }: HighlightCardProps) {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  
  const animationClass = animationType === 'slide-left' ? 'scroll-slide-left' : 
                         animationType === 'slide-right' ? 'scroll-slide-right' :
                         animationType === 'scale' ? 'scroll-scale' :
                         'scroll-fade-up';
  
  return (
    <div 
      ref={elementRef}
      className={`group bg-gradient-to-br from-[#e6f7f9] to-white hover:from-[#085567] hover:to-[#064451] p-6 md:p-8 rounded-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#085567]/50 cursor-pointer overflow-hidden border border-[#99dde6] hover:border-[#085567] relative ${animationClass} ${isVisible ? 'visible' : ''} ${delay}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#064451]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative mb-4">
        <div className="bg-gradient-to-br from-[#cceef2] to-[#e6f7f9] group-hover:from-[#085567] group-hover:to-[#0a6b7d] w-16 h-16 rounded-xl flex items-center justify-center transition-all duration-500">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold text-black group-hover:text-white mb-3 tracking-tight transition-colors duration-300 relative">{title}</h3>
      <p className="text-black group-hover:text-white/90 leading-relaxed text-sm font-light transition-colors duration-300 relative">
        {description}
      </p>
    </div>
  );
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const descriptionAnimation = useScrollAnimation({ threshold: 0.1 });
  const buttonsAnimation = useScrollAnimation({ threshold: 0.1 });
  const navigate = useNavigate();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set playback rate to slow down the video (0.3 = 30% speed, making it much slower)
    video.playbackRate = 0.4;

    // Handle smooth loop transition
    const handleTimeUpdate = () => {
      // When video is near the end (0.5 seconds before), prepare for smooth loop
      if (video.duration - video.currentTime < 0.5) {
        video.style.transition = 'opacity 0.5s ease-in-out';
      }
    };

    const handleEnded = () => {
      // Fade out slightly before looping
      video.style.opacity = '0.7';
      setTimeout(() => {
        video.currentTime = 0;
        video.play();
        video.style.opacity = '0.8';
      }, 100);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen pt-32 md:pt-40 pb-12 md:pb-16 flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/dental-clinic.mp4" type="video/mp4" />
      </video>

      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Decorative background pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <div>
          <h1 
            ref={titleAnimation.elementRef}
            className={`scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            <div className="text-xl md:text-3xl lg:text-4xl font-bold text-[#00BCD4] mb-3 md:mb-4 tracking-tight leading-tight drop-shadow-2xl hover:text-[#26C6DA] transition-colors duration-300 cursor-pointer">
              DICE Dental Academy
            </div>
            <div className="text-3xl md:text-5xl lg:text-7xl font-extrabold bg-gradient-to-r from-white via-[#cceef2] to-white bg-clip-text text-transparent tracking-tight leading-[1.1] mb-4 md:mb-6 drop-shadow-2xl hover:from-[#26C6DA] hover:via-white hover:to-[#26C6DA] transition-all duration-500 cursor-pointer">
              Shaping Skilled Dentists<br />for Pakistan & the World
            </div>
          </h1>

          <p 
            ref={descriptionAnimation.elementRef}
            className={`text-sm md:text-lg text-white/90 mb-6 md:mb-8 max-w-4xl mx-auto leading-relaxed font-normal drop-shadow-lg scroll-fade-up stagger-1 ${descriptionAnimation.isVisible ? 'visible' : ''}`}
          >
            Located in F-8 Markaz, Islamabad | Advanced Clinical & International Dental Training
          </p>

          <div 
            ref={buttonsAnimation.elementRef}
            className={`flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-16 scroll-fade-up stagger-2 ${buttonsAnimation.isVisible ? 'visible' : ''}`}
          >
            <button 
              onClick={() => navigate('/courses')}
              className="group bg-[#085567] text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-[#064451] hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-2 text-sm sm:text-base shadow-lg"
            >
              Explore Courses
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="bg-white text-[#043239] px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-[#064451] hover:text-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 text-sm sm:text-base shadow-lg border-2 border-white"
            >
              Apply Now
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="bg-white text-[#043239] px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-[#cceef2] hover:shadow-lg transition-all duration-300 border border-[#66ccd9] hover:border-[#66ccd9] transform hover:scale-105 hover:-translate-y-1 text-sm sm:text-base shadow-md"
            >
              Book Counseling
            </button>
          </div>

          <div className="mt-12 md:mt-16 text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4 drop-shadow-lg">
              Why Choose DICE Dental Academy?
            </h2>
            <p className="text-sm md:text-lg text-white/90 max-w-3xl mx-auto drop-shadow-lg">
              We offer a unique blend of practical training, expert guidance, and international standards
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mt-8 md:mt-12">
            <HighlightCard
              title="Hands-On Clinical Training"
              description="Real patient exposure combined with mannequin-based practice for comprehensive skill development"
              icon={<Microscope size={32} className="text-[#085567]" />}
              delay="stagger-1"
              animationType="slide-left"
            />

            <HighlightCard
              title="International Preparation"
              description="Expert guidance for ORE, Abu Dhabi, Canada, USA, and BDE licensing examinations"
              icon={<Globe2 size={32} className="text-[#085567]" />}
              delay="stagger-2"
              animationType="scale"
            />

            <HighlightCard
              title="Postgraduate Excellence"
              description="Advanced diplomas in Orthodontics, Aesthetic Dentistry, and specialized clinical courses"
              icon={<GraduationCap size={32} className="text-[#085567]" />}
              delay="stagger-3"
              animationType="slide-right"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mt-6 md:mt-12">
            <HighlightCard
              title="Mannequin-Based & Patient-Based Training"
              description="Practice techniques in a safe environment before working with real patients"
              icon={<Beaker size={32} className="text-[#085567]" />}
              delay="stagger-1"
              animationType="slide-left"
            />

            <HighlightCard
              title="Career Counseling & Mentorship"
              description="Personalized guidance to help you achieve your career goals in dentistry"
              icon={<BookOpen size={32} className="text-[#085567]" />}
              delay="stagger-2"
              animationType="scale"
            />

            <HighlightCard
              title="Our Promise"
              description="Learn Locally. Practice Confidently. Qualify Globally."
              icon={<Sparkles size={32} className="text-[#085567]" />}
              delay="stagger-3"
              animationType="slide-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
