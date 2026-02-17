import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const titleAnimation = useScrollAnimation({ threshold: 0.1 });
  const emailCard = useScrollAnimation({ threshold: 0.2 });
  const phoneCard = useScrollAnimation({ threshold: 0.2 });
  const whatsappCard = useScrollAnimation({ threshold: 0.2 });
  const locationCard = useScrollAnimation({ threshold: 0.2 });
  const hoursCard = useScrollAnimation({ threshold: 0.2 });
  const formAnimation = useScrollAnimation({ threshold: 0.2 });
  const mapAnimation = useScrollAnimation({ threshold: 0.2 });
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

      setSubmitted(true);
      setFormData({ name: '', company: '', email: '', message: '' });
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setTimeout(() => {
        setError(null);
      }, 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-24">
          <h2 
            ref={titleAnimation.elementRef}
            className={`text-2xl md:text-7xl font-bold text-black mb-3 md:mb-6 tracking-tight scroll-fade-up ${titleAnimation.isVisible ? 'visible' : ''}`}
          >
            Get in <span className="text-[#085567]">Touch</span>
          </h2>
          <p className={`text-sm md:text-lg text-gray-700 max-w-3xl mx-auto font-light scroll-fade-up stagger-1 ${titleAnimation.isVisible ? 'visible' : ''}`}>
            Ready to advance your dental career? Contact DICE Dental Academy today and discover how we can help you achieve your goals.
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
                  <Mail size={32} className="text-gray-600" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">Email</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">info@dicedentalacademy.com</p>
                </div>
              </div>

              <div 
                ref={phoneCard.elementRef}
                className={`flex gap-5 scroll-fade-up stagger-2 ${phoneCard.isVisible ? 'visible' : ''}`}
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all duration-300">
                  <Phone size={32} className="text-gray-600" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">Phone</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">+92 51 2345678</p>
                </div>
              </div>

              <div 
                ref={whatsappCard.elementRef}
                className={`flex gap-5 scroll-fade-up stagger-3 ${whatsappCard.isVisible ? 'visible' : ''}`}
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all duration-300">
                  <MessageCircle size={32} className="text-gray-600" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">WhatsApp</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">+92 300 1234567</p>
                </div>
              </div>

              <div 
                ref={locationCard.elementRef}
                className={`flex gap-5 scroll-fade-up stagger-4 ${locationCard.isVisible ? 'visible' : ''}`}
              >
                <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-gray-300 hover:border-gray-500 hover:bg-gray-50 transition-all duration-300">
                  <MapPin size={32} className="text-gray-600" />
                </div>
                <div>
                  <h4 className="text-base md:text-xl font-semibold text-black mb-2">Location</h4>
                  <p className="text-sm md:text-base text-gray-700 font-light">F-8 Markaz</p>
                  <p className="text-sm md:text-base text-gray-700 font-light">Islamabad, Pakistan</p>
                </div>
              </div>
            </div>

            <div 
              ref={hoursCard.elementRef}
              className={`bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 p-5 md:p-8 rounded-3xl scroll-scale ${hoursCard.isVisible ? 'visible' : ''}`}
            >
              <h4 className="text-lg md:text-2xl font-bold text-black mb-6">Office Hours</h4>
              <div className="space-y-3 text-sm md:text-base text-gray-700 font-light">
                <p>Monday - Friday: 9:00 AM - 6:00 PM PKT</p>
                <p>Saturday: 10:00 AM - 4:00 PM PKT</p>
                <p>Sunday: By Appointment Only</p>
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
                  Current Practice / Institution
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-5 py-3 text-black placeholder-gray-400 focus:outline-none focus:border-gray-500 focus:bg-white transition-all duration-300 font-light"
                  placeholder="Your practice or institution"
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
                  placeholder="Tell us about your training goals..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#085567] text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:bg-[#064451] flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {loading ? 'Sending...' : 'Send Message'}
                {!loading && <Send size={20} />}
              </button>

              {submitted && (
                <div className="bg-green-50 border border-green-400 text-green-700 p-4 rounded-lg text-center font-light">
                  ✓ Thank you! We'll get back to you soon.
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-400 text-red-700 p-4 rounded-lg text-center font-light">
                  ✗ {error}
                </div>
              )}
            </form>
          </div>
        </div>

        <div 
          ref={mapAnimation.elementRef}
          className={`mt-12 md:mt-16 scroll-fade-up ${mapAnimation.isVisible ? 'visible' : ''}`}
        >
          <h3 className="text-xl md:text-4xl font-bold text-black mb-6 md:mb-8 text-center">Visit Us</h3>
          <div className="w-full h-[300px] md:h-[450px] rounded-3xl overflow-hidden border-2 border-gray-200 shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.3428843266693!2d73.0406208!3d33.6973257!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfa8e1e4f5c9%3A0x4a8a8c8a8c8a8c8a!2sF-8%20Markaz%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DICE Dental Academy Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
