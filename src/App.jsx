import Navigation from './components/Navigation';
import Hero from './components/Hero';
import AboutStrip from './components/AboutStrip';
import FLNGProject from './components/FLNGProject';
import StatsBar from './components/StatsBar';
import BusinessAreas from './components/BusinessAreas';
import WhyVireon from './components/WhyVireon';
import CoreValues from './components/CoreValues';
import NewsSection from './components/NewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navigation />
      <Hero />
      <AboutStrip />
      <FLNGProject />
      <StatsBar />
      <BusinessAreas />
      <WhyVireon />
      <CoreValues />
      <NewsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
