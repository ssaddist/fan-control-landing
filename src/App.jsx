import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CookieBanner from './components/CookieBanner.jsx';
import Hero from './sections/Hero.jsx';
import Features from './sections/Features.jsx';
import Gallery from './sections/Gallery.jsx';
import Modes from './sections/Modes.jsx';
import Requirements from './sections/Requirements.jsx';
import Install from './sections/Install.jsx';
import FAQ from './sections/FAQ.jsx';
import FinalCTA from './sections/FinalCTA.jsx';
import { useContent } from './lib/i18n.jsx';

export default function App() {
  const { site } = useContent();
  return (
    <>
      <a href="#main" className="skip-link">
        {site.skipLink}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Features />
        <Gallery />
        <Modes />
        <Requirements />
        <Install />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
