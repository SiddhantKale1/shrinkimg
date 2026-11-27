import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  onNavigateHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateHome }) => {
  return (
    <header className="border-b-[3px] border-retro-cocoa bg-[#FFFDF9]/95 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Clean Brand Logo & Name */}
        <div
          onClick={onNavigateHome}
          className="flex items-center space-x-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 flex-shrink-0 group-hover:scale-105 transition-transform">
            <img src="/logo.svg" alt="ShrinkIMG Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-black text-2xl tracking-tight text-retro-cocoa uppercase group-hover:text-retro-coral transition-colors">
                SHRINK<span className="text-retro-coral group-hover:text-retro-cocoa">IMG</span>
              </span>
              <span className="text-[10px] font-black uppercase bg-retro-mint text-retro-cocoa px-2 py-0.5 rounded-full border-[1.5px] border-retro-cocoa shadow-[1px_1px_0px_#34201F]">
                FREE
              </span>
            </div>
            <p className="text-[11px] font-bold text-retro-cocoa/70 hidden sm:block font-mono">
              Batch Image Compressor
            </p>
          </div>
        </div>

        {/* Right: Clean, Non-Technical Badges & Window Controls */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 bg-retro-cream text-retro-cocoa text-xs font-bold px-3 py-1.5 rounded-lg border-2 border-retro-cocoa shadow-retro-sm font-mono">
            <Sparkles className="w-3.5 h-3.5 text-retro-gold fill-retro-gold" />
            <span>100% PRIVATE</span>
          </div>

          {/* Retro Window Control Buttons */}
          <div className="flex items-center space-x-1.5 pl-1">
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
