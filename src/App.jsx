import { useEffect } from 'react';
import ThemedNavbar from './components/themed/ThemedNavbar';
import ThemedHero from './components/themed/ThemedHero';
import ThemedWhyChooseUs from './components/themed/ThemedWhyChooseUs';
import ThemedAbout from './components/themed/ThemedAbout';
import ThemedServices from './components/themed/ThemedServices';
import ServiceAreas from './components/ServiceAreas';
import Contact from './components/Contact';
import ThemedReviews from './components/themed/ThemedReviews';
import ThemedFooter from './components/themed/ThemedFooter';
import BusinessCard from './components/BusinessCard';
import './App.css';

const CARD_PATHS = ['/card', '/ricardo', '/contact-card'];

function App() {
  const path = window.location.pathname.replace(/\/$/, '').toLowerCase();
  if (CARD_PATHS.includes(path)) {
    return <BusinessCard />;
  }

  return <MainSite />;
}

function MainSite() {
  useEffect(() => {
    // Scroll-triggered fade-in animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const elements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <ThemedNavbar />
      <main>
        <ThemedHero />
        <ThemedWhyChooseUs />
        <ThemedAbout />
        <ThemedServices />
        <ServiceAreas />
        <ThemedReviews />
        <Contact />
      </main>
      <ThemedFooter />
      <a href="https://wa.me/12896007660?text=Hi%20E%26E%2C%20I%27d%20like%20a%20quote%20for%20janitorial%20cleaning%20%2F%20superintendent%20coverage." target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" style={{position:'fixed',right:'18px',bottom:'18px',zIndex:1001,background:'#25D366',color:'#fff',padding:'14px 20px',borderRadius:'999px',fontWeight:700,boxShadow:'0 8px 24px rgba(0,0,0,.25)',textDecoration:'none'}}>WhatsApp Us</a>
    </div>
  );
}

export default App;
