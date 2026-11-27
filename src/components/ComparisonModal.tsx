import React, { useState } from 'react';
import { CompressedItem } from '../types';
import { formatBytes } from '../utils/formatters';
import { ZoomIn, ZoomOut, Check } from 'lucide-react';

interface ComparisonModalProps {
  item: CompressedItem | null;
  onClose: () => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({ item, onClose }) => {
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [isZoomed, setIsZoomed] = useState<boolean>(false);

  if (!item || !item.compressedUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-retro-cocoa/60 backdrop-blur-xs select-none">
      <div className="retro-window max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden bg-retro-surface">
        {/* Retro Blue Header (Matches PLAY VIDEO in reference image) */}
        <div className="bg-retro-blue border-b-[3px] border-retro-cocoa px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3.5 h-3.5 rounded-full bg-retro-cocoa/30 border border-retro-cocoa"></div>
            <span className="font-extrabold text-xs uppercase tracking-wider text-retro-cocoa font-mono">
              INSPECT QUALITY ! (PREVIEW.EXE)
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="w-6 h-6 rounded bg-retro-surface border-2 border-retro-cocoa flex items-center justify-center font-bold text-xs text-retro-cocoa shadow-[1px_1px_0px_#34201F]"
              title={isZoomed ? 'Zoom Out' : 'Zoom 100%'}
            >
              {isZoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onClose}
              className="w-6 h-6 rounded bg-retro-coral border-2 border-retro-cocoa flex items-center justify-center font-bold text-xs text-white shadow-[1px_1px_0px_#34201F]"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Info Strip */}
        <div className="px-4 py-2 bg-retro-cream border-b-2 border-retro-cocoa flex items-center justify-between text-xs font-mono font-bold text-retro-cocoa">
          <span className="truncate max-w-sm">{item.name}</span>
          <div className="flex items-center space-x-3">
            <span>ORIGINAL: {formatBytes(item.originalSize)}</span>
            <span>▶</span>
            <span className="bg-retro-mint px-1.5 py-0.5 rounded border border-retro-cocoa">
              COMPRESSED: {formatBytes(item.compressedSize || 0)} (-{item.savingsPercent}%)
            </span>
          </div>
        </div>

        {/* Viewport with Retro Checkerboard Canvas */}
        <div 
          className="relative flex-1 overflow-hidden flex items-center justify-center p-6 min-h-[360px]"
          style={{
            backgroundImage: `
              linear-gradient(45deg, #EAD7CB 25%, transparent 25%), 
              linear-gradient(-45deg, #EAD7CB 25%, transparent 25%), 
              linear-gradient(45deg, transparent 75%, #EAD7CB 75%), 
              linear-gradient(-45deg, transparent 75%, #EAD7CB 75%)
            `,
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
          }}
        >
          <div className={`relative max-w-full max-h-[58vh] overflow-hidden rounded-xl border-[3px] border-retro-cocoa shadow-retro ${
            isZoomed ? 'scale-150 transition-transform duration-200 cursor-move' : ''
          }`}>
            {/* Compressed Underneath */}
            <img
              src={item.compressedUrl}
              alt="Compressed"
              className="max-h-[58vh] max-w-full object-contain block pointer-events-none"
            />

            {/* Original Clipped on Left */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={item.originalUrl}
                alt="Original"
                className="max-h-[58vh] max-w-full object-contain block"
              />
            </div>

            {/* Retro Yellow Divider Bar */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-retro-gold border-x border-retro-cocoa pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-lg bg-retro-gold border-2 border-retro-cocoa text-retro-cocoa flex items-center justify-center shadow-retro-sm font-black text-xs">
                ↔
              </div>
            </div>

            {/* Retro Badges */}
            <div className="absolute top-3 left-3 bg-retro-surface border-2 border-retro-cocoa text-retro-cocoa text-[11px] font-mono font-bold px-2 py-0.5 rounded-md shadow-retro-sm">
              ORIGINAL
            </div>
            <div className="absolute top-3 right-3 bg-retro-mint border-2 border-retro-cocoa text-retro-cocoa text-[11px] font-mono font-black px-2 py-0.5 rounded-md shadow-retro-sm">
              COMPRESSED
            </div>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="p-4 border-t-[3px] border-retro-cocoa bg-retro-cream flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="w-full sm:max-w-md flex items-center space-x-3">
            <span className="text-xs font-mono font-extrabold text-retro-cocoa uppercase">Original</span>
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={(e) => setSliderPos(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
            <span className="text-xs font-mono font-extrabold text-retro-cocoa uppercase">Compressed</span>
          </div>

          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1.5 text-xs font-mono font-black text-retro-cocoa bg-retro-mint px-3 py-1.5 rounded-lg border-2 border-retro-cocoa shadow-retro-sm">
              <Check className="w-4 h-4 text-retro-cocoa" />
              <span>0% VISIBLE ARTIFACTS</span>
            </div>
            <button
              onClick={onClose}
              className="retro-btn px-4 py-1.5 bg-retro-surface text-retro-cocoa font-mono font-bold text-xs"
            >
              OK (CLOSE)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
