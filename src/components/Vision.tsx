import { Quote, Sparkles, Navigation } from 'lucide-react';
import { HERO_BG_IMAGE } from '../data';

interface VisionProps {
  isLightMode: boolean;
}

export default function Vision({ isLightMode }: VisionProps) {
  return (
    <section
      id="vision"
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden py-24"
    >
      {/* Background Graphic Panel with deep gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG_IMAGE}
          alt="Future Cyberpunk City Skyline"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale-25"
        />
        {/* Soft, deep color tint block with radial darkness centering */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-cyber-black/75 to-cyber-black/85" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-cyan-950/10 to-cyber-black" />
      </div>

      {/* Cyber laser pulse light nodes */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyber-blue to-transparent filter blur-[0.5px]" />
      <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyber-purple to-transparent filter blur-[0.5px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        
        {/* Decorative Quote Icon tag */}
        <div className="inline-flex items-center justify-center p-3.5 rounded-full bg-cyber-blue/15 border border-cyber-blue/20 text-cyber-blue mb-8 animate-float shadow-[0_0_15px_rgba(0,240,255,0.2)]">
          <Quote className="w-6 h-6 rotate-180 animate-pulse" />
        </div>

        {/* Cinematic core vision quote */}
        <div className="space-y-6 max-w-4xl mx-auto">
          <h3 className="font-orbitron font-black text-xl sm:text-2xl tracking-[0.2em] text-cyan-200/90 uppercase">
            CREATOR VISION 2030
          </h3>

          <p className="font-space font-extrabold text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-amber-100 tracking-wide leading-relaxed text-shadow max-w-3xl mx-auto">
            “I want to build digital products that inspire people and create impact for the future.”
          </p>

          <p className="font-poppins text-xs sm:text-sm font-light text-slate-400 tracking-wider uppercase max-w-xl mx-auto pt-2 flex items-center justify-center gap-1.5 leading-relaxed">
            <Sparkles className="w-4 h-4 text-cyber-purple animate-pulse shrink-0" />
            <span>INCUBATING SOLUTIONS FOR THE INDONESIAN CREATIVE ECOSYSTEM</span>
          </p>
        </div>

        {/* Interactive Stats micro-panel widget */}
        <div className="mt-12 flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md w-full">
            <div className="p-4 rounded-xl cyber-glass border-white/5 flex flex-col justify-center items-center">
              <span className="font-orbitron font-extrabold text-base text-cyber-blue flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 rotate-45 text-cyber-blue" /> JAKARTA HUB
              </span>
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-1">Founding Ground</span>
            </div>
            
            <div className="p-4 rounded-xl cyber-glass border-white/5 flex flex-col justify-center items-center">
              <span className="font-orbitron font-extrabold text-base text-cyber-purple animate-pulse">
                DEC_2026
              </span>
              <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-1">Core Operational Genesis</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
