import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BackgroundParticles from './components/BackgroundParticles';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import Skills from './components/Skills';
import Projects from './components/Projects';
import OnlineCV from './components/OnlineCV';
import Vision from './components/Vision';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [isLightMode, setIsLightMode] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize theme from system preference or default dark
  useEffect(() => {
    // We default to a highly optimized gorgeous futuristic cyber Dark Mode
    document.documentElement.classList.add('dark');
    document.body.classList.remove('light-mode');
  }, []);

  const handleToggleTheme = () => {
    setIsLightMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.remove('dark');
        document.body.classList.add('light-mode');
      } else {
        document.documentElement.classList.add('dark');
        document.body.classList.remove('light-mode');
      }
      return next;
    });
  };

  return (
    <div
      id="root-app-layout"
      className={`relative min-h-screen transition-colors duration-500 overflow-hidden ${
        isLightMode ? 'bg-[#fcfdfe] text-slate-900 light-theme' : 'bg-cyber-black text-slate-100'
      }`}
    >
      {/* Interactive premium custom cursor (Hidden on mobile) */}
      <CustomCursor />

      {/* Futuristic systems loading sequence */}
      {isLoading && (
        <LoadingScreen
          isLightMode={isLightMode}
          onComplete={() => setIsLoading(false)}
        />
      )}

      {/* Stellar responsive Background canvas */}
      <BackgroundParticles isLightMode={isLightMode} />

      {/* Core Portfolio Sections */}
      {!isLoading && (
        <div className="relative z-10 animate-fadeIn">
          {/* Adhesive Blurred Headbar */}
          <Navbar isLightMode={isLightMode} onToggleTheme={handleToggleTheme} />

          {/* Section folds */}
          <main id="primary-app-viewport">
            <Hero isLightMode={isLightMode} />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <About isLightMode={isLightMode} />
              
              <Journey isLightMode={isLightMode} />
              
              <Skills isLightMode={isLightMode} />
              
              <Projects isLightMode={isLightMode} />
              
              <OnlineCV isLightMode={isLightMode} />
            </div>

            <Vision isLightMode={isLightMode} />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <Contact isLightMode={isLightMode} />
            </div>
          </main>

          {/* Core Footer */}
          <Footer isLightMode={isLightMode} />
        </div>
      )}
    </div>
  );
}
