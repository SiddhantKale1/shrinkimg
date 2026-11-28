import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onNavigateHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateHome }) => {
  return (
    <header className="border-b-[3px] border-retro-cocoa bg-[#FFFDF9]/95 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
        {/* Left: Clean Brand Logo & Name */}
        <div
          onClick={onNavigateHome}
          className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer select-none group"
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0 group-hover:scale-105 transition-transform">
            <img src="/logo.png" alt="ShrinkIMG Logo" className="w-full h-full object-contain rounded-xl" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              <span className="font-black text-xl sm:text-2xl tracking-tight text-retro-cocoa uppercase group-hover:text-retro-coral transition-colors">
                SHRINK<span className="text-retro-coral group-hover:text-retro-cocoa">IMG</span>
              </span>
              <span className="text-[9px] sm:text-[10px] font-black uppercase bg-retro-mint text-retro-cocoa px-1.5 sm:px-2 py-0.5 rounded-full border-[1.5px] border-retro-cocoa shadow-[1px_1px_0px_#34201F]">
                FREE
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] font-bold text-retro-cocoa/70 hidden sm:block font-mono tracking-tight">
              COMPRESS • OPTIMIZE • SHARE
            </p>
          </div>
        </div>

        {/* Right: Clean, Touch-Friendly Badges & Window Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="flex items-center space-x-1 sm:space-x-1.5 bg-retro-cream text-retro-cocoa text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg border-2 border-retro-cocoa shadow-retro-sm font-mono">
            <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-600" />
            <span>100% PRIVATE</span>
          </div>

          {/* Retro Window Control Buttons (Desktop only to prevent mobile clutter) */}
          <div className="hidden sm:flex items-center space-x-1.5 pl-1">
            <div className="w-6 h-6 rounded bg-retro-surface border-2 border-retro-cocoa flex items-center justify-center font-bold text-xs text-retro-cocoa shadow-[1px_1px_0px_#34201F] cursor-pointer">
              _
            </div>
            <div className="w-6 h-6 rounded bg-retro-coral border-2 border-retro-cocoa flex items-center justify-center font-bold text-xs text-white shadow-[1px_1px_0px_#34201F] cursor-pointer">
              ✕
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
