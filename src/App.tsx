import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import MembershipPlans from './components/MembershipPlans';
import Services from './components/Services';
import Trainers from './components/Trainers';
import BMICalculator from './components/BMICalculator';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Schedule from './components/Schedule';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <MembershipPlans />
      <Services />
      <Trainers />
      <BMICalculator />
      <Gallery />
      <Testimonials />
      <Schedule />
      <FAQ />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default App;
