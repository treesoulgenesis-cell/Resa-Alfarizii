import React, { useState, useEffect } from 'react';
import { Brain, Tv, CodeXml, Radio, Rocket, Figma, LayoutGrid, CheckSquare } from 'lucide-react';
import { SKILLS } from '../data';

interface SkillsProps {
  isLightMode: boolean;
}

// Icon dictionary mapper
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain: Brain,
  Tv: Tv,
  Figma: Figma,
  CodeXml: CodeXml,
  Radio: Radio,
  Rocket: Rocket,
};

export default function Skills({ isLightMode }: SkillsProps) {
  const [activeSkillCategory, setActiveSkillCategory] = useState<string>('All');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const categories = ['All', 'AI Tools', 'Content Creation', 'Design & Creativity', 'Coding & Tech', 'Startup & Branding'];

  const filteredSkills = activeSkillCategory === 'All'
    ? SKILLS
    : SKILLS.filter(sk => {
        // Handle categorizations
        if (activeSkillCategory === 'Startup & Branding') {
          return sk.category === 'Startup & Branding';
        }
        return sk.category === activeSkillCategory;
      });

  return (
    <section
      id="skills"
      className="relative py-24 border-t border-transparent"
    >
      {/* Absolute background glowing matrices */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[110px] pointer-events-none opacity-10 bg-cyber-blue animate-float" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left">
        
        {/* Section Heading Tag */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/20 text-cyber-blue text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>KNOWLEDGE INDEX</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl tracking-wide uppercase text-white">
            SKILLS <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple text-glow-blue">MATRIX</span>
          </h2>
          <div className="cyber-divider w-24 mt-2" />
        </div>

        {/* Categories Tab Pill Filter List */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveSkillCategory(cat)}
              className={`px-4 py-2 rounded-xl font-space text-[10px] font-bold uppercase tracking-wider border transition-all duration-300 backdrop-blur-sm cursor-pointer hover:scale-102 ${
                activeSkillCategory === cat
                  ? 'bg-gradient-to-r from-cyber-blue to-cyber-purple text-white border-transparent shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                  : isLightMode
                  ? 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900 shadow-sm'
                  : 'bg-white/5 text-slate-400 border-white/5 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((sk) => {
            const IconComponent = iconMap[sk.icon] || Brain;
            return (
              <div
                key={sk.name}
                id={`skill-card-${sk.name.toLowerCase().replace(/\s+/g, '-')}`}
                className={`relative p-6 rounded-2xl border group hover:-translate-y-1 transition-all duration-500 overflow-hidden ${
                  isLightMode
                    ? 'bg-white border-slate-100 shadow-md shadow-slate-100 hover:shadow-lg'
                    : 'cyber-glass border-white/5 hover:border-cyber-blue/30 shadow-lg hover:shadow-cyber-blue/5'
                }`}
              >
                {/* Horizontal hover light streak indicator */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyber-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Card Title & Icon Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 group-hover:border-cyber-blue/20 transition-all duration-300">
                      <IconComponent className="w-5 h-5 text-cyber-blue group-hover:scale-110 transition-transform" />
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-space font-extrabold text-xs tracking-wider uppercase text-white group-hover:text-cyber-blue transition-colors">
                        {sk.name}
                      </h3>
                      <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-0.5">
                        {sk.category}
                      </span>
                    </div>
                  </div>

                  <span className="font-orbitron font-extrabold text-xs text-cyber-purple tracking-widest">
                    {sk.percentage}%
                  </span>
                </div>

                {/* Glowing Progress bar container */}
                <div className="w-full h-1.5 bg-slate-950/70 border border-white/5 rounded-full overflow-hidden mb-6">
                  <div
                    className={`h-full bg-gradient-to-r ${sk.color} rounded-full transition-all duration-1000`}
                    style={{
                      width: isMounted ? `${sk.percentage}%` : '0%',
                      boxShadow: isLightMode ? 'none' : '0 0 8px rgba(0, 240, 255, 0.4)',
                    }}
                  />
                </div>

                {/* Sub-item skill bullets with visual checkbox indicator */}
                <ul className="space-y-2 select-text">
                  {sk.details.map((det, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 group/li text-left"
                    >
                      <CheckSquare className="w-3.5 h-3.5 text-cyber-blue/60 shrink-0 mt-0.5 group-hover/li:text-cyber-blue transition-colors" />
                      <span className={`font-poppins text-xs font-light tracking-wide ${
                        isLightMode ? 'text-slate-600 group-hover/li:text-indigo-600' : 'text-slate-400 group-hover/li:text-slate-200'
                      } transition-colors`}>
                        {det}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Corner decorative bracket */}
                <div className="absolute right-2 bottom-2 font-mono text-[9px] text-slate-500/20 select-none group-hover:text-cyber-blue/10 transition-colors uppercase">
                  RESA_AI_V0
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
