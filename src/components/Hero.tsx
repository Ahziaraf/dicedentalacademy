import { ArrowRight, Globe, Code, Video } from 'lucide-react';
import { useEffect, useRef, ReactNode } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface DivisionCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  logoPlaceholder: string;
  logoUrl?: string;
  delay?: string;
}

function DivisionCard({ title, description, icon, logoPlaceholder, logoUrl, delay = '' }: DivisionCardProps) {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });
  
  return (
    <div 
      ref={elementRef}
      className={`group bg-gray-300 p-4 md:p-8 rounded-2xl hover:from-gray-50 hover:to-gray-100 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl hover:shadow-gray-300/50 cursor-pointer overflow-hidden border border-gray-200 hover:border-gray-300 relative scroll-fade-up ${isVisible ? 'visible' : ''} ${delay}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-100/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative mb-6">
        {logoUrl ? (
          <div className="relative h-32 flex items-center justify-center">
            <img
              src={logoUrl}
              alt={title}
              className="h-32 w-auto object-contain filter drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-500 group-hover:scale-110"
            />
          </div>
        ) : (
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-32 rounded-2xl flex items-center justify-center mx-auto group-hover:from-gray-100 group-hover:to-gray-200 transition-all duration-500 border border-gray-200 group-hover:border-gray-300">
            <div className="text-center">
              <div className="mb-2 transform group-hover:scale-110 transition-transform duration-500">{icon}</div>
              <div className="text-xs font-semibold text-gray-700 tracking-wider">{logoPlaceholder}</div>
            </div>
          </div>
        )}
      </div>
      <h3 className="text-xl font-bold text-gray-800 group-hover:text-black mb-3 tracking-tight transition-colors duration-300 relative">{title}</h3>
      <p className="text-gray-600 group-hover:text-gray-700 leading-relaxed text-sm font-light transition-colors duration-300 relative">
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
    <section id="home" className="relative min-h-screen pt-6 pb-4 md:pt-10 md:pb-6 flex items-center justify-center overflow-hidden bg-white">
      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden hidden md:block">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          style={{ objectPosition: 'left center' }}
        >
          <source src="/bg-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center mt-18 md:mt-26">
        <div>
          <h1 
            ref={titleAnimation.elementRef}
            className={`text-xl md:text-4xl lg:text-6xl font-bold text-black mb-4 md:mb-6 tracking-tight leading-tight mt-16 md:mt-0 scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            EMPOWERING TOMORROWŚ 
            <br />
            <span className="text-gray-900">
              INNOVATIONS
            </span>
          </h1>

          <p 
            ref={descriptionAnimation.elementRef}
            className={`text-sm md:text-2xl text-gray-700 mb-6 md:mb-12 max-w-3xl mx-auto leading-relaxed scroll-fade-up stagger-1 ${descriptionAnimation.isVisible ? 'visible' : ''}`}
          >
            TRAYDIA LLC delivers world-class BPO, IT development, and media services
            to elevate your business globally
          </p>

          <div 
            ref={buttonsAnimation.elementRef}
            className={`flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-16 scroll-fade-up stagger-2 ${buttonsAnimation.isVisible ? 'visible' : ''}`}
          >
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-black/90 transition-all transform hover:scale-105 flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              Get in Touch
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
            </button>
            <button 
              onClick={() => document.getElementById('divisions')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-black text-black px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-gray-100 transition-all text-sm sm:text-base"
            >
              Explore Our Services  
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 mt-8 md:mt-20">
            <DivisionCard
              title="TRAYDIA BPO"
              description="Customer service, care, and client relations management for global businesses"
              icon={<Globe size={32} className="text-gray-700" />}
              logoPlaceholder="BPO"
              logoUrl="/Traydia bpo logo.JPG"
              delay="stagger-1"
            />

            <DivisionCard
              title="TRAYDIA DevWorks"
              description="Cutting-edge IT and development services to power your digital transformation"
              icon={<Code size={32} className="text-gray-700" />}
              logoPlaceholder="DEV"
              logoUrl="/traydia DevWorks logo (4).png"
              delay="stagger-2"
            />

            <DivisionCard
              title="TRAYDIA MediaWorks"
              description="Professional video editing and graphic design to amplify your brand"
              icon={<Video size={32} className="text-gray-700" />}
              logoPlaceholder="MEDIA"
              logoUrl="/TRAYDIA MEDIA WORKS LOGO  copy.png"
              delay="stagger-3"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-gray-500 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
}
