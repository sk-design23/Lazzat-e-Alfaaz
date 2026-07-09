import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  // Smooth trail effect using linear interpolation
  useEffect(() => {
    let raf: number;
    const updateTrail = () => {
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      raf = requestAnimationFrame(updateTrail);
    };
    raf = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(raf);
  }, [position]);

  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      const isClickable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.cursor-pointer') ||
        target.classList.contains('cursor-pointer') ||
        target.getAttribute('role') === 'button';
        
      setHovered(!!isClickable);
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          * {
            cursor: none !important;
          }
        }
      `}</style>
      {/* Pointer dot */}
      <div
        className="fixed pointer-events-none z-[9999] w-1.5 h-1.5 bg-gold rounded-full -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{
          left: position.x,
          top: position.y,
        }}
      />
      {/* Trailing circle */}
      <div
        className={`fixed pointer-events-none z-[9998] rounded-full border border-gold/75 -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ease-out hidden md:block ${
          hovered ? 'w-10 h-10 bg-gold/10 border-gold shadow-[0_0_10px_rgba(201,168,76,0.3)]' : 'w-6 h-6 bg-transparent'
        }`}
        style={{
          left: trail.x,
          top: trail.y,
        }}
      />
    </>
  );
}
