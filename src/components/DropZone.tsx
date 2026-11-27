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
      <div className="bg-retro-mint border-b-[3px] border-retro-cocoa px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-3.5 h-3.5 rounded-full bg-retro-cocoa/30 border border-retro-cocoa"></div>
          <span className="font-extrabold text-xs uppercase tracking-wider text-retro-cocoa font-mono">
            DROP_ZONE (SELECT IMAGES)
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

      {/* Interior Body with Retro Image Frame Icon */}
      <div className="p-8 sm:p-12 text-center bg-[#FFFDF9] flex flex-col items-center justify-center space-y-4">
        {/* Retro Image Frame Icon (Replaces the Cloud Upload) */}
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
          isDragOver 
            ? 'bg-retro-coral text-white scale-105 shadow-retro' 
            : 'bg-retro-gold border-[2.5px] border-retro-cocoa shadow-retro-sm text-retro-cocoa'
        }`}>
          <ImageIcon className="w-8 h-8 stroke-[2.2]" />
        </div>

        {/* Text */}
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-retro-cocoa tracking-tight uppercase">
            Drop up to 50 photos here, or <span className="underline decoration-retro-coral decoration-2 text-retro-coral">browse files</span>
          </h3>
          <p className="text-xs sm:text-sm font-bold text-retro-cocoa/70 mt-1 font-mono">
            Supports JPG, PNG, WebP, AVIF • Paste images directly with Ctrl+V
          </p>
        </div>

        {/* Badge */}
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-retro-cocoa bg-retro-cream border-2 border-retro-cocoa shadow-[2px_2px_0px_#34201F] px-3.5 py-1.5 rounded-lg">
          <Sparkles className="w-3.5 h-3.5 text-retro-gold fill-retro-gold" />
          <span>Batch Processed Instantly in Your Browser</span>
        </div>
      </div>
    </div>
  );
};
