import React from 'react';
import { CompressedItem } from '../types';
import { formatBytes } from '../utils/formatters';
import { Download, Trash2, Eye, Loader2 } from 'lucide-react';

interface QueueItemProps {
  item: CompressedItem;
  onRemove: (id: string) => void;
  onInspect: (item: CompressedItem) => void;
}

export const QueueItem: React.FC<QueueItemProps> = ({ item, onRemove, onInspect }) => {
  const downloadSingle = () => {
    if (!item.compressedUrl) return;
    const a = document.createElement('a');
    a.href = item.compressedUrl;
    const parts = item.name.split('.');
    const ext = parts.pop();
    a.download = `${parts.join('.')}-min.${ext}`;
    a.click();
  };

  return (
    <div className="retro-window-sm p-2.5 sm:p-3.5 transition-transform hover:-translate-y-0.5">
      {/* Desktop Layout */}
      <div className="hidden sm:flex sm:items-center justify-between gap-3">
        {/* Left: Thumbnail & Name */}
        <div className="flex items-center space-x-3 min-w-0">
          <div className="w-12 h-12 rounded-lg bg-retro-softblue border-2 border-retro-cocoa overflow-hidden flex-shrink-0 shadow-[1.5px_1.5px_0px_#34201F] relative">
            <img
              src={item.compressedUrl || item.originalUrl}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-extrabold text-retro-cocoa truncate max-w-[200px] sm:max-w-xs font-mono" title={item.name}>
              {item.name}
            </h4>
            <div className="flex items-center space-x-2 text-xs font-mono text-retro-cocoa/70 mt-0.5 font-bold">
              <span>{formatBytes(item.originalSize)}</span>
              {item.status === 'done' && item.compressedSize !== undefined && (
                <>
                  <span className="text-retro-cocoa">▶</span>
                  <span className="font-black text-retro-cocoa bg-retro-mint px-1.5 py-0.5 rounded border border-retro-cocoa">
                    {formatBytes(item.compressedSize)}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Center: Status & Savings */}
        <div className="flex items-center justify-center space-x-2">
          {item.status === 'processing' && (
            <div className="flex items-center space-x-1.5 text-xs font-mono font-bold text-retro-cocoa bg-retro-gold px-2.5 py-1 rounded-lg border-2 border-retro-cocoa shadow-[1.5px_1.5px_0px_#34201F]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>PROCESSING {item.progress}%</span>
            </div>
          )}

          {item.status === 'done' && item.savingsPercent !== undefined && (
            <div className="flex items-center space-x-1 bg-retro-mint text-retro-cocoa text-xs font-mono font-black px-2.5 py-1 rounded-lg border-2 border-retro-cocoa shadow-[1.5px_1.5px_0px_#34201F]">
              <span>-{item.savingsPercent}% SAVED</span>
            </div>
          )}

          {item.status === 'error' && (
            <div className="flex items-center space-x-1 text-xs font-mono font-bold text-white bg-retro-coral px-2.5 py-1 rounded-lg border-2 border-retro-cocoa shadow-[1.5px_1.5px_0px_#34201F]">
              <span>ERROR</span>
            </div>
          )}

          {item.status === 'pending' && (
            <span className="text-xs font-mono font-bold text-retro-cocoa bg-retro-cream px-2.5 py-1 rounded-lg border-2 border-retro-cocoa">
              WAITING...
            </span>
          )}
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end space-x-2">
          {item.status === 'done' && (
            <>
              <button
                onClick={() => onInspect(item)}
                title="Inspect Quality (Before vs After)"
                className="retro-btn px-2.5 py-1 bg-retro-softblue text-retro-cocoa text-xs flex items-center space-x-1 font-mono"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>INSPECT</span>
              </button>

              <button
                onClick={downloadSingle}
                title="Download Compressed File"
                className="retro-btn px-2.5 py-1 bg-retro-gold text-retro-cocoa text-xs flex items-center space-x-1 font-mono"
              >
                <Download className="w-3.5 h-3.5" />
                <span>SAVE</span>
              </button>
            </>
          )}

          <button
            onClick={() => onRemove(item.id)}
            title="Remove from batch"
            className="retro-btn p-1.5 bg-retro-cream text-retro-coral hover:bg-retro-coral hover:text-white"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Streamlined Mobile Layout */}
      <div className="sm:hidden space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2.5 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-retro-softblue border-2 border-retro-cocoa overflow-hidden flex-shrink-0 shadow-[1px_1px_0px_#34201F]">
              <img
                src={item.compressedUrl || item.originalUrl}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <h4 className="text-[11px] font-extrabold text-retro-cocoa truncate font-mono max-w-[160px]" title={item.name}>
                {item.name}
              </h4>
              <div className="flex items-center space-x-1 text-[10px] font-mono text-retro-cocoa/70 font-bold mt-0.5">
                <span>{formatBytes(item.originalSize)}</span>
                {item.status === 'done' && item.compressedSize !== undefined && (
                  <>
                    <span>▶</span>
                    <span className="font-black text-retro-cocoa bg-retro-mint px-1 rounded border border-retro-cocoa">
                      {formatBytes(item.compressedSize)}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1.5 flex-shrink-0">
            {item.status === 'done' && item.savingsPercent !== undefined && (
              <span className="bg-retro-mint text-retro-cocoa text-[10px] font-mono font-black px-1.5 py-0.5 rounded border border-retro-cocoa shadow-[1px_1px_0px_#34201F]">
                -{item.savingsPercent}%
              </span>
            )}
            <button
              onClick={() => onRemove(item.id)}
              title="Remove"
              className="retro-btn p-1 bg-retro-cream text-retro-coral"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile Action Buttons Bar */}
        {item.status === 'done' && (
          <div className="flex items-center gap-2 pt-1.5 border-t border-retro-cocoa/10">
            <button
              onClick={() => onInspect(item)}
              className="retro-btn flex-1 py-1 bg-retro-softblue text-retro-cocoa text-[10px] flex items-center justify-center space-x-1 font-mono font-bold"
            >
              <Eye className="w-3 h-3" />
              <span>INSPECT</span>
            </button>
            <button
              onClick={downloadSingle}
              className="retro-btn flex-1 py-1 bg-retro-gold text-retro-cocoa text-[10px] flex items-center justify-center space-x-1 font-mono font-bold"
            >
              <Download className="w-3 h-3" />
              <span>SAVE</span>
            </button>
          </div>
        )}

        {item.status === 'processing' && (
          <div className="flex items-center space-x-1.5 text-[10px] font-mono font-bold text-retro-cocoa bg-retro-gold px-2 py-0.5 rounded border border-retro-cocoa">
            <Loader2 className="w-3 h-3 animate-spin" />
            <span>PROCESSING {item.progress}%</span>
          </div>
        )}
      </div>
    </div>
  );
};
