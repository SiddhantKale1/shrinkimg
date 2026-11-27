import React from 'react';
import { CompressedItem } from '../types';
import { formatBytes } from '../utils/formatters';
import { Download, Trash2, Loader2 } from 'lucide-react';

interface SummaryBarProps {
  items: CompressedItem[];
  isZipping: boolean;
  onDownloadAllZip: () => void;
  onClearAll: () => void;
}

export const SummaryBar: React.FC<SummaryBarProps> = ({
  items,
  isZipping,
  onDownloadAllZip,
  onClearAll,
}) => {
  const completedItems = items.filter((i) => i.status === 'done');
  const totalOriginal = completedItems.reduce((acc, curr) => acc + curr.originalSize, 0);
  const totalCompressed = completedItems.reduce((acc, curr) => acc + (curr.compressedSize || curr.originalSize), 0);
  const totalSaved = Math.max(0, totalOriginal - totalCompressed);
  const savingsPercent = totalOriginal > 0 ? Math.round((totalSaved / totalOriginal) * 100) : 0;

  return (
    <div className="retro-window overflow-hidden">
      {/* Retro Gold Titlebar (Matches DOWNLOADING in reference image) */}
      <div className="bg-retro-gold border-b-[3px] border-retro-cocoa px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3.5 h-3.5 rounded-full bg-retro-cocoa/30 border border-retro-cocoa"></div>
          <span className="font-extrabold text-xs uppercase tracking-wider text-retro-cocoa font-mono">
            DOWNLOADING & BATCH COMPRESSION STATUS
          </span>
        </div>

        <div className="flex items-center space-x-1.5">
          <div className="w-5 h-5 rounded bg-retro-surface border-2 border-retro-cocoa flex items-center justify-center font-bold text-[10px] text-retro-cocoa shadow-[1px_1px_0px_#34201F]">
            _
          </div>
          <div className="w-5 h-5 rounded bg-retro-coral border-2 border-retro-cocoa flex items-center justify-center font-bold text-[10px] text-white shadow-[1px_1px_0px_#34201F]">
            ✕
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 sm:p-5 bg-retro-surface flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Segmented Retro Counters */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <div className="bg-retro-cream p-2.5 rounded-xl border-2 border-retro-cocoa shadow-[2px_2px_0px_#34201F]">
            <span className="text-[10px] font-mono font-bold text-retro-cocoa/70 uppercase block">FILES PROCESSED</span>
            <span className="text-sm sm:text-base font-black font-mono text-retro-cocoa">
              {completedItems.length} / {items.length}
            </span>
          </div>

          <div className="bg-retro-cream p-2.5 rounded-xl border-2 border-retro-cocoa shadow-[2px_2px_0px_#34201F]">
            <span className="text-[10px] font-mono font-bold text-retro-cocoa/70 uppercase block">ORIGINAL ▶ COMPRESSED</span>
            <span className="text-sm sm:text-base font-mono text-retro-cocoa font-bold">
              <span>{formatBytes(totalOriginal)}</span>
              <span className="mx-1 text-retro-cocoa font-black">▶</span>
              <span className="font-black text-retro-mint bg-retro-cocoa px-1.5 py-0.5 rounded text-xs">{formatBytes(totalCompressed)}</span>
            </span>
          </div>

          <div className="bg-retro-mint p-2.5 rounded-xl border-2 border-retro-cocoa shadow-[2px_2px_0px_#34201F]">
            <span className="text-[10px] font-mono font-bold text-retro-cocoa uppercase block">TOTAL SAVINGS</span>
            <span className="text-sm sm:text-base font-mono font-black text-retro-cocoa">
              {formatBytes(totalSaved)} (-{savingsPercent}%)
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onClearAll}
            className="retro-btn px-3 py-2.5 bg-retro-cream text-xs font-mono font-bold text-retro-cocoa flex items-center space-x-1.5"
          >
            <Trash2 className="w-3.5 h-3.5 text-retro-coral" />
            <span>CLEAR</span>
          </button>

          <button
            onClick={onDownloadAllZip}
            disabled={completedItems.length === 0 || isZipping}
            className="retro-btn flex-1 sm:flex-initial px-5 py-2.5 bg-retro-gold hover:bg-[#F2BE56] text-retro-cocoa font-mono text-xs font-black uppercase tracking-wider disabled:opacity-50 flex items-center justify-center space-x-2 shadow-retro"
          >
            {isZipping ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-retro-cocoa" />
                <span>PACKAGING ZIP...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-retro-cocoa" />
                <span>DOWNLOAD ALL ({completedItems.length} FILES .ZIP)</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
