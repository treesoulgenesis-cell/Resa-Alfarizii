import { useState } from 'react';
import { Calendar, Club, Zap, Milestone } from 'lucide-react';
import { TIMELINE } from '../data';

interface JourneyProps {
  isLightMode: boolean;
}

export default function Journey({ isLightMode }: JourneyProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="journey"
      className="relative py-24 border-t border-transparent"
    >
      {/* Visual background lights for cinematic atmosphere */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full blur-[110px] pointer-events-none opacity-[0.12] bg-cyber-blue animate-float" />
      <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full blur-[100px] pointer-events-none opacity-[0.12] bg-cyber-purple animate-float" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left">
        
        {/* Section Heading Tag */}
        <div className="flex flex-col items-center text-center space-y-3 mb-20 animate-fadeIn">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/20 text-cyber-blue text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            <Milestone className="w-3.5 h-3.5" />
            <span>CHRONOLOGY MATRIX</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl tracking-wide uppercase text-white">
            MY <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple text-glow-blue">JOURNEY</span>
          </h2>
          <div className="cyber-divider w-24 mt-2" />
        </div>

        {/* Timeline container layout */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-0">
          
          {/* Central Vertical Glowing Line (Desktop: centered; Mobile: far left) */}
          <div className="absolute left-4 sm:left-1/2 top-2 bottom-2 w-0.5 transform sm:-translate-x-1/2 bg-slate-900/40">
            <div className="h-full w-full bg-gradient-to-b from-cyber-blue via-cyber-purple to-indigo-600 opacity-70 shadow-[0_0_15px_rgba(0,240,255,0.5)]" />
          </div>

          <div className="space-y-16">
            {TIMELINE.map((evt, idx) => {
              const isEven = idx % 2 === 0;
              const isFirst = idx === 0;
              const isLast = idx === TIMELINE.length - 1;
              const isHovered = hoveredIndex === idx;

              return (
                <div
                  key={evt.year}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } group`}
                >
                  
                  {/* Timeline central node marker */}
                  <div
                    className={`absolute left-4 sm:left-1/2 w-6 h-6 rounded-full -translate-x-1/2 z-20 flex items-center justify-center transition-all duration-300 ${
                      isHovered
                        ? 'border-2 border-white scale-125 shadow-[0_0_20px_rgba(0,240,255,0.8)] bg-gradient-to-tr from-cyber-blue to-cyber-purple'
                        : 'border-2 border-cyber-blue bg-cyber-dark hover:border-cyber-purple'
                    }`}
                    style={{
                      boxShadow: isHovered ? '0 0 15px rgba(0,240,255,0.6)' : 'none',
                    }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  </div>

                  {/* Spacer Column for desktop symmetry */}
                  <div className="hidden sm:block w-1/2" />

                  {/* Detailed Information Content Card */}
                  <div className="w-full sm:w-1/2 pl-8 sm:pl-12 sm:pr-12 relative">
                    <div
                      className={`p-6 rounded-2xl border transition-all duration-500 hover:scale-[1.01] ${
                        isHovered
                          ? isLightMode
                            ? 'bg-white border-indigo-400 shadow-xl shadow-indigo-100'
                            : 'cyber-glass-glowing border-cyber-blue/35 shadow-2xl shadow-cyber-blue/5'
                          : isLightMode
                          ? 'bg-slate-50 border-slate-200'
                          : 'cyber-glass border-white/5 shadow-md shadow-black/40'
                      }`}
                    >
                      {/* Year Indicator Header Tag */}
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <span className="font-orbitron text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple text-glow-blue animate-pulse">
                          {evt.year}
                        </span>
                        
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/5 text-[10px] font-mono uppercase text-slate-400">
                          {isLast ? (
                            <Zap className="w-3 h-3 text-amber-400 animate-bounce" />
                          ) : (
                            <Calendar className="w-3 h-3 text-cyber-blue" />
                          )}
                          <span>{isFirst ? 'STARTPOINT' : isLast ? 'TARGET VISION' : 'MILESTONE'}</span>
                        </div>
                      </div>

                      {/* Chronology Card Title elements */}
                      <h3 className="font-space text-base font-bold text-slate-100 group-hover:text-cyber-blue transition-colors">
                        {evt.title}
                      </h3>
                      <h4 className="font-sans text-[11px] font-semibold tracking-wider text-cyber-purple uppercase mb-3">
                        {evt.subtitle}
                      </h4>

                      {/* Mile stone details narrative */}
                      <p className={`font-poppins text-xs leading-relaxed font-light mb-4 ${
                        isLightMode ? 'text-slate-600' : 'text-slate-400'
                      }`}>
                        {evt.description}
                      </p>

                      {/* Node Metadata Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {evt.tags.map((tg) => (
                          <span
                            key={tg}
                            className={`font-mono text-[9px] px-2 py-0.5 rounded transition-all duration-300 ${
                              isHovered
                                ? 'bg-cyber-blue/15 text-cyber-blue border border-cyber-blue/20'
                                : 'bg-slate-800/40 text-slate-500'
                            }`}
                          >
                            #{tg}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
