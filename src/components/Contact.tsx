import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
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
    <section id="contact" className="py-32 bg-gradient-to-b from-black to-black/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-24">
          <h2 className="text-6xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Get in <span className="bg-gradient-to-r from-blue-300 via-white to-gray-400 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto font-light">
            Ready to elevate your business? Contact our team today and discover how Traydia LLC can transform your operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="animate-slide-in-left">
            <h3 className="text-4xl font-bold text-white mb-12">Contact Information</h3>

            <div className="space-y-8 mb-12">
              <div className="flex gap-5 animate-fade-in-up stagger-1">
                <div className="bg-gradient-to-br from-blue-500/30 to-blue-600/20 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300">
                  <Mail size={32} className="text-blue-300" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Email</h4>
                  <p className="text-gray-300 font-light">akif@traydia.com</p>
                </div>
              </div>

              <div className="flex gap-5 animate-fade-in-up stagger-2">
                <div className="bg-gradient-to-br from-purple-500/30 to-purple-600/20 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-purple-400/50 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300">
                  <Phone size={32} className="text-purple-300" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Phone</h4>
                  <p className="text-gray-300 font-light">+1 (702) 761-0192</p>
                </div>
              </div>

              <div className="flex gap-5 animate-fade-in-up stagger-3">
                <div className="bg-gradient-to-br from-amber-500/30 to-amber-600/20 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-amber-400/50 hover:shadow-lg hover:shadow-amber-500/50 transition-all duration-300">
                  <MessageCircle size={32} className="text-amber-300" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">WhatsApp</h4>
                  <p className="text-gray-300 font-light">+1 (669) 360-4081</p>
                </div>
              </div>

              <div className="flex gap-5 animate-fade-in-up stagger-4">
                <div className="bg-gradient-to-br from-emerald-500/30 to-emerald-600/20 w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 border border-emerald-400/50 hover:shadow-lg hover:shadow-emerald-500/50 transition-all duration-300">
                  <MapPin size={32} className="text-emerald-300" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white mb-2">Headquarters</h4>
                  <p className="text-gray-300 font-light">75 E 3rd St</p>
                  <p className="text-gray-300 font-light">Sheridan, Wyoming, USA</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-8 rounded-3xl animate-scale-in">
              <h4 className="text-2xl font-bold text-white mb-6">Business Hours</h4>
              <div className="space-y-3 text-gray-300 font-light">
                <p>Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                <p>Saturday: 10:00 AM - 4:00 PM PST</p>
                <p>Sunday: Available for Emergencies</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 p-12 rounded-3xl animate-slide-in-right">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-semibold mb-3 text-sm tracking-wide">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/10 border border-white/30 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all duration-300 font-light"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-white font-semibold mb-3 text-sm tracking-wide">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/30 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all duration-300 font-light"
                  placeholder="Your company"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-semibold mb-3 text-sm tracking-wide">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/10 border border-white/30 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all duration-300 font-light"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-semibold mb-3 text-sm tracking-wide">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-white/10 border border-white/30 rounded-lg px-5 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/60 focus:bg-white/15 transition-all duration-300 resize-none font-light"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/50"
              >
                Send Message
                <Send size={20} />
              </button>

              {submitted && (
                <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/50 text-green-300 p-4 rounded-lg text-center font-light">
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
