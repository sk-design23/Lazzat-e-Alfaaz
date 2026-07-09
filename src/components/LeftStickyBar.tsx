import React from 'react';

export default function LeftStickyBar() {
  return (
    <div 
      className="fixed left-0 top-0 bottom-0 w-12 bg-[#0A0A0A] border-r border-edge/40 z-[99] hidden md:flex flex-col justify-between items-center py-12 select-none pointer-events-none"
    >
      {/* Top Section with vertical text */}
      <div className="flex flex-col items-center gap-5">
        <div className="w-[1px] h-10 bg-gold/60" />
        <span 
          className="font-gulzar text-gold/90 text-[14px] font-bold"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)', letterSpacing: '0.05em' }}
        >
          लज्जत-ए-अलफ़ाज़
        </span>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center gap-5">
        <span 
          className="font-dm text-ink-muted text-[10px] tracking-[0.25em]"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          EST. 2019
        </span>
        <div className="w-[1px] h-10 bg-edge/80" />
      </div>
    </div>
  );
}
