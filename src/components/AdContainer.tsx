import React from 'react';

interface AdContainerProps {
  slotType: 'rectangle' | 'leaderboard';
  label?: string;
}

export const AdContainer: React.FC<AdContainerProps> = ({ slotType, label = 'SPONSOR SLOT' }) => {
  return (
    <div
      className={`relative rounded-xl border-[2.5px] border-retro-cocoa bg-retro-surface/90 flex flex-col items-center justify-center overflow-hidden shadow-retro-sm select-none ${
        slotType === 'rectangle'
          ? 'w-full md:w-[300px] h-[250px] min-h-[250px]'
          : 'w-full h-[95px] min-h-[95px]'
      }`}
    >
      {/* Retro 8-anchor handles from the reference image */}
      <div className="absolute top-1 left-1 w-2 h-2 bg-retro-cocoa rounded-xs"></div>
      <div className="absolute top-1 right-1 w-2 h-2 bg-retro-cocoa rounded-xs"></div>
      <div className="absolute bottom-1 left-1 w-2 h-2 bg-retro-cocoa rounded-xs"></div>
      <div className="absolute bottom-1 right-1 w-2 h-2 bg-retro-cocoa rounded-xs"></div>
      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-retro-cocoa rounded-xs"></div>
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-retro-cocoa rounded-xs"></div>
      <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-retro-cocoa rounded-xs"></div>
      <div className="absolute right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-retro-cocoa rounded-xs"></div>

      <span className="text-[10px] font-mono font-black uppercase text-retro-cocoa/60 tracking-wider mb-1">
        {label}
      </span>
      <div className="w-[calc(100%-20px)] h-[calc(100%-28px)] border-2 border-dashed border-retro-cocoa/30 rounded-lg flex flex-col items-center justify-center p-2 text-center bg-retro-cream/40">
        <span className="text-xs font-mono font-bold text-retro-cocoa">
          {slotType === 'rectangle' ? '300 × 250 AD DISPLAY BANNER' : '728 × 90 LEADERBOARD BANNER'}
        </span>
        <span className="text-[10px] text-retro-cocoa/70 mt-1 font-mono font-medium">
          Ready for Google AdSense / Mediavine code
        </span>
      </div>
    </div>
  );
};
