import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Packages } from './components/Packages';
import { AddOns } from './components/AddOns';
import { MobileService } from './components/MobileService';
import { WhyChooseUs } from './components/WhyChooseUs';
import { InstagramGallery } from './components/InstagramGallery';
import { Testimonials } from './components/Testimonials';
import { BookingCTA } from './components/BookingCTA';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';
import { StickyBookButton } from './components/StickyBookButton';
import { useEffect } from 'react';

export default function App() {
  useEffect(() => {
    document.title = 'Woshed - Premium Mobile Car Detailing in Cape Town';
    
    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Professional mobile car detailing service in Cape Town. Premium wash, interior cleaning, and detailing packages delivered to your door. No water or electricity needed. Book now!');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Professional mobile car detailing service in Cape Town. Premium wash, interior cleaning, and detailing packages delivered to your door. No water or electricity needed. Book now!';
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Packages />
        <AddOns />
        <MobileService />
        <WhyChooseUs />
        <InstagramGallery />
        <Testimonials />
        <BookingCTA />
      </main>
      <Footer />
      <FloatingContact />
      <StickyBookButton />
    </div>
  );
}