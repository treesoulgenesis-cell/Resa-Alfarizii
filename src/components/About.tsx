import { ArrowRight, User, Brain, ShieldCheck } from 'lucide-react';
import { PERSONAL_INFO, STATISTICS, PROFILE_IMAGE } from '../data';

interface AboutProps {
  isLightMode: boolean;
}

export default function About({ isLightMode }: AboutProps) {
  return (
    <section
      id="about"
      className="relative py-24 border-t border-transparent"
    >
      {/* Background glow orbs */}
      <div className="absolute top-1/2 left-3/4 -translate-y-1/2 w-80 h-80 rounded-full blur-[110px] pointer-events-none opacity-20 bg-cyber-purple animate-float" />
      <div className="absolute top-1/3 left-1/4 -translate-y-1/2 w-64 h-64 rounded-full blur-[90px] pointer-events-none opacity-15 bg-cyber-blue animate-float" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full animate-fadeIn transition-colors duration-500">
        
        {/* Section Heading Tag */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-purple text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            <User className="w-3.5 h-3.5" />
            <span>IDENTITY INDEX</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl tracking-wide uppercase text-white">
            ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple text-glow-blue">ME</span>
          </h2>
          <div className="cyber-divider w-24 mt-2" />
        </div>

        {/* Major Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Portrait Photo Media Column (Left) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm w-full">
              {/* External decorative glowing frame circles */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-cyber-blue via-cyber-purple to-indigo-500 blur opacity-40 group-hover:opacity-85 transition-opacity duration-500" />

              {/* Portrait container with glass parameters */}
              <div className="relative z-10 rounded-2xl overflow-hidden aspect-square border border-white/10 cyber-glass-glowing bg-black/50">
                <img
                  src={PROFILE_IMAGE}
                  alt={`${PERSONAL_INFO.name} - Future Startup Founder`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Cyber Scanline overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-blue/10 to-transparent w-full h-[200%] animate-scanline pointer-events-none" />

                {/* Subtitle banner on portrait */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-left">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-cyber-blue animate-pulse" />
                    <span className="font-orbitron text-xs tracking-widest font-bold text-white uppercase">RESA_ALFARIZII_V_1.0</span>
                  </div>
                  <p className="font-mono text-[9px] text-slate-400 uppercase tracking-widest mt-1">Founding Director of Digital Creations</p>
                </div>
              </div>

              {/* Multi-tier overlay tech nodes decoration */}
              <div className="absolute -top-4 -right-4 bg-cyber-black/80 border border-cyber-blue/30 rounded-lg p-2.5 z-20 text-center animate-float hidden md:block">
                <Brain className="w-5 h-5 text-cyber-blue mx-auto mb-1 animate-pulse" />
                <span className="font-mono text-[8px] text-white tracking-widest uppercase block">AI INTEGRATION</span>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-cyber-black/80 border border-cyber-purple/30 rounded-lg p-2.5 z-20 text-center animate-float hidden md:block" style={{ animationDelay: '1.5s' }}>
                <ShieldCheck className="w-5 h-5 text-cyber-purple mx-auto mb-1 animate-pulse" />
                <span className="font-mono text-[8px] text-white tracking-widest uppercase block">SECURE SYSTEM</span>
              </div>
            </div>
          </div>

          {/* Inspirational Description biography & Stats panel (Right) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="font-space text-2xl font-bold tracking-wide text-cyan-100 flex items-center gap-2">
              Building the Future Creator Economy 
            </h3>

            <p className={`font-poppins text-sm leading-relaxed font-light ${
              isLightMode ? 'text-slate-600' : 'text-slate-300'
            }`}>
              {PERSONAL_INFO.bio}
            </p>

            <p className={`font-poppins text-sm leading-relaxed font-light ${
              isLightMode ? 'text-slate-500' : 'text-slate-400'
            }`}>
              {PERSONAL_INFO.detailedBio}
            </p>

            {/* Statistics Dashboard grid layout */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {STATISTICS.map((stat, idx) => (
                <div
                  key={idx}
                  className={`relative p-4 rounded-xl border group hover:border-cyber-blue/30 transition-all duration-300 ${
                    isLightMode
                      ? 'bg-slate-50 border-slate-200'
                      : 'cyber-glass hover:bg-white/5 border-white/5'
                  }`}
                >
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-cyber-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="font-orbitron text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple tracking-normal leading-none mb-1 text-glow-blue">
                    {stat.value}
                  </div>
                  <div className="font-sans text-[11px] font-bold text-slate-300 leading-tight uppercase tracking-wider">
                    {stat.label}
                  </div>
                  <div className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-1">
                    {stat.suffix}
                  </div>
                </div>
              ))}
            </div>

            {/* Micro Call action */}
            <div className="pt-2">
              <a
                href="#cv"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-cyber-blue hover:text-cyber-purple transition-all duration-300 group cursor-pointer"
              >
                <span>Navigate to full multifunctional CV summary</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
