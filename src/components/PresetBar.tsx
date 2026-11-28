import React, { useState, useEffect, useRef } from 'react';
import { CompressionSettings, CompressionLevel, OutputFormat } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface PresetBarProps {
  settings: CompressionSettings;
  onChange: (settings: CompressionSettings) => void;
}

export const PresetBar: React.FC<PresetBarProps> = ({ settings, onChange }) => {
  const initialStrength = Math.round((1 - settings.quality) * 100);
  const [compressionStrength, setCompressionStrength] = useState<number>(initialStrength);
  const [showExactSize, setShowExactSize] = useState<boolean>(!!settings.targetMaxKB);
  const [exactKBInput, setExactKBInput] = useState<string>(settings.targetMaxKB ? String(settings.targetMaxKB) : '200');

  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const strength = Math.round((1 - settings.quality) * 100);
    setCompressionStrength(strength);
    if (settings.targetMaxKB) {
      setShowExactSize(true);
      setExactKBInput(String(settings.targetMaxKB));
    }
  }, [settings.quality, settings.targetMaxKB]);

  const commitChange = (updated: CompressionSettings) => {
    onChange(updated);
  };

  const handleLevelSelect = (level: CompressionLevel) => {
    let strength = 65;
    let quality = 0.72;

    if (level === 'low') {
      strength = 20;
      quality = 0.90;
    } else if (level === 'balanced') {
      strength = 65;
      quality = 0.72;
    } else if (level === 'high') {
      strength = 85;
      quality = 0.40;
    }

    setCompressionStrength(strength);
    commitChange({
      ...settings,
      level,
      quality,
      targetMaxKB: undefined,
    });
  };

  const handleSliderChange = (newStrength: number) => {
    setCompressionStrength(newStrength);

    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = window.setTimeout(() => {
      const calculatedQuality = Math.max(0.12, Math.min(0.95, (100 - newStrength) / 100));

      let level: CompressionLevel = 'custom';
      if (newStrength <= 25) level = 'low';
      else if (newStrength >= 60 && newStrength <= 70) level = 'balanced';
      else if (newStrength >= 80) level = 'high';

      commitChange({
        ...settings,
        level,
        quality: calculatedQuality,
        targetMaxKB: undefined,
      });
    }, 250);
  };

  const handleFormatSelect = (outputFormat: OutputFormat) => {
    commitChange({
      ...settings,
      outputFormat,
    });
  };

  const handleToggleExactSize = () => {
    if (!showExactSize) {
      setShowExactSize(true);
      const kb = parseInt(exactKBInput, 10) || 200;
      commitChange({
        ...settings,
        level: 'custom',
        targetMaxKB: kb,
      });
    } else {
      setShowExactSize(false);
      commitChange({
        ...settings,
        targetMaxKB: undefined,
      });
    }
  };

  const handleExactKBChange = (val: string) => {
    setExactKBInput(val);
    const parsed = parseInt(val, 10);
    if (parsed && parsed > 10) {
      commitChange({
        ...settings,
        level: 'custom',
        targetMaxKB: parsed,
      });
    }
  };

  let strengthLabel = 'Balanced Profile';
  if (compressionStrength <= 30) strengthLabel = 'Light (Best Quality)';
  else if (compressionStrength >= 75) strengthLabel = 'High (Smallest Size)';
  const currentQualityPercent = Math.round(Math.max(12, Math.min(95, 100 - compressionStrength)));

  return (
    <div className="retro-window overflow-hidden">
      {/* Retro Blue Titlebar */}
      <div className="bg-retro-blue border-b-[3px] border-retro-cocoa px-3 sm:px-4 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <div className="w-3.5 h-3.5 rounded-full bg-retro-cocoa/30 border border-retro-cocoa"></div>
          <span className="font-extrabold text-xs uppercase tracking-wider text-retro-cocoa font-mono">
            COMPRESSION_SETTINGS.INI
          </span>
        </div>

        {/* Format Selector inside titlebar */}
        <div className="flex items-center space-x-1 sm:space-x-1.5 text-xs font-mono">
          <span className="text-retro-cocoa font-bold mr-1 text-[10px] sm:text-[11px] uppercase">Format:</span>
          {(['original', 'image/webp', 'image/jpeg', 'image/png'] as OutputFormat[]).map((fmt) => (
            <button
              key={fmt}
              onClick={() => handleFormatSelect(fmt)}
              className={`px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-bold font-mono border-2 border-retro-cocoa transition-all ${
                settings.outputFormat === fmt
                  ? 'bg-retro-cocoa text-white shadow-none translate-y-0.5'
                  : 'bg-retro-surface text-retro-cocoa hover:bg-retro-cream shadow-[1.5px_1.5px_0px_#34201F]'
              }`}
            >
              {fmt === 'original' ? 'KEEP' : fmt.replace('image/', '').toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Body */}
      <div className="p-4 sm:p-5 bg-retro-surface space-y-4">
        {/* Section Heading */}
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-extrabold text-retro-cocoa uppercase tracking-tight flex items-center space-x-1.5">
            <span>⚙️ SELECT COMPRESSION LEVEL:</span>
          </h4>
        </div>

        {/* 3 Retro Mode Cards - Responsive 3-Column on all devices */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
          {/* Low Compression */}
          <button
            onClick={() => handleLevelSelect('low')}
            className={`p-2 sm:p-3.5 rounded-lg sm:rounded-xl text-left border-2 sm:border-[2.5px] border-retro-cocoa transition-all flex flex-col justify-between ${
              settings.level === 'low' && !settings.targetMaxKB
                ? 'bg-retro-mint shadow-[1px_1px_0px_#34201F] translate-y-0.5 ring-2 ring-retro-cocoa'
                : 'bg-retro-cream hover:-translate-y-0.5 shadow-retro-sm'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-black uppercase font-mono text-retro-cocoa truncate">LOW</span>
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border border-retro-cocoa flex items-center justify-center text-[9px] sm:text-[10px] flex-shrink-0">
                  ⚡
                </span>
              </div>
              <p className="text-[11px] sm:text-xs font-extrabold text-retro-cocoa mt-1 sm:mt-1.5 leading-tight">90% Quality</p>
            </div>
            <p className="hidden sm:block text-[11px] font-bold text-retro-cocoa/70 mt-0.5 font-mono">
              ~30-50% size cut. Crystal clear for photography & portfolios.
            </p>
            <p className="sm:hidden text-[9px] font-mono font-bold text-retro-cocoa/70 mt-1">
              ~40% cut
            </p>
          </button>

          {/* Balanced (Recommended) */}
          <button
            onClick={() => handleLevelSelect('balanced')}
            className={`p-2 sm:p-3.5 rounded-lg sm:rounded-xl text-left border-2 sm:border-[2.5px] border-retro-cocoa transition-all flex flex-col justify-between ${
              settings.level === 'balanced' && !settings.targetMaxKB
                ? 'bg-retro-gold shadow-[1px_1px_0px_#34201F] translate-y-0.5 ring-2 ring-retro-cocoa'
                : 'bg-retro-cream hover:-translate-y-0.5 shadow-retro-sm'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] sm:text-xs font-black uppercase font-mono text-retro-cocoa truncate">BALANCED</span>
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border border-retro-cocoa flex items-center justify-center text-[9px] sm:text-[10px] flex-shrink-0">
                  ⭐
                </span>
              </div>
              <p className="text-[11px] sm:text-xs font-extrabold text-retro-cocoa mt-1 sm:mt-1.5 leading-tight">72% Optimal</p>
            </div>
            <p className="hidden sm:block text-[11px] font-bold text-retro-cocoa/70 mt-0.5 font-mono">
              ~65-80% size cut. Imperceptible difference, best for web & apps.
            </p>
            <p className="sm:hidden text-[9px] font-mono font-bold text-retro-cocoa/70 mt-1">
              ~75% cut
            </p>
          </button>

          {/* High Compression */}
          <button
            onClick={() => handleLevelSelect('high')}
            className={`p-2 sm:p-3.5 rounded-lg sm:rounded-xl text-left border-2 sm:border-[2.5px] border-retro-cocoa transition-all flex flex-col justify-between ${
              settings.level === 'high' && !settings.targetMaxKB
                ? 'bg-retro-coral text-white shadow-[1px_1px_0px_#34201F] translate-y-0.5 ring-2 ring-retro-cocoa'
                : 'bg-retro-cream hover:-translate-y-0.5 shadow-retro-sm'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] sm:text-xs font-black uppercase font-mono truncate ${settings.level === 'high' ? 'text-white' : 'text-retro-cocoa'}`}>
                  HIGH
                </span>
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border border-retro-cocoa flex items-center justify-center text-[9px] sm:text-[10px] text-retro-cocoa flex-shrink-0">
                  🔥
                </span>
              </div>
              <p className={`text-[11px] sm:text-xs font-extrabold mt-1 sm:mt-1.5 leading-tight ${settings.level === 'high' ? 'text-white' : 'text-retro-cocoa'}`}>
                40% Smallest
              </p>
            </div>
            <p className={`hidden sm:block text-[11px] font-bold mt-0.5 font-mono ${settings.level === 'high' ? 'text-white/90' : 'text-retro-cocoa/70'}`}>
              ~85-95% size cut. Deep shrink for Discord & email size limits.
            </p>
            <p className={`sm:hidden text-[9px] font-mono font-bold mt-1 ${settings.level === 'high' ? 'text-white/90' : 'text-retro-cocoa/70'}`}>
              ~90% cut
            </p>
          </button>
        </div>

        {/* Fluid Retro Slider */}
        <div className="pt-3 border-t-2 border-retro-cocoa/15 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between text-xs font-mono font-bold text-retro-cocoa gap-1">
            <span className="flex items-center space-x-1.5 flex-wrap">
              <span>STRENGTH:</span>
              <span className="bg-retro-gold px-2 py-0.5 rounded border border-retro-cocoa shadow-[1px_1px_0px_#34201F]">
                {compressionStrength}%
              </span>
              <span className="text-retro-cocoa/70 text-[11px]">({strengthLabel})</span>
            </span>
            <span>
              QUALITY: <span className="bg-retro-softblue px-2 py-0.5 rounded border border-retro-cocoa">{currentQualityPercent}%</span>
            </span>
          </div>

          {/* Full-width responsive slider on mobile & desktop */}
          <div className="w-full space-y-1.5">
            <div className="w-full px-0.5">
              <input
                type="range"
                min="10"
                max="90"
                step="1"
                value={compressionStrength}
                onChange={(e) => handleSliderChange(parseInt(e.target.value, 10))}
                className="w-full cursor-pointer block"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] font-mono font-extrabold text-retro-cocoa uppercase">
              <span className="bg-retro-cream px-2 py-0.5 rounded border border-retro-cocoa">
                LOW (BEST QUALITY)
              </span>
              <span className="bg-retro-coral text-white px-2 py-0.5 rounded border border-retro-cocoa shadow-[1px_1px_0px_#34201F]">
                HIGH (SMALLEST FILE)
              </span>
            </div>
          </div>
        </div>

        {/* Optional Exact Target Drawer */}
        <div className="pt-2 border-t-2 border-retro-cocoa/15">
          <button
            onClick={handleToggleExactSize}
            className="text-[11px] sm:text-xs font-mono font-bold text-retro-cocoa hover:text-retro-coral flex items-center space-x-1.5 transition-colors text-left"
          >
            {showExactSize ? <ChevronUp className="w-4 h-4 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 flex-shrink-0" />}
            <span>NEED AN EXACT FILE SIZE LIMIT? (e.g. Under 200 KB)</span>
          </button>

          {showExactSize && (
            <div className="mt-2.5 p-3 bg-retro-cream rounded-xl border-2 border-retro-cocoa flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 text-xs font-mono">
              <span className="font-bold text-retro-cocoa uppercase text-[11px] sm:text-xs">STRICTLY COMPRESS TO UNDER:</span>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  min="20"
                  max="5000"
                  step="10"
                  value={exactKBInput}
                  onChange={(e) => handleExactKBChange(e.target.value)}
                  className="w-20 sm:w-24 px-2 py-1 bg-white border-2 border-retro-cocoa rounded-lg text-retro-cocoa font-black text-center focus:outline-none shadow-[1.5px_1.5px_0px_#34201F]"
                />
                <span className="font-bold text-retro-cocoa">KB</span>
              </div>
              <span className="text-[10px] sm:text-[11px] text-retro-cocoa/80 font-bold">
                (Binary search will iterate to satisfy under {exactKBInput} KB)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
