import { FileText, Mail, Phone, MapPin, Printer, Star, Briefcase, GraduationCap, Award, HelpCircle, Calendar, Hash } from 'lucide-react';
import { CV_DATA, PERSONAL_INFO, SKILLS, LANGUAGES, CHARACTERS, INFORMASI_TAMBAHAN } from '../data';

interface OnlineCVProps {
  isLightMode: boolean;
}

export default function OnlineCV({ isLightMode }: OnlineCVProps) {
  const handlePrint = () => {
    window.print();
  };

  const experienceItems = CV_DATA.filter(item => item.type === 'experience');
  const educationItems = CV_DATA.filter(item => item.type === 'education');

  return (
    <section
      id="cv"
      className="relative py-24 border-t border-transparent"
    >
      {/* Print styles override strictly targeting print views */}
      <style>{`
        @media print {
          body * {
            visibility: hidden !important;
          }
          #printable-cv-area, #printable-cv-area * {
            visibility: visible !important;
          }
          #printable-cv-area {
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            color: #000000 !important;
            background: #ffffff !important;
          }
          /* Remove dark styles globally during print */
          .cyber-glass, .cyber-glass-glowing {
            background: transparent !important;
            border: none !important;
            box-shadow: none !important;
            color: #000000 !important;
          }
          .text-cyber-blue, .text-cyber-purple, h1, h2, h3, h4, span, p, li {
            color: #000000 !important;
            text-shadow: none !important;
          }
          .cyber-divider, #cv-action-triggers {
            display: none !important;
          }
        }
      `}</style>

      {/* Cyber background aesthetics */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-[0.06] bg-cyber-purple" />
      <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full blur-[90px] pointer-events-none opacity-[0.06] bg-cyber-blue" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left animate-fadeIn">
        
        {/* Section Heading Tag */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyber-blue/10 border border-cyber-blue/20 text-cyber-blue text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            <FileText className="w-3.5 h-3.5" />
            <span>EXECUTIVE DOSSIER</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl tracking-wide uppercase text-white">
            ONLINE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple text-glow-blue">CV</span>
          </h2>
          <div className="cyber-divider w-24 mt-2" />
        </div>

        {/* Outer frame styling - Print Triggering Container */}
        <div
          id="printable-cv-area"
          className={`rounded-2xl border p-6 md:p-10 transition-colors duration-500 overflow-hidden ${
            isLightMode
              ? 'bg-white border-slate-200 shadow-md'
              : 'cyber-glass border-white/5 shadow-2xl shadow-black/80'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
            
            {/* Left Sidebar Layout Frame - Profile, Contact, Core Skills */}
            <div className="lg:col-span-4 space-y-8 lg:border-r lg:border-slate-800/20 lg:pr-8">
              
              {/* Header Title Information */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <h3 className="font-orbitron font-extrabold text-2xl tracking-widest text-white uppercase">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="font-space text-xs font-bold text-cyber-purple uppercase tracking-wider">
                    {PERSONAL_INFO.title}
                  </p>
                </div>
                <p className={`font-poppins text-xs leading-relaxed font-light ${
                  isLightMode ? 'text-slate-600' : 'text-slate-400'
                }`}>
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              {/* Direct Personal Contact Metadata */}
              <div className="space-y-4">
                <h4 className="font-space text-xs font-extrabold tracking-widest text-cyber-blue uppercase border-b border-white/5 pb-2">
                  KONTAK
                </h4>

                <ul className="space-y-2.5 font-mono text-[11px] select-text">
                  <li className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
                    <Phone className="w-4 h-4 text-cyber-blue shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest">HP / WhatsApp</span>
                      <span>{PERSONAL_INFO.whatsappNumber}</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
                    <Mail className="w-4 h-4 text-cyber-purple shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest">Email</span>
                      <span>{PERSONAL_INFO.email}</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
                    <Hash className="w-4 h-4 text-pink-400 shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest">Twitter / HF</span>
                      <span>{PERSONAL_INFO.twitterHandle}</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
                    <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest">Domisili</span>
                      <span>{PERSONAL_INFO.domisili}</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
                    <MapPin className="w-4 h-4 text-slate-600 shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest">Asal</span>
                      <span>{PERSONAL_INFO.asal}</span>
                    </div>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400 hover:text-white transition-colors">
                    <Calendar className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest">Lahir & Usia</span>
                      <span>{PERSONAL_INFO.lahir} ({PERSONAL_INFO.usia})</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Keahlian (Skills Detail Layout) */}
              <div className="space-y-3">
                <h4 className="font-space text-xs font-extrabold tracking-widest text-cyber-blue uppercase border-b border-white/5 pb-2">
                  KEAHLIAN
                </h4>

                <div className="space-y-3 font-mono">
                  {SKILLS.map((sk) => (
                    <div key={sk.name} className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-300">
                        <span className="font-bold uppercase tracking-wider">{sk.name}</span>
                        <span>{sk.percentage}%</span>
                      </div>
                      <div className="h-1 bg-black/40 border border-white/5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-cyber-blue rounded-full"
                          style={{ width: `${sk.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bahasa (Languages Section) */}
              <div className="space-y-3 pt-2">
                <h4 className="font-space text-xs font-extrabold tracking-widest text-cyber-blue uppercase border-b border-white/5 pb-2">
                  BAHASA
                </h4>

                <div className="space-y-2.5 font-mono text-[11px]">
                  {LANGUAGES.map((lang) => (
                    <div key={lang.name} className="flex items-center justify-between">
                      <div className="flex flex-col text-left">
                        <span className="text-slate-300 font-bold uppercase text-[10px]">{lang.name}</span>
                        <span className="text-[8px] text-slate-500 uppercase">{lang.label}</span>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full ${
                              i < lang.level
                                ? 'bg-cyber-blue shadow-[0_0_6px_rgba(0,240,255,0.4)]'
                                : 'bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Karakter (Character Section) */}
              <div className="space-y-3 pt-2">
                <h4 className="font-space text-xs font-extrabold tracking-widest text-cyber-blue uppercase border-b border-white/5 pb-2">
                  KARAKTER
                </h4>

                <div className="grid grid-cols-2 gap-2 text-left font-mono">
                  {CHARACTERS.map((char) => (
                    <div
                      key={char}
                      className="text-[9px] font-semibold px-2 py-1.5 rounded bg-white/5 border border-transparent text-slate-300 flex items-center gap-1 uppercase tracking-wide"
                    >
                      <Star className="w-2 h-2 text-cyber-purple shrink-0" />
                      <span>{char.split(' ')[0]}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons list (Hides during PRINT workflow) */}
              <div id="cv-action-triggers" className="pt-2 flex flex-col gap-3">
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-space text-[10px] font-bold tracking-widest uppercase bg-gradient-to-r from-cyber-blue via-cyan-500 to-indigo-600 text-white cursor-pointer hover:opacity-90 active:scale-98 transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
                >
                  <Printer className="w-4 h-4 shrink-0" />
                  <span>PRINT / SAVE CV FILE</span>
                </button>
                <div className="font-mono text-[9px] text-slate-500 text-center uppercase tracking-widest">
                  PDF format is printer optimized
                </div>
              </div>

            </div>

            {/* Right Main Career Items Column - Experience & Education */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Experience timeline list */}
              <div className="space-y-5">
                <h4 className="font-space text-xs font-extrabold tracking-widest text-cyber-purple uppercase border-b border-white/5 pb-2 flex items-center gap-2">
                  <Briefcase className="w-4.5 h-4.5 text-cyber-purple shrink-0" />
                  <span>PROFESSIONAL ENGAGEMENT</span>
                </h4>

                <div className="space-y-6">
                  {experienceItems.map((item) => (
                    <div key={item.id} className="relative group text-left space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <h5 className="font-space text-sm font-bold text-slate-100 group-hover:text-cyber-blue transition-colors">
                          {item.title}
                        </h5>
                        <span className="font-mono text-[10px] text-cyber-blue uppercase font-bold tracking-widest sm:text-right shrink-0">
                          {item.period}
                        </span>
                      </div>
                      <div className="font-sans text-xs font-semibold text-slate-400 tracking-wide">
                        {item.institution}
                      </div>
                      
                      <p className={`font-poppins text-xs font-light leading-relaxed ${
                        isLightMode ? 'text-slate-600' : 'text-slate-500'
                      }`}>
                        {item.description}
                      </p>

                      <ul className="list-disc list-inside space-y-1.5 pl-1.5">
                        {item.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className={`font-poppins text-xs font-light tracking-wide leading-relaxed ${
                              isLightMode ? 'text-slate-600' : 'text-slate-400'
                            }`}
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education list */}
              <div className="space-y-5 pt-4">
                <h4 className="font-space text-xs font-extrabold tracking-widest text-cyber-purple uppercase border-b border-white/5 pb-2 flex items-center gap-2">
                  <GraduationCap className="w-4.5 h-4.5 text-cyber-purple shrink-0" />
                  <span>ACADEMIC FOUNDATION</span>
                </h4>

                <div className="space-y-6">
                  {educationItems.map((item) => (
                    <div key={item.id} className="relative text-left space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                        <h5 className="font-space text-sm font-bold text-slate-100">
                          {item.title}
                        </h5>
                        <span className="font-mono text-[10px] text-cyber-blue uppercase font-bold tracking-widest sm:text-right shrink-0">
                          {item.period}
                        </span>
                      </div>
                      <div className="font-sans text-xs font-semibold text-slate-400 tracking-wide">
                        {item.institution}
                      </div>

                      <p className={`font-poppins text-xs font-light leading-relaxed ${
                        isLightMode ? 'text-slate-600' : 'text-slate-500'
                      }`}>
                        {item.description}
                      </p>

                      <ul className="list-disc list-inside space-y-1.5 pl-1.5">
                        {item.bullets.map((b, idx) => (
                          <li
                            key={idx}
                            className={`font-poppins text-xs font-light tracking-wide leading-relaxed ${
                              isLightMode ? 'text-slate-600' : 'text-slate-400'
                            }`}
                          >
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Informasi Tambahan */}
              <div className="space-y-5 pt-4">
                <h4 className="font-space text-xs font-extrabold tracking-widest text-cyber-purple uppercase border-b border-white/5 pb-2 flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-cyber-purple shrink-0" />
                  <span>INFORMASI TAMBAHAN</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {INFORMASI_TAMBAHAN.map((info, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-left flex gap-2.5 ${
                        isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-white/5 border-white/5'
                      }`}
                    >
                      <Star className="w-4 h-4 text-cyber-blue shrink-0 mt-0.5 animate-pulse" />
                      <p className={`font-poppins text-xs font-light leading-relaxed ${
                        isLightMode ? 'text-slate-700' : 'text-slate-300'
                      }`}>
                        {info}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
