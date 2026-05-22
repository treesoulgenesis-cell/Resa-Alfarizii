import React, { useState } from 'react';
import { Send, Mail, Phone, Github, Instagram, Video, MessageSquare, CheckCircle2, Facebook, Youtube, Link } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface ContactProps {
  isLightMode: boolean;
}

export default function Contact({ isLightMode }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate high-tech network delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setIsSuccess(false), 4500); // Reset success after 4.5s
    }, 1500);
  };

  const socialLinks = [
    {
      name: 'WhatsApp',
      url: PERSONAL_INFO.whatsapp,
      icon: MessageSquare,
      color: 'hover:text-emerald-400 hover:border-emerald-500/30 hover:bg-emerald-500/5',
      accentColor: 'text-emerald-400',
      handle: PERSONAL_INFO.whatsappNumber
    },
    {
      name: 'Instagram',
      url: PERSONAL_INFO.instagram,
      icon: Instagram,
      color: 'hover:text-pink-400 hover:border-pink-500/30 hover:bg-pink-500/5',
      accentColor: 'text-pink-400',
      handle: '@resa.alfarizii'
    },
    {
      name: 'TikTok',
      url: PERSONAL_INFO.tiktok,
      icon: Video,
      color: 'hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5',
      accentColor: 'text-cyan-400',
      handle: '@alvarojourney'
    },
    {
      name: 'Facebook',
      url: PERSONAL_INFO.facebook,
      icon: Facebook,
      color: 'hover:text-blue-500 hover:border-blue-500/30 hover:bg-blue-500/5',
      accentColor: 'text-blue-500',
      handle: 'R Alfarizi'
    },
    {
      name: 'YouTube',
      url: PERSONAL_INFO.youtube,
      icon: Youtube,
      color: 'hover:text-red-500 hover:border-red-500/30 hover:bg-red-500/5',
      accentColor: 'text-red-500',
      handle: '@ResaAlfarizii'
    },
    {
      name: 'Idlink',
      url: PERSONAL_INFO.idlink,
      icon: Link,
      color: 'hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-indigo-500/5',
      accentColor: 'text-indigo-400',
      handle: 'Resa Alfarizii'
    },
    {
      name: 'GitHub',
      url: PERSONAL_INFO.github,
      icon: Github,
      color: 'hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5',
      accentColor: 'text-purple-400',
      handle: 'Resa Alfarizii'
    },
    {
      name: 'Email Stream',
      url: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      color: 'hover:text-amber-400 hover:border-amber-500/30 hover:bg-amber-500/5',
      accentColor: 'text-amber-400',
      handle: PERSONAL_INFO.email
    }
  ];

  return (
    <section
      id="contact"
      className="relative py-24 border-t border-transparent"
    >
      {/* Background visual light elements */}
      <div className="absolute bottom-1/4 right-[2%] w-80 h-80 rounded-full blur-[110px] pointer-events-none opacity-15 bg-cyber-blue" />
      <div className="absolute top-1/4 left-[5%] w-72 h-72 rounded-full blur-[110px] pointer-events-none opacity-10 bg-cyber-purple" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-left">
        
        {/* Section Heading Tag */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyber-blue/10 border border-cyber-blue/20 rounded-full text-cyber-blue text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
            <Mail className="w-3.5 h-3.5 animate-pulse" />
            <span>COMMUNICATION TELEMETRY</span>
          </div>
          <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl tracking-wide uppercase text-white">
            CONTACT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-purple text-glow-blue">ME</span>
          </h2>
          <div className="cyber-divider w-24 mt-2" />
        </div>

        {/* Binary split layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14">
          
          {/* Glassmorphic Contact Submission Form (Left) */}
          <div className="lg:col-span-7">
            <div className={`p-6 md:p-8 rounded-2xl border ${
              isLightMode
                ? 'bg-white border-slate-200 shadow-xl'
                : 'cyber-glass-glowing-purple border-white/5 shadow-2xl shadow-black/65'
            }`}>
              <h3 className="font-space font-extrabold text-xs tracking-widest text-cyber-purple uppercase mb-2">
                TRANSMIT SECURE ROUTER MESSAGE
              </h3>
              <p className={`font-poppins text-xs font-light leading-relaxed mb-6 ${
                isLightMode ? 'text-slate-600' : 'text-slate-400'
              }`}>
                Have a vision to build, a brand to scale, or want to explore mutual high-impact startup partnerships? Transmit your metrics below.
              </p>

              {isSuccess ? (
                <div className="p-8 text-center space-y-4 animate-scaleUp">
                  <CheckCircle2 className="w-12 h-12 text-cyber-blue mx-auto animate-bounce" />
                  <h4 className="font-orbitron font-extrabold text-base text-white tracking-widest uppercase">
                    DATA TRANSMISSION SUCCESSFUL
                  </h4>
                  <p className="font-poppins text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Message packed and safely routed. Resa Alfarizii's team will contact your communication node as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 select-text">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="form-node-name" className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
                        Sender Identifier
                      </label>
                      <input
                        id="form-node-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-xl border text-xs font-sans font-medium tracking-wide focus:outline-none focus:border-cyber-blue relative ${
                          isLightMode
                            ? 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white'
                            : 'bg-black/40 border-white/5 text-white placeholder-slate-600 focus:bg-black/60 shadow-inner'
                        }`}
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5 text-left">
                      <label htmlFor="form-node-email" className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
                        Callback Address
                      </label>
                      <input
                        id="form-node-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-xl border text-xs font-sans font-medium tracking-wide focus:outline-none focus:border-cyber-blue ${
                          isLightMode
                            ? 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white'
                            : 'bg-black/40 border-white/5 text-white placeholder-slate-600 focus:bg-black/60 shadow-inner'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="form-node-message" className="font-mono text-[9px] uppercase tracking-widest text-slate-400">
                      Message Payload
                    </label>
                    <textarea
                      id="form-node-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your startup ideas / development requirements..."
                      className={`w-full px-4 py-3.5 rounded-xl border text-xs font-sans font-medium tracking-wide focus:outline-none focus:ring-0 focus:border-cyber-blue ${
                        isLightMode
                          ? 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white'
                          : 'bg-black/40 border-white/5 text-white placeholder-slate-600 focus:bg-black/60 shadow-inner'
                      }`}
                    />
                  </div>

                  {/* Submit Trigger (Disables during loading) */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-space text-[10px] font-bold tracking-widest uppercase bg-gradient-to-r from-cyber-blue to-cyber-purple text-white hover:opacity-95 active:scale-98 transition-all cursor-pointer shadow-[0_4px_20px_rgba(0,240,255,0.25)]"
                    >
                      <span>{isSubmitting ? 'ENCRYPTING PACKETS...' : 'TRANSMIT SIGNAL'}</span>
                      <Send className={`w-3.5 h-3.5 ${isSubmitting ? 'animate-ping' : ''}`} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Social Badges portals (Right) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Header info badge block */}
            <div className={`p-6 rounded-2xl border ${
              isLightMode ? 'bg-slate-100/50 border-slate-200' : 'cyber-glass border-white/5 shadow'
            }`}>
              <h3 className="font-space text-sm font-bold text-white mb-2 uppercase select-none">
                Interactive Directory
              </h3>
              <p className={`font-poppins text-xs font-light leading-relaxed ${
                isLightMode ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Ping me on WhatsApp or explore my creator pipelines on Instagram and TikTok. All systems ready for real-time networking.
              </p>
            </div>

            {/* Structured stack of channels */}
            <div className="space-y-3.5">
              {socialLinks.map((channel) => {
                const IconComp = channel.icon;
                return (
                  <a
                    key={channel.name}
                    href={channel.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${channel.color} ${
                      isLightMode
                        ? 'bg-white border-slate-100 hover:shadow-md'
                        : 'bg-cyber-dark/40 border-white/5 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 text-left">
                      <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                        <IconComp className={`w-5 h-5 ${channel.accentColor}`} />
                      </div>
                      <div className="flex flex-col">
                        <span className="font-space font-bold text-xs tracking-wider uppercase text-white">
                          {channel.name}
                        </span>
                        <span className="font-mono text-[9px] text-slate-500 tracking-wide">
                          {channel.handle}
                        </span>
                      </div>
                    </div>

                    <span className="font-mono text-[8px] uppercase tracking-wider text-slate-500 flex items-center gap-1">
                      CONNECT LINK <span className="text-[11px]">→</span>
                    </span>
                  </a>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
