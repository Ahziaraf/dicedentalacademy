import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const emailCard = useScrollAnimation({ threshold: 0.2 });
  const phoneCard = useScrollAnimation({ threshold: 0.2 });
  const whatsappCard = useScrollAnimation({ threshold: 0.2 });
  const locationCard = useScrollAnimation({ threshold: 0.2 });
  const hoursCard = useScrollAnimation({ threshold: 0.2 });
  const formAnimation = useScrollAnimation({ threshold: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', company: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="py-12 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-24">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-2xl md:text-7xl font-bold text-black mb-3 md:mb-6 tracking-tight scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            Get in <span className="text-gray-900">Touch</span>
          </h2>
          <p className={`text-sm md:text-lg text-gray-700 max-w-3xl mx-auto font-light scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            Ready to elevate your business? Contact our team today and discover how TRAYDIA LLC can transform your operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
          <div>
            <h3 className={`text-xl md:text-4xl font-bold text-black mb-6 md:mb-12 scroll-fade-up ${emailCard.isVisible ? 'visible' : ''}`}>Contact Information</h3>

            <div className="space-y-8 mb-12">
              <div 
                ref={emailCard.elementRef}
                className={`flex gap-5 scroll-fade-up stagger-1 ${emailCard.isVisible ? 'visible' : ''}`}
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all duration-300">
                  <Mail size={32} className="text-gray-700" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">Email</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">akif@traydia.com</p>
                </div>
              </div>

              <div 
                ref={phoneCard.elementRef}
                className={`flex gap-5 scroll-fade-up stagger-2 ${phoneCard.isVisible ? 'visible' : ''}`}
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all duration-300">
                  <Phone size={32} className="text-gray-700" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">Phone</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">+1 (702) 761-0192</p>
                </div>
              </div>

              <div 
                ref={whatsappCard.elementRef}
                className={`flex gap-5 scroll-fade-up stagger-3 ${whatsappCard.isVisible ? 'visible' : ''}`}
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all duration-300">
                  <MessageCircle size={32} className="text-gray-700" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">WhatsApp</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">+1 (669) 360-4081</p>
                </div>
              </div>

              <div 
                ref={locationCard.elementRef}
                className={`flex gap-5 scroll-fade-up stagger-4 ${locationCard.isVisible ? 'visible' : ''}`}
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all duration-300">
                  <MapPin size={32} className="text-gray-700" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">Headquarters</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">75 E 3rd St</p>
                  <p className="text-sm md:text-base text-gray-700 font-light">Sheridan, Wyoming, USA</p>
                </div>
              </div>
            </div>

            <div 
              ref={hoursCard.elementRef}
              className={`bg-gray-300 border-2 p-5 md:p-8 rounded-3xl scroll-scale ${hoursCard.isVisible ? 'visible' : ''}`}
            >
              <h4 className="text-lg md:text-2xl font-bold text-black mb-6">Business Hours</h4>
              <div className="space-y-3 text-sm md:text-base text-gray-700 font-light">
                <p>Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                <p>Saturday: 10:00 AM - 4:00 PM PST</p>
                <p>Sunday: Available for Emergencies</p>
              </div>
            </div>
          </div>

          <div 
            ref={formAnimation.elementRef}
            className={`bg-white border border-gray-300 p-12 rounded-3xl scroll-slide-right ${formAnimation.isVisible ? 'visible' : ''}`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-black font-semibold mb-3 text-sm tracking-wide">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-5 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-gray-500 focus:bg-white transition-all duration-300 font-light"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-black font-semibold mb-3 text-sm tracking-wide">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-5 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-gray-500 focus:bg-white transition-all duration-300 font-light"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-black font-semibold mb-3 text-sm tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-5 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-gray-500 focus:bg-white transition-all duration-300 font-light"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-black font-semibold mb-3 text-sm tracking-wide">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-5 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-gray-500 focus:bg-white transition-all duration-300 resize-none font-light"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-black/90 flex items-center justify-center gap-2 shadow-lg"
              >
                Send Message
                <Send size={20} />
              </button>

              {submitted && (
                <div className="bg-gray-100 border border-gray-400 text-gray-700 p-4 rounded-lg text-center font-light">
                  Thank you! We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
