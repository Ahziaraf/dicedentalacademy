import { Star, Quote } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useNavigate } from 'react-router-dom';

interface Testimonial {
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Dr. Ayesha Khan",
    company: "ORE Qualified",
    role: "Orthodontics Graduate",
    content: "DICE Dental Academy transformed my career. The hands-on training and dedicated faculty helped me pass ORE Part 2 on my first attempt. Now practicing in London!",
    rating: 5,
    avatar: "AK"
  },
  {
    name: "Dr. Ahmed Hassan",
    company: "Abu Dhabi Licensed",
    role: "Aesthetic Dentistry Specialist",
    content: "The practical exposure at DICE was exceptional. From mannequin practice to real patient cases, everything prepared me perfectly for international licensing exams.",
    rating: 5,
    avatar: "AH"
  },
  {
    name: "Dr. Fatima Malik",
    company: "HSA Program Graduate",
    role: "Smile Design Specialist",
    content: "The one-year aesthetic dentistry program with HSA collaboration gave me skills that immediately elevated my practice. Worth every moment!",
    rating: 5,
    avatar: "FM"
  },
  {
    name: "Dr. Usman Ali",
    company: "Canada Pathway",
    role: "PG Orthodontics",
    content: "DICE's comprehensive approach to international exam preparation and clinical training made my journey to Canadian licensing smooth and successful.",
    rating: 5,
    avatar: "UA"
  },
  {
    name: "Dr. Sarah Iqbal",
    company: "UK Practicing Dentist",
    role: "Dental Surgeon",
    content: "The faculty's expertise and the state-of-the-art facilities at F-8 Markaz provided an ideal learning environment. Highly recommend DICE to all aspiring dentists.",
    rating: 5,
    avatar: "SI"
  },
  {
    name: "Dr. Hassan Raza",
    company: "BDE Certified",
    role: "Prosthodontics",
    content: "From career counseling to mock exams and clinical mentoring, DICE supported me every step of the way. Their international collaboration made all the difference.",
    rating: 5,
    avatar: "HR"
  }
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2, triggerOnce: false });
  
  return (
    <div 
      ref={elementRef}
      className={`bg-[#66ccd9] p-8 rounded-xl hover:bg-[#66ccd9] transition-all h-full flex flex-col border border-[#99dde6] scroll-scale ${isVisible ? 'visible' : ''}`}
    >
      {/* Quote icon */}
      <div className="mb-4">
        <Quote size={24} className="text-black/30" />
      </div>
      
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
        ))}
      </div>

      {/* Content */}
      <p className="text-[#064451] leading-relaxed flex-grow mb-6 italic">
        {testimonial.content}
      </p>

      {/* Avatar and info */}
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold text-sm">
          {testimonial.avatar}
        </div>
        <div>
          <h4 className="text-black font-semibold">{testimonial.name}</h4>
          <p className="text-[#085567] text-sm">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

function CounterStat({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = value / steps;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(increment * currentStep));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-bold text-black mb-1">
        {count}{suffix}
      </div>
      <div className="text-black text-sm">{label}</div>
    </div>
  );
}

export default function Testimonials() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const statsAnimation = useScrollAnimation({ threshold: 0.2 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.2 });
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-2xl md:text-6xl font-bold text-black mb-4 scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            Student <span className="text-[#085567]">Success Stories</span>
          </h2>
          <p className={`text-sm md:text-lg text-black max-w-2xl mx-auto scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            Hear from dentists who achieved their international career goals with DICE Dental Academy's comprehensive training.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>

        {/* Stats section */}
        <div 
          ref={statsAnimation.elementRef}
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 py-8 border-y border-[#085567] scroll-fade-up ${statsAnimation.isVisible ? 'visible' : ''}`}
        >
          <CounterStat value={300} label="Graduates Trained" suffix="+" />
          <CounterStat value={95} label="Exam Success Rate" suffix="%" />
          <CounterStat value={50} label="International Placements" suffix="+" />
          <CounterStat value={15} label="Years Experience" suffix="+" />
        </div>

        {/* CTA */}
        <div 
          ref={ctaAnimation.elementRef}
          className={`text-center scroll-fade-up ${ctaAnimation.isVisible ? 'visible' : ''}`}
        >
          <p className="text-black mb-6">Ready to advance your dental career with world-class training?</p>
          <button 
            onClick={() => navigate('/contact')}
            className="bg-[#085567] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#064451] transition-all transform hover:scale-105 hover:-translate-y-1 hover:shadow-2xl shadow-lg"
          >
            Start Your Journey Today →
          </button>
        </div>
      </div>
    </section>
  );
}
