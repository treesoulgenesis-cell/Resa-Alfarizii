import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Disable on touches
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      
      // Update primary dot immediately
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      // Update larger glow ring with smooth transition timing
      if (glowRef.current) {
        glowRef.current.animate({
          transform: `translate3d(${x - 30}px, ${y - 30}px, 0)`
        }, {
          duration: 350,
          fill: 'forwards'
        });
      }
    };

    // Track active interactable structures to enlarge cursor on highlights
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.closest('.group');

      if (isInteractable) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Primary miniature pointer dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-50 mix-blend-screen bg-cyan-400 -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          scale: isHovering ? '1.5' : '1',
        }}
      />
      
      {/* Dynamic secondary neon blue-purple hover glow halo */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-16 h-16 rounded-full pointer-events-none z-50 mix-blend-screen border-2 transition-all duration-300 ease-out"
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
          borderColor: isHovering ? 'rgba(188, 60, 243, 0.45)' : 'rgba(0, 240, 255, 0.25)',
          background: isHovering ? 'rgba(188, 60, 243, 0.08)' : 'rgba(0, 240, 255, 0.03)',
          boxShadow: isHovering 
            ? '0 0 25px rgba(188, 60, 243, 0.3)' 
            : '0 0 12px rgba(0, 240, 255, 0.1)',
          scale: isHovering ? '1.25' : '1',
        }}
      />
    </>
  );
}
