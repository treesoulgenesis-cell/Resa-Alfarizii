import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Rocket } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface NavbarProps {
  isLightMode: boolean;
  onToggleTheme: () => void;
}

export default function Navbar({ isLightMode, onToggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Journey', href: '#journey' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'CV', href: '#cv' },
    { name: 'Vision', href: '#vision' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background blur trigger
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Intersection Observer alternative for Active Link tracking
      const sections = navLinks.map(link => link.href.slice(1));
      let currentSection = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Give some padding buffer for active link toggle
          if (rect.top <= 160 && rect.bottom >= 160) {
            currentSection = section;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const offset = 80; // height of the navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-app-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? isLightMode
            ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
            : 'bg-cyber-black/85 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Personal Brand */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-cyber-blue to-cyber-purple flex items-center justify-center relative overflow-hidden transition-all duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              <Rocket className="w-4.5 h-4.5 text-white animate-pulse" />
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-orbitron font-black text-sm tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-silver to-slate-400 group-hover:text-cyber-blue transition-colors duration-300">
                RESA
              </span>
              <span className="font-sans text-[9px] font-medium tracking-widest uppercase text-cyber-purple">
                Future Founder
              </span>
            </div>
          </a>

          {/* Desktop Navigation Link Menu */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`px-3 py-2 rounded-md font-sans text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                    active
                      ? isLightMode
                        ? 'text-indigo-600 bg-indigo-50/50'
                        : 'text-cyber-blue text-glow-blue bg-white/5 border border-cyber-blue/10'
                      : isLightMode
                      ? 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Configuration Utilities: Theme Toggle & Burger */}
          <div className="flex items-center gap-2">
            
            {/* Theme Toggle Button */}
            <button
              id="theme-toggler"
              onClick={onToggleTheme}
              aria-label="Toggle Dark/Light Mode"
              className={`p-2.5 rounded-lg border transition-all duration-300 cursor-pointer ${
                isLightMode
                  ? 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
                  : 'bg-white/5 border-white/5 text-slate-300 hover:text-cyber-blue hover:border-cyber-blue/20 hover:shadow-[0_0_10px_rgba(0,240,255,0.15)]'
              }`}
            >
              {isLightMode ? (
                <Moon className="w-4 h-4 transition-transform duration-300 rotate-0 hover:rotate-12" />
              ) : (
                <Sun className="w-4 h-4 text-cyber-blue transition-transform duration-300 rotate-0 hover:rotate-45" />
              )}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2.5 rounded-lg border md:hidden transition-all duration-300 ${
                isLightMode
                  ? 'bg-slate-100 border-slate-200 text-slate-800'
                  : 'bg-white/5 border-white/5 text-slate-300 hover:text-cyber-blue'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu Panel Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-overlay-menu"
          className={`md:hidden absolute top-full left-0 w-full border-b backdrop-blur-xl transition-all duration-300 shadow-2xl ${
            isLightMode
              ? 'bg-white/95 border-slate-200'
              : 'bg-cyber-dark/95 border-white/5'
          }`}
        >
          <div className="px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto">
            {navLinks.map((link) => {
              const active = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`block px-4 py-3 rounded-lg text-sm font-semibold tracking-wide uppercase transition-all duration-200 ${
                    active
                      ? isLightMode
                        ? 'text-indigo-600 bg-indigo-50'
                        : 'text-cyber-blue text-glow-blue bg-white/5 border-l-2 border-cyber-blue pl-3'
                      : isLightMode
                      ? 'text-slate-700 hover:text-indigo-600 hover:bg-slate-50'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
