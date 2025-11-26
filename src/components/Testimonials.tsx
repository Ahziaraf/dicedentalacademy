import { Star, Quote } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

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
    name: "Sarah Mitchell",
    company: "TechFlow Industries",
    role: "Operations Director",
    content: "TRAYDIA's BPO services transformed our customer support. The quality is exceptional and the team is incredibly responsive. Highly recommended!",
    rating: 5,
    avatar: "SM"
  },
  {
    name: "James Chen",
    company: "Digital Enterprises Inc.",
    role: "CTO",
    content: "Their DevWorks division delivered our entire platform ahead of schedule. Professional, skilled, and a pleasure to work with throughout the project.",
    rating: 5,
    avatar: "JC"
  },
  {
    name: "Emma Rodriguez",
    company: "Creative Brands Co.",
    role: "Marketing Manager",
    content: "TRAYDIA MediaWorks created stunning video content that elevated our brand significantly. The creative team truly understands storytelling.",
    rating: 5,
    avatar: "ER"
  },
  {
    name: "Michael Patel",
    company: "Global Solutions Ltd.",
    role: "Managing Director",
    content: "Partnering with TRAYDIA LLC gave us access to world-class services across all divisions. They're a true one-stop solution for business excellence.",
    rating: 5,
    avatar: "MP"
  },
  {
    name: "Lisa Anderson",
    company: "Innovation Partners",
    role: "CEO",
    content: "The professionalism and dedication TRAYDIA brings to every project is outstanding. They've become an integral part of our success story.",
    rating: 5,
    avatar: "LA"
  },
  {
    name: "David Thompson",
    company: "Enterprise Group",
    role: "VP Business Development",
    content: "Outstanding service quality and competitive pricing. TRAYDIA LLC consistently delivers results that exceed expectations.",
    rating: 5,
    avatar: "DT"
  }
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });
  
  return (
    <div 
      ref={elementRef}
      className={`bg-gray-300 p-8 rounded-xl hover:bg-gray-400 transition-all h-full flex flex-col border border-gray-200 scroll-fade-up ${isVisible ? 'visible' : ''}`}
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
      <p className="text-gray-700 leading-relaxed flex-grow mb-6 italic">
        {testimonial.content}
      </p>

      {/* Avatar and info */}
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-semibold text-sm">
          {testimonial.avatar}
        </div>
        <div>
          <h4 className="text-black font-semibold">{testimonial.name}</h4>
          <p className="text-gray-600 text-sm">{testimonial.role}</p>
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
      <div className="text-gray-600 text-sm">{label}</div>
    </div>
  );
}

export default function Testimonials() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const statsAnimation = useScrollAnimation({ threshold: 0.2 });
  const ctaAnimation = useScrollAnimation({ threshold: 0.2 });

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-2xl md:text-6xl font-bold text-black mb-4 scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            What Our Clients Say
          </h2>
          <p className={`text-sm md:text-lg text-gray-600 max-w-2xl mx-auto scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            Trusted by leading companies worldwide for exceptional service quality and transformative results.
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
          className={`grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 py-8 border-y border-black scroll-fade-up ${statsAnimation.isVisible ? 'visible' : ''}`}
        >
          <CounterStat value={500} label="Happy Clients" suffix="+" />
          <CounterStat value={98} label="Satisfaction Rate" suffix="%" />
          <CounterStat value={1000} label="Projects Delivered" suffix="+" />
          <CounterStat value={24} label="Support Available" suffix="/7" />
        </div>

        {/* CTA */}
        <div 
          ref={ctaAnimation.elementRef}
          className={`text-center scroll-fade-up ${ctaAnimation.isVisible ? 'visible' : ''}`}
        >
          <p className="text-gray-700 mb-6">Ready to join our family of satisfied clients?</p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition-colors">
            Start Your Journey With Us →
          </button>
        </div>
      </div>
    </section>
  );
}
