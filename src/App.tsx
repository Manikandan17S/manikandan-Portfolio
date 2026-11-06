import { MotionConfig } from 'framer-motion';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Cursor from './components/Cursor';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Stats from './components/Stats';
import Training from './components/Training';
import { ModeProvider } from './context/mode';

function App() {
  return (
    <ModeProvider>
      <MotionConfig reducedMotion="user">
        <div className="grain relative min-h-screen overflow-x-clip">
          <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black">
            Skip to content
          </a>
          <Cursor />
          <Navbar />
          <main>
            <Hero />
            <Stats />
            <About />
            <Projects />
            <Training />
            <Journey />
            <Skills />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ModeProvider>
  );
}

export default App;
