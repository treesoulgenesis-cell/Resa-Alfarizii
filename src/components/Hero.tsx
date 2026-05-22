import { useState, useEffect } from 'react';
import { ArrowRight, Download, MessageSquare, Terminal, Shield, Sparkles, TrendingUp, Cpu, Globe2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  isLightMode: boolean;
}

export default function Hero({ isLightMode }: HeroProps) {
  const [typedText, setTypedText] = useState('');
  const [loopIndex, setLoopIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const words = [
    'Generative AI Integrator',
    'Viral Content Creator',
    'Glassmorphic Web Designer',
    'Future SaaS Founder'
  ];

  // Typing effect hook
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = words[loopIndex % words.length];

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length - 1));
        setTypingSpeed(45); // faster deleting
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentWord.substring(0, typedText.length + 1));
        setTypingSpeed(110); // typing speed
      }, typingSpeed);
    }

    if (!isDeleting && typedText === currentWord) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setLoopIndex(loopIndex + 1);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, loopIndex]);

  // Handle smooth scroll clicks
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const [simulatedMetrics, setSimulatedMetrics] = useState<number[]>(
    Array.from({ length: 12 }, () => Math.floor(Math.random() * 40) + 50)
  );

  useEffect(() => {
    const metricInterval = setInterval(() => {
      setSimulatedMetrics((prev) => {
        const next = [...prev.slice(1), Math.floor(Math.random() * 44) + 52];
        return next;
      });
    }, 2800);
    return () => clearInterval(metricInterval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden"
    >
      {/* Cinematic grid background effect wrapping background particles */}
      <div className="absolute inset-0 bg-grid-cyber pointer-events-none" />

      {/* Cyber ambient glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-25 bg-cyber-blue animate-float" />
      <div className="absolute bottom-1/5 right-1/12 w-[450px] h-[450px] rounded-full blur-[130px] pointer-events-none opacity-20 bg-cyber-purple animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-12 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Metadata Left Side */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status chip tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyber-blue/10 border border-cyber-blue/20 text-cyber-blue text-xs font-semibold tracking-wider uppercase backdrop-blur-sm shadow-[0_0_15px_rgba(0,240,255,0.08)]">
              <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
              <span>INNOVATING FROM THE FUTURE • BATCH 2026</span>
            </div>

            {/* Giant Branding Title */}
            <div className="space-y-1">
              <h1 className="font-orbitron font-extrabold text-5xl sm:text-6xl md:text-7xl tracking-wide leading-none uppercase">
                <span className="block text-white">RESA</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue via-cyber-purple to-indigo-400 text-glow-blue">
                  ALFARIZII
                </span>
              </h1>
            </div>

            {/* Dynamic Slogan and Typewriter */}
            <div className="space-y-2">
              <h2 className="font-space text-lg sm:text-xl font-medium tracking-wide text-cyan-100">
                {PERSONAL_INFO.title}
              </h2>
              <div className="font-mono text-sm sm:text-base text-cyber-purple flex items-center gap-1.5 min-h-[1.5rem]">
                <Terminal className="w-4.5 h-4.5 text-cyber-purple animate-pulse shrink-0" />
                <span className="text-white font-semibold">
                  {typedText}
                </span>
                <span className="w-1.5 h-4.5 bg-cyber-blue animate-pulse" />
              </div>
            </div>

            {/* Ambitious Quote */}
            <p className={`font-poppins text-sm md:text-base font-light italic max-w-xl border-l-2 border-cyber-blue pl-4 py-1 ${
              isLightMode ? 'text-slate-600' : 'text-slate-400'
            }`}>
              "{PERSONAL_INFO.quote}"
            </p>

            {/* CTA Multi-Action Grid list */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-space text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-cyber-blue to-cyan-500 text-black hover:scale-103 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.4)] cursor-pointer active:scale-97"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollToSection('cv')}
                className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-space text-xs font-bold tracking-wider uppercase border transition-all duration-300 cursor-pointer hover:border-cyber-blue/40 ${
                  isLightMode
                    ? 'bg-slate-200/55 border-slate-300 text-slate-900 hover:bg-slate-200'
                    : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                }`}
              >
                <Download className="w-4 h-4 text-cyber-purple" />
                <span>Multifunction CV</span>
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-space text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  isLightMode
                    ? 'text-indigo-600 hover:bg-indigo-50 border border-indigo-200'
                    : 'text-cyber-blue hover:text-white hover:bg-cyber-blue/10 border border-transparent'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Contact</span>
              </button>
            </div>
          </div>

          {/* Interactive Futuristic Terminal Dashboard Right Side */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Visual background atmospheric halo */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyber-blue/10 to-cyber-purple/10 blur-xl pointer-events-none" />

            <div className={`relative z-10 w-full rounded-2xl border p-5 ${
              isLightMode
                ? 'bg-white/90 border-slate-200 shadow-xl'
                : 'cyber-glass-glowing border-white/5 shadow-2xl shadow-black/80'
            }`}>
              {/* Header bar */}
              <div className="flex items-center justify-between border-b border-white/5 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className={`font-mono text-[10px] ml-1 tracking-wider uppercase ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    resa-terminal.sh
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest">
                    SYSTEMS_ONLINE
                  </span>
                </div>
              </div>

              {/* Code Sandbox Panel */}
              <div className="font-mono text-[11px] leading-relaxed space-y-2 select-text text-left">
                <p className="text-slate-500">{'// Future Founder Matrix Model'}</p>
                <p className="text-pink-400">
                  <span className="text-blue-400">const</span> <span className="text-yellow-300">CreatorInfo</span> = {'{'}
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">name:</span> <span className="text-rose-300">"{PERSONAL_INFO.name}"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">incubatorGoal:</span> <span className="text-emerald-300">"Build Top Indonesian AI Startup"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">impactMetric:</span> <span className="text-cyber-blue">"Empower 10M Young Minds"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-slate-400">status:</span> <span className="text-purple-300">["Storytelling", "UX Designing", "AI Coding"]</span>
                </p>
                <p className="text-pink-400">{'};'}</p>

                <p className="text-slate-500 mt-4">{'// Running system loops...'}</p>
                <p className="text-cyber-blue flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-cyber-blue animate-spin" />
                  <span>{'Active thread core pipeline listening...'}</span>
                </p>
              </div>

              {/* Activity Mini Live Chart */}
              <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-400 flex items-center gap-1 uppercase tracking-wider">
                    <TrendingUp className="w-3.5 h-3.5 text-cyber-blue" /> PRODUCTION ENERGY RATING:
                  </span>
                  <span className="text-cyber-blue font-bold tracking-widest text-glow-blue animate-pulse">
                    {(simulatedMetrics[simulatedMetrics.length - 1] * 3.4).toFixed(1)} G-FLOPS
                  </span>
                </div>

                <div className="h-14 flex items-end gap-1.5 pt-1.5">
                  {simulatedMetrics.map((val, idx) => (
                    <div
                      key={idx}
                      className="flex-1 rounded-sm bg-gradient-to-t from-cyber-purple to-cyber-blue transition-all duration-300 max-w-[14px]"
                      style={{
                        height: `${val}%`,
                        opacity: 0.35 + (idx / simulatedMetrics.length) * 0.65,
                      }}
                      title={`Metric value: ${val}`}
                    />
                  ))}
                </div>
              </div>

              {/* Geo-location & System Details */}
              <div className="mt-4 pt-3.5 border-t border-white/5 flex items-center justify-between font-mono text-[9px] text-slate-500 uppercase tracking-widest">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <Globe2 className="w-3.5 h-3.5 shrink-0" /> INDONESIA (JKT UTC+7)
                </span>
                <span className="flex items-center gap-1 bg-cyber-blue/10 px-2 py-0.5 rounded text-cyber-blue border border-cyber-blue/15 shadow-sm">
                  <Shield className="w-3 h-3 text-cyber-blue shrink-0 animate-pulse" /> DEV_OK
                </span>
              </div>
            </div>
            
            {/* Visual Floating elements */}
            <div className="absolute -bottom-8 -left-8 w-28 h-28 border border-cyber-blue/15 cyber-glass rounded-lg hidden sm:flex flex-col justify-center items-center p-3 animate-float text-center">
              <span className="font-orbitron text-cyber-blue text-glow-blue font-black text-xl">2030</span>
              <span className="font-mono text-[8px] text-slate-400 uppercase tracking-wider">Startup Vision Year</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
