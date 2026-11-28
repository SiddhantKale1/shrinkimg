import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { DropZone } from './components/DropZone';
import { PresetBar } from './components/PresetBar';
import { QueueItem } from './components/QueueItem';
import { SummaryBar } from './components/SummaryBar';
import { ComparisonModal } from './components/ComparisonModal';
import { AdContainer } from './components/AdContainer';
import { LegalModal, LegalTab } from './components/LegalModal';
import { CompressedItem, CompressionSettings } from './types';
import { BatchProcessor } from './utils/batchQueue';
import { sanitizeFileName, validateImageFile, MAX_BATCH_FILE_COUNT } from './utils/security';
import JSZip from 'jszip';
import { Shield, AlertTriangle } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { SeoContent, SEO_ROUTES } from './components/SeoContent';

export const App: React.FC = () => {
  const [items, setItems] = useState<CompressedItem[]>([]);
  const [settings, setSettings] = useState<CompressionSettings>({
    level: 'balanced',
    quality: 0.72,
    outputFormat: 'original',
  });
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [inspectedItem, setInspectedItem] = useState<CompressedItem | null>(null);

  // Security & Notification state
  const [validationWarning, setValidationWarning] = useState<string | null>(null);

  // Legal Modal State
  const [isLegalOpen, setIsLegalOpen] = useState<boolean>(false);
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTab>('privacy');

  // Client-Side Programmatic SEO Routing
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const p = window.location.pathname;
      return SEO_ROUTES[p] ? p : '/';
    }
    return '/';
  });

  const activeSeo = SEO_ROUTES[currentPath] || SEO_ROUTES['/'];

  const handleNavigate = (newPath: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', newPath);
    }
    setCurrentPath(newPath);
  };

  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname;
      setCurrentPath(SEO_ROUTES[p] ? p : '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = activeSeo.pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', activeSeo.metaDescription);
      }
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `https://www.shrinkimg.in${currentPath === '/' ? '' : currentPath}`);
    }

    if (activeSeo.defaultSettings) {
      setSettings((prev) => ({
        ...prev,
        ...activeSeo.defaultSettings,
      }));
    }
  }, [currentPath]);

  // Completion Toast State & Queue Ref
  const [showCompletionToast, setShowCompletionToast] = useState<boolean>(false);
  const prevCompletedCountRef = useRef<number>(0);
  const queueSectionRef = useRef<HTMLDivElement | null>(null);

  const completedItems = items.filter((i) => i.status === 'done');
  const completedCount = completedItems.length;

  useEffect(() => {
    if (completedCount > 0 && completedCount > prevCompletedCountRef.current) {
      setShowCompletionToast(true);
    }
    prevCompletedCountRef.current = completedCount;
  }, [completedCount]);

  const scrollToQueue = () => {
    if (queueSectionRef.current) {
      queueSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const totalOriginal = completedItems.reduce((acc, curr) => acc + curr.originalSize, 0);
  const totalCompressed = completedItems.reduce((acc, curr) => acc + (curr.compressedSize || curr.originalSize), 0);
  const totalSavedKB = Math.round((totalOriginal - totalCompressed) / 1024);
  const totalSavedPercent = totalOriginal > 0 ? Math.round(((totalOriginal - totalCompressed) / totalOriginal) * 100) : 0;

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

  const handleFilesDropped = (incomingFiles: File[]) => {
    setValidationWarning(null);

    // Enforce batch size limit
    if (items.length + incomingFiles.length > MAX_BATCH_FILE_COUNT) {
      setValidationWarning(`Batch limit reached: Maximum ${MAX_BATCH_FILE_COUNT} files allowed at once.`);
    }

    const availableSlots = Math.max(0, MAX_BATCH_FILE_COUNT - items.length);
    const filesToProcess = incomingFiles.slice(0, availableSlots);

    const validNewItems: CompressedItem[] = [];
    const rejectedErrors: string[] = [];

    filesToProcess.forEach((file) => {
      // 1. Strict Security Validation
      const validation = validateImageFile(file);
      if (!validation.valid) {
        rejectedErrors.push(`${file.name}: ${validation.error}`);
        return;
      }

      // 2. Sanitize File Name (Path traversal / zip slip defense)
      const cleanName = sanitizeFileName(file.name);

      validNewItems.push({
        id: `${cleanName}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        file,
        name: cleanName,
        originalSize: file.size,
        originalUrl: URL.createObjectURL(file),
        status: 'pending',
        progress: 0,
      });
    });

    if (rejectedErrors.length > 0) {
      setValidationWarning(`Ignored ${rejectedErrors.length} invalid file(s). Supported: JPG, PNG, WebP, AVIF up to 75MB.`);
    }

    if (validNewItems.length === 0) return;

    setItems((prev) => {
      const merged = [...prev, ...validNewItems];
      setTimeout(() => triggerProcessing(merged, settings), 50);
      setTimeout(() => scrollToQueue(), 120);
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
          // Strict sanitization of zip entry paths
          const cleanSafeName = sanitizeFileName(item.name);
          const parts = cleanSafeName.split('.');
          const ext = parts.pop();
          const targetExt = settings.outputFormat === 'original' 
            ? ext 
            : settings.outputFormat.replace('image/', '');
          const filename = `${parts.join('.')}-min.${targetExt}`;
          
          // Add to zip root
          zip.file(filename, item.compressedBlob);
        }
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(zipBlob);
      a.download = `shrinkimg-batch-${new Date().toISOString().slice(0, 10)}.zip`;
      a.click();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      console.error('ZIP generation failed', err);
    } finally {
      setIsZipping(false);
    }
  };

  const openLegal = (tab: LegalTab) => {
    setActiveLegalTab(tab);
    setIsLegalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      <Header onNavigateHome={() => handleNavigate('/')} />

      {/* Decorative Retro Sparkles */}
      <div className="absolute top-20 left-4 text-retro-cocoa select-none pointer-events-none hidden lg:block opacity-60">
        <span className="text-3xl font-black">✦</span>
      </div>
      <div className="absolute top-28 right-8 text-retro-cocoa select-none pointer-events-none hidden lg:block opacity-60">
        <span className="text-2xl font-black">✦</span>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-8 space-y-5 sm:space-y-6">
        {/* Security / Validation Alert Banner */}
        {validationWarning && (
          <div className="retro-window-sm p-3 bg-retro-gold border-2 border-retro-cocoa flex items-center justify-between text-xs font-mono font-bold text-retro-cocoa animate-fade-in">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-retro-coral flex-shrink-0" />
              <span>{validationWarning}</span>
            </div>
            <button
              onClick={() => setValidationWarning(null)}
              className="text-xs px-2 py-0.5 rounded border border-retro-cocoa bg-retro-surface hover:bg-retro-coral hover:text-white"
            >
              ✕
            </button>
          </div>
        )}

        {/* Retro Dialog Title Box */}
        <div className="text-center max-w-2xl mx-auto space-y-2 px-1 sm:px-2">
          <div className="inline-flex items-center space-x-1.5 sm:space-x-2 bg-retro-surface px-2.5 sm:px-4 py-0.5 sm:py-1 rounded-full border-2 border-retro-cocoa shadow-retro-sm">
            <span className="text-xs sm:text-sm">⭐</span>
            <span className="text-[9px] sm:text-xs font-mono font-black text-retro-cocoa uppercase tracking-wider">
              {activeSeo.badge}
            </span>
          </div>

          <h1 className="text-xl sm:text-4xl font-black tracking-tight text-retro-cocoa uppercase leading-tight">
            {activeSeo.h1First} <br />
            <span className="bg-retro-gold px-2 py-0.5 rounded-md border-2 border-retro-cocoa shadow-retro-sm inline-block mt-1 text-lg sm:text-3xl">
              {activeSeo.h1Highlight}
            </span>
          </h1>

          <p className="text-[11px] sm:text-sm font-bold text-retro-cocoa/80 font-mono max-w-xl mx-auto leading-relaxed">
            {activeSeo.subhead}
          </p>
        </div>

        {/* Drop Zone */}
        <DropZone onFilesDropped={handleFilesDropped} />

        {/* Compression Presets & Target Sizing */}
        <PresetBar
          settings={settings}
          onChange={handleSettingsChange}
        />

        {/* Queue & Layout */}
        {items.length > 0 && (
          <div ref={queueSectionRef} id="queue-section" className="space-y-4 sm:space-y-5">
            {/* Summary Bar */}
            <SummaryBar
              items={items}
              isZipping={isZipping}
              onDownloadAllZip={handleDownloadAllZip}
              onClearAll={handleClearAll}
            />

            {/* Main Content + Ad Side Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-start">
              {/* Queue List */}
              <div className="lg:col-span-2 space-y-2.5 sm:space-y-3 max-h-[620px] overflow-y-auto pr-1">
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
                    <span>PRIVACY & SECURITY:</span>
                  </div>
                  <p className="text-[11px] font-bold leading-relaxed text-retro-cocoa/80">
                    Compliant with Indian DPDP Act 2023 & GDPR. Zero remote uploads. Your files exist only in your browser RAM.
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

        {/* Retro Feature Cards */}
        {items.length === 0 && (
          <div className="pt-4 sm:pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="retro-window-sm p-4 bg-retro-surface space-y-2">
              <div className="w-9 h-9 rounded-lg bg-retro-gold border-2 border-retro-cocoa shadow-retro-sm flex items-center justify-center text-retro-cocoa font-bold text-base">
                ⚡
              </div>
              <h4 className="text-sm font-black uppercase text-retro-cocoa font-mono">PARALLEL SPEED</h4>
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
              <h4 className="text-sm font-black uppercase text-retro-cocoa font-mono">TARGET SIZES</h4>
              <p className="text-xs font-bold text-retro-cocoa/75 font-mono leading-relaxed">
                Binary-search size limiter to easily pass government visa and passport portal constraints.
              </p>
            </div>
          </div>
        )}

        {/* Programmatic SEO Rich Content, Benchmarks & FAQ Accordion */}
        <SeoContent currentPath={currentPath} onNavigate={handleNavigate} />
      </main>

      {/* Comparison Modal */}
      <ComparisonModal
        item={inspectedItem}
        onClose={() => setInspectedItem(null)}
      />

      {/* Legal & Compliance Modal */}
      <LegalModal
        isOpen={isLegalOpen}
        initialTab={activeLegalTab}
        onClose={() => setIsLegalOpen(false)}
      />

      {/* Footer with Compliance & Legal Links */}
      <footer className="border-t-[3px] border-retro-cocoa bg-retro-surface py-6 mt-12 text-center text-xs font-mono font-bold text-retro-cocoa space-y-3 px-4">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] uppercase">
          <button onClick={() => openLegal('privacy')} className="hover:text-retro-coral underline decoration-retro-cocoa/30">
            Privacy Policy (DPDP & GDPR)
          </button>
          <span>•</span>
          <button onClick={() => openLegal('terms')} className="hover:text-retro-coral underline decoration-retro-cocoa/30">
            Terms of Service & Liability
          </button>
          <span>•</span>
          <button onClick={() => openLegal('grievance')} className="hover:text-retro-coral underline decoration-retro-cocoa/30">
            Grievance Officer (IT Rules 2021)
          </button>
        </div>
        <p className="text-retro-cocoa/60 text-[10px]">
          SHRINKIMG.IN © 2026 • OPERATED IN REPUBLIC OF INDIA • ZERO SERVER STORAGE ARCHITECTURE
        </p>
      </footer>

      {/* Floating Retro Completion Toast */}
      {showCompletionToast && completedCount > 0 && (
        <div className="fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[95%] sm:w-[94%] max-w-lg transition-all animate-bounce-short">
          <div className="retro-window p-2.5 sm:p-4 bg-retro-mint border-2 sm:border-[3px] border-retro-cocoa shadow-[3px_3px_0px_#34201F] sm:shadow-[5px_5px_0px_#34201F] flex items-center justify-between gap-2">
            <div className="flex items-center space-x-2 sm:space-x-2.5 min-w-0">
              <span className="text-lg sm:text-2xl flex-shrink-0 animate-pulse">🎉</span>
              <div className="min-w-0">
                <p className="font-black text-[11px] sm:text-sm text-retro-cocoa uppercase font-mono tracking-tight truncate">
                  {completedCount === 1 ? '1 Image Ready!' : `${completedCount} Images Ready!`}
                </p>
                <p className="text-[10px] sm:text-xs font-bold text-retro-cocoa/80 font-mono truncate">
                  Saved {totalSavedKB > 0 ? `${totalSavedKB} KB` : ''} {totalSavedPercent > 0 ? `(${totalSavedPercent}% cut)` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0">
              <button
                onClick={() => {
                  scrollToQueue();
                  setShowCompletionToast(false);
                }}
                className="px-2 sm:px-3 py-1 sm:py-1.5 bg-retro-gold hover:bg-yellow-400 text-retro-cocoa text-[10px] sm:text-xs font-mono font-black rounded-lg border-2 border-retro-cocoa shadow-[1.5px_1.5px_0px_#34201F] active:translate-y-0.5 active:shadow-none flex items-center space-x-1"
              >
                <span>VIEW</span>
                <span>⬇️</span>
              </button>

              <button
                onClick={() => setShowCompletionToast(false)}
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-retro-surface hover:bg-retro-coral hover:text-white border-2 border-retro-cocoa flex items-center justify-center text-xs font-mono font-black shadow-[1px_1px_0px_#34201F]"
                title="Dismiss"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
};
