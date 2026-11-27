import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { DropZone } from './components/DropZone';
import { PresetBar } from './components/PresetBar';
import { QueueItem } from './components/QueueItem';
import { SummaryBar } from './components/SummaryBar';
import { ComparisonModal } from './components/ComparisonModal';
import { AdContainer } from './components/AdContainer';
import { CompressedItem, CompressionSettings } from './types';
import { BatchProcessor } from './utils/batchQueue';
import JSZip from 'jszip';
import { Shield } from 'lucide-react';

export const App: React.FC = () => {
  const [items, setItems] = useState<CompressedItem[]>([]);
  const [settings, setSettings] = useState<CompressionSettings>({
    level: 'balanced',
    quality: 0.72,
    outputFormat: 'original',
  });
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [inspectedItem, setInspectedItem] = useState<CompressedItem | null>(null);

  const processorRef = useRef<BatchProcessor | null>(null);

  useEffect(() => {
    processorRef.current = new BatchProcessor((updatedItems) => {
      setItems(updatedItems);
    }, 3);
  }, []);

  const triggerProcessing = useCallback(
    (currentItems: CompressedItem[], currentSettings: CompressionSettings) => {
      if (!processorRef.current) return;
      processorRef.current.updateQueue(currentItems);
      processorRef.current.processQueue(currentSettings);
    },
    []
  );

  const handleFilesDropped = (newFiles: File[]) => {
    const newItems: CompressedItem[] = newFiles.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      file,
      name: file.name,
      originalSize: file.size,
      originalUrl: URL.createObjectURL(file),
      status: 'pending',
      progress: 0,
    }));

    setItems((prev) => {
      const merged = [...prev, ...newItems];
      setTimeout(() => triggerProcessing(merged, settings), 50);
      return merged;
    });
  };

  const handleSettingsChange = (newSettings: CompressionSettings) => {
    setSettings(newSettings);
    setItems((prev) => {
      const reset = prev.map((item) => ({
        ...item,
        status: 'pending' as const,
        progress: 0,
      }));
      setTimeout(() => triggerProcessing(reset, newSettings), 50);
      return reset;
    });
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => {
      const filtered = prev.filter((item) => {
        if (item.id === id) {
          URL.revokeObjectURL(item.originalUrl);
          if (item.compressedUrl) URL.revokeObjectURL(item.compressedUrl);
          return false;
        }
        return true;
      });
      processorRef.current?.updateQueue(filtered);
      return filtered;
    });
  };

  const handleClearAll = () => {
    items.forEach((item) => {
      URL.revokeObjectURL(item.originalUrl);
      if (item.compressedUrl) URL.revokeObjectURL(item.compressedUrl);
    });
    setItems([]);
    processorRef.current?.updateQueue([]);
  };

  const handleDownloadAllZip = async () => {
    const completed = items.filter((i) => i.status === 'done' && i.compressedBlob);
    if (completed.length === 0) return;

    setIsZipping(true);
    try {
      const zip = new JSZip();
      completed.forEach((item) => {
        if (item.compressedBlob) {
          const parts = item.name.split('.');
          const ext = parts.pop();
          const targetExt = settings.outputFormat === 'original' 
            ? ext 
            : settings.outputFormat.replace('image/', '');
          const filename = `${parts.join('.')}-min.${targetExt}`;
          zip.file(filename, item.compressedBlob);
        }
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(zipBlob);
      a.download = `pressbyte-batch-${new Date().toISOString().slice(0, 10)}.zip`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      console.error('ZIP generation failed', err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Header />

      {/* Decorative Retro Sparkles & Stickers from Reference Image */}
      <div className="absolute top-20 left-4 text-retro-cocoa select-none pointer-events-none hidden lg:block opacity-60">
        <span className="text-3xl font-black">✦</span>
      </div>
      <div className="absolute top-28 right-8 text-retro-cocoa select-none pointer-events-none hidden lg:block opacity-60">
        <span className="text-2xl font-black">✦</span>
      </div>
      <div className="absolute top-[480px] left-6 text-retro-cocoa select-none pointer-events-none hidden xl:block opacity-50">
        <span className="text-xl font-black">✦</span>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Retro Dialog Title Box */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-2 bg-retro-surface px-4 py-1.5 rounded-full border-2 border-retro-cocoa shadow-retro-sm">
            <span className="text-sm">⭐</span>
            <span className="text-xs font-mono font-black text-retro-cocoa uppercase tracking-wider">
              FREE BATCH IMAGE COMPRESSOR
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-retro-cocoa uppercase">
            SHRINK 50 PHOTOS AT ONCE. <br />
            <span className="bg-retro-gold px-2 py-0.5 rounded-md border-2 border-retro-cocoa shadow-retro-sm inline-block mt-1">
              ZERO LOSS OF QUALITY.
            </span>
          </h1>

          <p className="text-xs sm:text-sm font-bold text-retro-cocoa/80 font-mono max-w-xl mx-auto">
            100% processed on your computer. Files never touch any cloud server. Fast, private, and unlimited.
          </p>
        </div>

        {/* Drop Zone (Matches "COPYING DATA!" window) */}
        <DropZone onFilesDropped={handleFilesDropped} />

        {/* Compression Presets & Target Sizing */}
        <PresetBar
          settings={settings}
          onChange={handleSettingsChange}
        />

        {/* Queue & Layout */}
        {items.length > 0 && (
          <div className="space-y-5">
            {/* Summary Bar */}
            <SummaryBar
              items={items}
              isZipping={isZipping}
              onDownloadAllZip={handleDownloadAllZip}
              onClearAll={handleClearAll}
            />

            {/* Main Content + Ad Side Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Queue List */}
              <div className="lg:col-span-2 space-y-3 max-h-[620px] overflow-y-auto pr-1">
                {items.map((item) => (
                  <QueueItem
                    key={item.id}
                    item={item}
                    onRemove={handleRemoveItem}
                    onInspect={(target) => setInspectedItem(target)}
                  />
                ))}
              </div>

              {/* Sidebar Display Ad Unit */}
              <div className="space-y-4 flex flex-col items-center">
                <AdContainer slotType="rectangle" label="SPONSOR ADVERTISEMENT" />

                <div className="retro-window-sm p-4 w-full bg-retro-cream text-xs font-mono text-retro-cocoa space-y-2">
                  <div className="flex items-center space-x-2 font-black uppercase text-retro-cocoa">
                    <Shield className="w-4 h-4 text-retro-cocoa" />
                    <span>PRIVACY CONTRACT:</span>
                  </div>
                  <p className="text-[11px] font-bold leading-relaxed text-retro-cocoa/80">
                    Your photos are encoded directly in your browser's RAM via Canvas & Web Workers. No remote uploads exist in this codebase.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Leaderboard Ad */}
            <div className="pt-2">
              <AdContainer slotType="leaderboard" />
            </div>
          </div>
        )}

        {/* Retro Feature Cards (If empty state) */}
        {items.length === 0 && (
          <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="retro-window-sm p-4 bg-retro-surface space-y-2">
              <div className="w-9 h-9 rounded-lg bg-retro-gold border-2 border-retro-cocoa shadow-retro-sm flex items-center justify-center text-retro-cocoa font-bold text-base">
                ⚡
              </div>
              <h4 className="text-sm font-black uppercase text-retro-cocoa font-mono">PARALLEL THREADS</h4>
              <p className="text-xs font-bold text-retro-cocoa/75 font-mono leading-relaxed">
                Compresses 50 photos simultaneously across multi-core CPU threads in seconds.
              </p>
            </div>

            <div className="retro-window-sm p-4 bg-retro-surface space-y-2">
              <div className="w-9 h-9 rounded-lg bg-retro-mint border-2 border-retro-cocoa shadow-retro-sm flex items-center justify-center text-retro-cocoa font-bold text-base">
                🔒
              </div>
              <h4 className="text-sm font-black uppercase text-retro-cocoa font-mono">100% PRIVATE</h4>
              <p className="text-xs font-bold text-retro-cocoa/75 font-mono leading-relaxed">
                Zero cloud API calls. Safe for confidential IDs, documents, and private photos.
              </p>
            </div>

            <div className="retro-window-sm p-4 bg-retro-surface space-y-2">
              <div className="w-9 h-9 rounded-lg bg-retro-softblue border-2 border-retro-cocoa shadow-retro-sm flex items-center justify-center text-retro-cocoa font-bold text-base">
                🎯
              </div>
              <h4 className="text-sm font-black uppercase text-retro-cocoa font-mono">TARGET KB SIZES</h4>
              <p className="text-xs font-bold text-retro-cocoa/75 font-mono leading-relaxed">
                Binary-search size limiter to easily pass government visa and passport portal constraints.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Comparison Modal */}
      <ComparisonModal
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
      />

      <footer className="border-t-[3px] border-retro-cocoa bg-retro-surface py-5 mt-12 text-center text-xs font-mono font-bold text-retro-cocoa">
        <p>SHRINKIMG © 2026 • FAST BATCH IMAGE COMPRESSOR • 100% FREE</p>
      </footer>
    </div>
  );
};
