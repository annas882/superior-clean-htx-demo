import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { config, formatRating } from './config';

export default function App() {
  useEffect(() => {
    document.title = `${config.businessName} | Professional ${config.industryLabel} in ${config.city}, ${config.state}`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        `${config.businessName} — trusted ${config.industryLabel.toLowerCase()} in ${config.city}, ${config.state}. ${formatRating(config.rating)}★ rated with ${config.reviewCount}+ reviews. Call ${config.phone} for a free quote!`
      );
    }
  }, []);

  return (
    <div className="font-sans antialiased text-text-primary bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
