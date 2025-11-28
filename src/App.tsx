import Hero from './components/Hero';
import Navigation from './components/Navigation';
import About from './components/About';
import Divisions from './components/Divisions';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <Divisions />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
