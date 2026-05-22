import { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onComplete: () => void;
  isLightMode: boolean;
}

export default function LoadingScreen({ onComplete, isLightMode }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Booting system elements...');
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const statuses = [
      'SYS_INIT: Establishing secure connection...',
      'SYS_CORE: Fetching Indonesian Creator assets...',
      'GRAPHICS: Initializing particle stellar matrix...',
      'GRAPHICS: Mapping neon cyber glow metrics...',
      'PORTFOLIO: Injecting Resa Alfarizii profile config...',
      'FOUNDER_CORE: Launching Future Vision 2030 dashboard...',
      'SYS_READY: Loading UI screens successfully.'
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 3;
        
        // Status updates corresponding to progress brackets
        if (next < 25) setStatusText(statuses[0]);
        else if (next < 45) setStatusText(statuses[1]);
        else if (next < 65) setStatusText(statuses[2]);
        else if (next < 80) setStatusText(statuses[3]);
        else if (next < 90) setStatusText(statuses[4]);
        else if (next < 98) setStatusText(statuses[5]);
        else setStatusText(statuses[6]);

        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsFadingOut(true);
            setTimeout(() => {
              onComplete();
            }, 650); // Match transit timing
          }, 300);
          return 100;
        }
        return next;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      id="custom-loading-screen"
      style={{
        pointerEvents: isFadingOut ? 'none' : 'auto',
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-700 ease-out ${
        isFadingOut ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
      } ${isLightMode ? 'bg-slate-100' : 'bg-cyber-black'}`}
    >
      {/* Cinematic grid background effect */}
      <div className="absolute inset-0 bg-grid-cyber opacity-15 pointer-events-none" />

      {/* Cyber ambient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-20 bg-gradient-to-tr from-cyber-blue to-cyber-purple" />

      {/* Main loading interface */}
      <div className="relative z-10 w-full max-w-sm px-6 text-center">
        {/* Futuristic abstract geometry */}
        <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-t-cyber-blue border-r-transparent border-b-cyber-purple border-l-transparent animate-spin duration-3000" />
          <div className="absolute inset-2 rounded-full border border-dashed border-cyber-purple/40 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '6s' }} />
          <div className="font-orbitron text-lg font-bold text-cyber-blue text-glow-blue animate-pulse">
            {progress}%
          </div>
        </div>

        {/* Brand Text */}
        <h1 className="font-orbitron text-xl tracking-[0.25em] font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyber-silver to-slate-400 uppercase mb-2">
          RESA ALFARIZII
        </h1>
        <div className="font-mono text-[10px] tracking-wider text-cyber-purple uppercase mb-4">
          Personal Brand Matrix v1.0.0
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-1.5 bg-slate-900/60 rounded-full border border-slate-800 overflow-hidden mb-6">
          <div
            className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple shadow-[0_0_12px_rgba(0,240,255,0.7)] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* CLI status logs info */}
        <div className="font-mono text-[11px] text-left min-h-[3rem] px-3 py-2 rounded bg-black/40 border border-slate-900 flex items-start gap-2 max-w-sm mx-auto shadow-inner">
          <span className="text-cyber-blue select-none">{'>'}</span>
          <span className={`${isLightMode ? 'text-slate-600' : 'text-slate-400'} leading-relaxed animate-pulse break-all`}>
            {statusText}
          </span>
        </div>
      </div>
    </div>
  );
}
