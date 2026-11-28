import React, { useState, useRef, useEffect } from 'react';
import { Image as ImageIcon, Sparkles } from 'lucide-react';

interface DropZoneProps {
  onFilesDropped: (files: File[]) => void;
  disabled?: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({ onFilesDropped, disabled }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const validFiles: File[] = [];
      for (let i = 0; i < e.dataTransfer.files.length; i++) {
        const file = e.dataTransfer.files[i];
        if (file.type.startsWith('image/')) {
          validFiles.push(file);
        }
      }
      if (validFiles.length > 0) {
        onFilesDropped(validFiles);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const validFiles: File[] = [];
      for (let i = 0; i < e.target.files.length; i++) {
        const file = e.target.files[i];
        if (file.type.startsWith('image/')) {
          validFiles.push(file);
        }
      }
      if (validFiles.length > 0) {
        onFilesDropped(validFiles);
      }
      e.target.value = '';
    }
  };

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (!e.clipboardData) return;
      const items = e.clipboardData.items;
      const pastedFiles: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) pastedFiles.push(file);
        }
      }
      if (pastedFiles.length > 0) {
        onFilesDropped(pastedFiles);
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [onFilesDropped]);

  return (
    <div
      onClick={() => fileInputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragOver(true);
      }}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleDrop}
      className={`retro-window cursor-pointer overflow-hidden transition-all duration-150 select-none ${
        isDragOver ? 'scale-[0.99] border-retro-coral shadow-none' : 'hover:-translate-y-0.5'
      }`}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="hidden"
      />

      {/* Retro Mint Titlebar */}
      <div className="bg-retro-mint border-b-[3px] border-retro-cocoa px-3 sm:px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-retro-cocoa/30 border border-retro-cocoa"></div>
          <span className="font-extrabold text-[11px] sm:text-xs uppercase tracking-wider text-retro-cocoa font-mono">
            DROP_ZONE (SELECT IMAGES)
          </span>
        </div>

        <div className="hidden sm:flex items-center space-x-1.5">
          <div className="w-5 h-5 rounded bg-retro-surface border-2 border-retro-cocoa flex items-center justify-center font-bold text-[10px] text-retro-cocoa shadow-[1px_1px_0px_#34201F]">
            _
          </div>
          <div className="w-5 h-5 rounded bg-retro-coral border-2 border-retro-cocoa flex items-center justify-center font-bold text-[10px] text-white shadow-[1px_1px_0px_#34201F]">
            ✕
          </div>
        </div>
      </div>

      {/* Interior Body with Retro Image Frame Icon */}
      <div className="p-5 sm:p-10 text-center bg-[#FFFDF9] flex flex-col items-center justify-center space-y-3 sm:space-y-4">
        {/* Retro Image Frame Icon */}
        <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all ${
          isDragOver 
            ? 'bg-retro-coral text-white scale-105 shadow-retro' 
            : 'bg-retro-gold border-[2.5px] border-retro-cocoa shadow-retro-sm text-retro-cocoa'
        }`}>
          <ImageIcon className="w-6 h-6 sm:w-8 sm:h-8 stroke-[2.2]" />
        </div>

        {/* Text */}
        <div className="px-1">
          <h3 className="text-base sm:text-2xl font-black text-retro-cocoa tracking-tight uppercase leading-snug">
            Drop up to 50 photos here, or <span className="underline decoration-retro-coral decoration-2 text-retro-coral">browse files</span>
          </h3>
          <p className="text-[11px] sm:text-sm font-bold text-retro-cocoa/70 mt-1 font-mono">
            Supports JPG, PNG, WebP, AVIF <span className="hidden sm:inline">• Paste directly with Ctrl+V</span>
          </p>
        </div>

        {/* Badge */}
        <div className="flex items-center space-x-1.5 sm:space-x-2 text-[10px] sm:text-xs font-mono font-bold text-retro-cocoa bg-retro-cream border-2 border-retro-cocoa shadow-[2px_2px_0px_#34201F] px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-lg">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-retro-gold fill-retro-gold flex-shrink-0" />
          <span>Batch Processed Instantly in Your Browser</span>
        </div>
      </div>
    </div>
  );
};
