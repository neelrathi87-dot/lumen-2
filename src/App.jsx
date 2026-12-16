import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ChatDemo from './components/ChatDemo';
import FeaturesAndSteps from './components/FeaturesAndSteps';
import Pricing from './components/Pricing';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import FooterSignup from './components/FooterSignup';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('lumen_theme');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('lumen_theme', theme);
    } catch {
      // Ignore private browsing storage restrictions
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <ChatDemo />
        <FeaturesAndSteps />
        <Pricing />
        <TestimonialsAndFaq />
      </main>
      <FooterSignup />
    </>
  );
}
