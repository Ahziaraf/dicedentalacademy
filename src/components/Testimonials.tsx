import { Star } from 'lucide-react';

interface Testimonial {
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    company: "TechFlow Industries",
    role: "Operations Director",
    content: "Traydia's BPO services transformed our customer support. The quality is exceptional and the team is incredibly responsive. Highly recommended!",
    rating: 5
  },
  {
    name: "James Chen",
    company: "Digital Enterprises Inc.",
    role: "CTO",
    content: "Their DevWorks division delivered our entire platform ahead of schedule. Professional, skilled, and a pleasure to work with throughout the project.",
    rating: 5
  },
  {
    name: "Emma Rodriguez",
    company: "Creative Brands Co.",
    role: "Marketing Manager",
    content: "Traydia MediaWorks created stunning video content that elevated our brand significantly. The creative team truly understands storytelling.",
    rating: 5
  },
  {
    name: "Michael Patel",
    company: "Global Solutions Ltd.",
    role: "Managing Director",
    content: "Partnering with Traydia LLC gave us access to world-class services across all divisions. They're a true one-stop solution for business excellence.",
    rating: 5
  },
  {
    name: "Lisa Anderson",
    company: "Innovation Partners",
    role: "CEO",
    content: "The professionalism and dedication Traydia brings to every project is outstanding. They've become an integral part of our success story.",
    rating: 5
  },
  {
    name: "David Thompson",
    company: "Enterprise Group",
    role: "VP Business Development",
    content: "Outstanding service quality and competitive pricing. Traydia LLC consistently delivers results that exceed expectations.",
    rating: 5
  }
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm  border border-white/10 p-8 rounded-xl hover:bg-white/10 transition-all">
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
        ))}
      </div>
      <p className="text-gray-300 mb-6 leading-relaxed">
        "{testimonial.content}"
      </p>
      <div>
        <h4 className="text-white font-semibold">{testimonial.name}</h4>
        <p className="text-gray-400 text-sm">{testimonial.role}</p>
        <p className="text-gray-500 text-sm">{testimonial.company}</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight text-center">
          What Our <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">Clients Say</span>
        </h2>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto text-center mb-16">
          Trusted by leading companies worldwide for exceptional service quality and transformative results.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-300 mb-6">Join hundreds of satisfied clients worldwide</p>
          <button className="bg-white rounded-full text-black px-8 py-4  font-semibold hover:bg-gray-200 transition-all transform hover:scale-105">
            Start Your Journey With Us
          </button>
        </div>
      </div>
    </section>
  );
}
