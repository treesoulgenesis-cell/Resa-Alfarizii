import { useState, useEffect } from 'react';
import { ExternalLink, Github, Sparkles, FolderGit2, X, Play, Compass } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

interface ProjectsProps {
  isLightMode: boolean;
}

export default function Projects({ isLightMode }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Categories list based on distinct projects + All option
  const categories = ['All', 'AI Art', 'Ebooks', 'Games', 'Anime Content', 'Startup Concepts', 'Creative Designs'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(proj => proj.category === selectedCategory);

  // Esc key closure for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="relative py-24 border-t border-transparent"
    >
      {/* Background visual elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full blur-[115px] pointer-events-none opacity-[0.08] bg-cyber-blue" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 rounded-full blur-[110px] pointer-events-none opacity-[0.08] bg-cyber-purple" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left animate-fadeIn">
        
        {/* Section Heading Tag */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-purple/10 border border-cyber-purple/20 text-cyber-purple text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO GRID</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl tracking-wide uppercase text-white">
            PROJECT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple text-glow-blue">SHOWCASE</span>
          </h2>
          <div className="cyber-divider w-24 mt-2" />
        </div>

        {/* Categories Tab Pill Filter List */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-space text-[10px] font-bold uppercase tracking-wider border transition-all duration-300 backdrop-blur-sm cursor-pointer hover:scale-102 ${
                selectedCategory === cat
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

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              id={`project-card-${proj.id}`}
              className={`group flex flex-col rounded-2xl overflow-hidden border transition-all duration-500 hover:shadow-2xl cursor-pointer ${
                isLightMode
                  ? 'bg-white border-slate-100 shadow-lg shadow-slate-100/50 hover:shadow-slate-200'
                  : 'cyber-glass hover:border-cyber-blue/30 hover:shadow-cyber-blue/5'
              }`}
            >
              {/* Thumbnail Image Area */}
              <div className="relative aspect-video overflow-hidden bg-black flex-shrink-0">
                <img
                  src={proj.image}
                  alt={proj.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                />

                {/* Floating Category Tag */}
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 border border-white/10 text-[9px] font-mono uppercase tracking-widest text-cyber-blue shadow-md">
                  {proj.category}
                </div>

                {/* Hot Stamp for Featured projects */}
                {proj.featured && (
                  <div className="absolute top-3 right-3 p-1 rounded bg-gradient-to-tr from-cyber-blue to-cyber-purple text-white shadow-lg animate-pulse" title="Featured Spotlight">
                    <Sparkles className="w-3 h-3" />
                  </div>
                )}

                {/* Overlay visual hover hint */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-mono text-[10px] text-white tracking-widest uppercase flex items-center gap-1">
                    <Play className="w-3 h-3 text-cyber-blue fill-current" /> EXPAND MATRIX DETAILS
                  </span>
                </div>
              </div>

              {/* Informational Text Content Block */}
              <div className="p-5 flex-grow flex flex-col justify-between text-left">
                <div className="space-y-2 mb-4">
                  <h3 className="font-space font-extrabold text-sm tracking-widest uppercase text-white group-hover:text-cyber-blue transition-colors duration-300">
                    {proj.title}
                  </h3>
                  <p className={`font-poppins text-xs leading-relaxed font-light ${
                    isLightMode ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    {proj.description}
                  </p>
                </div>

                {/* Meta list of tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {proj.tags.slice(0, 3).map((tg) => (
                    <span
                      key={tg}
                      className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/5 border border-transparent text-slate-500"
                    >
                      {tg}
                    </span>
                  ))}
                  {proj.tags.length > 3 && (
                    <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-slate-600">
                      +{proj.tags.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Spectacular Lightbox Detail Modal Overlay */}
      {activeProject && (
        <div
          id="project-detail-lightbox"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn"
        >
          {/* Main Modal Card Body */}
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-2xl overflow-hidden border shadow-2xl animate-scaleUp text-left max-h-[90vh] overflow-y-auto ${
              isLightMode
                ? 'bg-white border-slate-200'
                : 'bg-cyber-dark border-white/10'
            }`}
          >
            {/* Header / Interactive close button */}
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 border border-white/10 text-white cursor-pointer hover:bg-black/80 hover:border-cyber-blue transition-all"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Banner Image aspect */}
            <div className="relative aspect-video max-h-72 w-full bg-black">
              <img
                src={activeProject.image}
                alt={activeProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              
              {/* Bottom tag header inside visual overlay */}
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-cyber-blue font-bold px-2 py-0.5 rounded bg-cyber-blue/15 border border-cyber-blue/10">
                    {activeProject.category}
                  </span>
                  <h3 className="font-orbitron font-black text-xl md:text-2xl text-white tracking-wider uppercase mt-2.5">
                    {activeProject.title}
                  </h3>
                </div>
              </div>
            </div>

            {/* Details Content Box */}
            <div className="p-6 md:p-8 space-y-6">
              
              {/* Long Description text */}
              <div className="space-y-2">
                <h4 className="font-space text-xs font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple tracking-widest uppercase">
                  Project Deep-Dive
                </h4>
                <p className={`font-poppins text-sm leading-relaxed font-light ${
                  isLightMode ? 'text-slate-700' : 'text-slate-300'
                }`}>
                  {activeProject.longDescription}
                </p>
              </div>

              {/* Tag Badges Index */}
              <div className="space-y-2.5">
                <h4 className="font-space text-xs font-extrabold text-slate-300 tracking-widest uppercase">
                  System Toolsets
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tags.map((tg) => (
                    <span
                      key={tg}
                      className="font-mono text-[10px] px-2.5 py-1 rounded bg-white/5 border border-white/5 text-cyber-blue/80 font-bold"
                    >
                      #{tg}
                    </span>
                  ))}
                </div>
              </div>

              {/* Call to External Demos Buttons footer */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/5">
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-space text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-cyber-blue to-cyan-500 text-black hover:scale-102 transition-transform cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Run Application Demo</span>
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-space text-[10px] font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
                      isLightMode
                        ? 'bg-slate-100 border-slate-300 text-slate-800'
                        : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    <Github className="w-3.5 h-3.5 text-cyber-purple" />
                    <span>Source Repository</span>
                  </a>
                )}
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}
