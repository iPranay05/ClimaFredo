import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import Products from '@/components/Products';
import WhyUs from '@/components/WhyUs';
import VehicleTypes from '@/components/VehicleTypes';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Products />
        <WhyUs />
        <VehicleTypes />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
