import { Github, Globe, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface FooterProps {
  isLightMode: boolean;
}

export default function Footer({ isLightMode }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="app-footer"
      className={`border-t py-12 transition-colors duration-400 relative overflow-hidden ${
        isLightMode
          ? 'bg-slate-100 border-slate-200/55'
          : 'bg-[#04010d]/90 border-white/5'
      }`}
    >
      {/* Footer background structural matrix overlay */}
      <div className="absolute inset-0 bg-grid-cyber opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Trademark information & Brand Label */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <div className="font-orbitron font-extrabold text-sm tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-silver to-slate-400 uppercase">
              RESA ALFARIZII
            </div>
            <p className="font-mono text-[9px] text-slate-500 uppercase tracking-widest leading-relaxed">
              © {year} RESA_ALFARIZII_NETWORKS VERSION 1.0.0. ALL RIGHTS RESERVED.
            </p>
          </div>

          {/* Sincere credits */}
          <div className="flex items-center gap-1.5 font-sans text-[11px] text-slate-400 font-light select-none">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-current animate-pulse bg-transparent border-0" />
            <span>& AI systems in Indonesia</span>
          </div>

          {/* Social icons short list */}
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile Link"
              className="text-slate-500 hover:text-cyber-blue transition-colors duration-300 transform hover:scale-110 cursor-pointer"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram Profile Link"
              className="text-slate-500 hover:text-cyber-purple transition-colors duration-300 transform hover:scale-110 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
