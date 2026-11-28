import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Check, X, Sparkles, ArrowRight } from 'lucide-react';

export interface SeoConfig {
  slug: string;
  badge: string;
  h1First: string;
  h1Highlight: string;
  subhead: string;
  pageTitle: string;
  metaDescription: string;
  defaultSettings?: {
    level?: 'low' | 'balanced' | 'high' | 'custom';
    quality?: number;
    outputFormat?: 'original' | 'image/webp' | 'image/jpeg' | 'image/png';
    targetMaxKB?: number;
  };
  introTitle: string;
  introText: string;
  steps: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
}

export const SEO_ROUTES: Record<string, SeoConfig> = {
  '/': {
    slug: '/',
    badge: 'FREE BATCH IMAGE COMPRESSOR',
    h1First: 'SHRINK 50 PHOTOS AT ONCE.',
    h1Highlight: 'ZERO LOSS OF QUALITY.',
    subhead: '100% processed on your device. Files never touch any cloud server. Fast, private, and unlimited.',
    pageTitle: 'ShrinkIMG — Free Batch Image Compressor (50 Photos, 100% Private)',
    metaDescription: 'Batch compress up to 50 JPG, PNG, and WebP images locally in your browser. 100% client-side, zero cloud uploads, visually lossless quality cuts up to 85%.',
    introTitle: 'Why Choose In-Browser Image Compression?',
    introText: 'Traditional online image compressors force you to upload your personal photos, legal documents, and graphics to unknown remote servers. ShrinkIMG changes that forever by running WebAssembly and HTML5 Canvas compression engines directly inside your browser. Your images never leave your machine.',
    steps: [
      { step: '01', title: 'Select or Drop Images', desc: 'Drag and drop up to 50 JPG, PNG, WebP, or AVIF files directly into the retro drop zone.' },
      { step: '02', title: 'Choose Compression Strength', desc: 'Pick Balanced (recommended ~70% cut), High compression, or set an exact KB size cap.' },
      { step: '03', title: 'Inspect & Batch Download', desc: 'Use the interactive before/after split slider to verify quality, then download individually or in one ZIP.' },
    ],
    faqs: [
      { q: 'Is ShrinkIMG really 100% free with no limits?', a: 'Yes! There are no subscriptions, no daily limits, and no 5MB caps. You can compress batches of up to 50 photos as many times as you want.' },
      { q: 'Do my photos get uploaded to your servers?', a: 'Never. All compression logic runs client-side in your own browser using multi-threaded Web Workers. We have zero server storage.' },
      { q: 'How does it compare to TinyPNG?', a: 'TinyPNG uploads your images to cloud servers and limits free users to 20 images under 5MB. ShrinkIMG works locally, supports 50 images up to 75MB each, includes an exact KB limiter, and costs nothing.' },
    ],
  },
  '/compress-image-under-200kb': {
    slug: '/compress-image-under-200kb',
    badge: 'STRICT KB LIMITER TOOL',
    h1First: 'COMPRESS IMAGE UNDER 200 KB.',
    h1Highlight: 'PASS PORTAL LIMITS GUARANTEED.',
    subhead: 'Perfect for passport, visa, SSC, UPSC, and job portals requiring images strictly under 200 KB or 100 KB.',
    pageTitle: 'Compress Image Under 200KB Online (Exact Limit Free) | ShrinkIMG',
    metaDescription: 'Compress JPG, PNG & WebP images strictly under 200 KB for passport, visa, and government exam portals. 100% private in-browser compression with zero server uploads.',
    defaultSettings: {
      level: 'custom',
      targetMaxKB: 200,
    },
    introTitle: 'The Foolproof Way to Beat 200 KB File Upload Caps',
    introText: 'Government exam portals, visa applications, and job forms frequently enforce strict file upload limits like "Maximum 200 KB" or "Under 100 KB". If your file is 201 KB, the portal rejects it. ShrinkIMG uses an intelligent binary-search compression algorithm to hit your exact KB target without turning your face into a pixelated blur.',
    steps: [
      { step: '01', title: 'Drop Your Document or Photo', desc: 'Upload your passport photo, ID scan, or certificate file into the tool.' },
      { step: '02', title: 'Set Target to 200 KB (or Less)', desc: 'The 200 KB limit is automatically enabled. You can adjust it to 100 KB, 50 KB, or any specific number your portal demands.' },
      { step: '03', title: 'Download & Submit', desc: 'The engine iterates in milliseconds until the output strictly complies under 200 KB, ready for instant portal submission.' },
    ],
    faqs: [
      { q: 'Will my passport photo be accepted by government portals?', a: 'Yes! ShrinkIMG strictly enforces the byte cap so the output file size is guaranteed to be under 200 KB while preserving facial clarity and aspect ratio.' },
      { q: 'Can I compress photos to under 100 KB or 50 KB?', a: 'Yes. Simply change the target limit input box to 100 or 50, and the compressor will recalculate the image immediately.' },
      { q: 'Is it safe to compress government ID cards and sensitive documents here?', a: '100% safe. Because ShrinkIMG runs entirely in your device memory via client-side Canvas APIs, your ID cards, PAN cards, or passports are NEVER transmitted over the internet.' },
    ],
  },
  '/batch-image-compressor': {
    slug: '/batch-image-compressor',
    badge: 'MULTI-THREADED BATCH PROCESSOR',
    h1First: 'BATCH COMPRESS 50 PHOTOS AT ONCE.',
    h1Highlight: 'LIGHTNING-FAST PARALLEL ENGINE.',
    subhead: 'Compress full photo albums and product catalogs simultaneously with multi-threaded Web Workers. One-click ZIP download.',
    pageTitle: 'Batch Image Compressor — Compress 50 Photos at Once Online | ShrinkIMG',
    metaDescription: 'Batch compress up to 50 JPG, PNG, and WebP images at once in your browser. Multi-threaded Web Workers, instant ZIP download, 100% free and private.',
    defaultSettings: {
      level: 'balanced',
      quality: 0.72,
    },
    introTitle: 'Bulk Image Optimization Without the Wait',
    introText: 'Compressing photos one by one is exhausting. ShrinkIMG features a parallel batch processor powered by Web Workers that utilizes your device’s multi-core CPU. Drop an entire folder of 50 high-resolution camera photos, watch them process simultaneously, and download everything as a single zip archive in seconds.',
    steps: [
      { step: '01', title: 'Batch Upload up to 50 Files', desc: 'Select or drag an entire batch of up to 50 camera originals, website assets, or artwork files.' },
      { step: '02', title: 'Unified Settings', desc: 'Set your preferred quality profile once; all 50 images are quantized in parallel using separate background threads.' },
      { step: '03', title: 'One-Click Batch ZIP', desc: 'Click "Download All (.ZIP)" to bundle all compressed images into a clean archive instantly.' },
    ],
    faqs: [
      { q: 'What is the maximum batch size?', a: 'You can compress up to 50 files per batch, with individual file sizes up to 75 MB. There is no limit on how many batches you can process.' },
      { q: 'Does batch processing slow down my computer?', a: 'ShrinkIMG intelligently caps worker concurrency to 3-4 threads so your browser stays smooth and responsive throughout the entire compression run.' },
      { q: 'Can I mix different formats in the same batch?', a: 'Yes! You can drop JPGs, PNGs, WebPs, and AVIFs all in the same batch. You can choose to preserve each file’s original format or convert the entire batch to WebP.' },
    ],
  },
  '/compress-png': {
    slug: '/compress-png',
    badge: 'LOSSLESS PNG OPTIMIZER',
    h1First: 'SHRINK PNG FILES UP TO 80%.',
    h1Highlight: 'TRANSPARENCY 100% PRESERVED.',
    subhead: 'Cut massive PNG file sizes down without color degradation, blurred edges, or lost alpha transparency.',
    pageTitle: 'Compress PNG Without Losing Quality (Up to 80% Smaller) | ShrinkIMG',
    metaDescription: 'Compress transparent and high-res PNG images without loss of quality. Retain sharp alpha transparency and crisp lines with client-side quantization.',
    defaultSettings: {
      level: 'balanced',
      outputFormat: 'image/png',
    },
    introTitle: 'Crystal Clear PNGs at a Fraction of the File Size',
    introText: 'PNG is the gold standard for logos, UI graphics, and illustrations requiring transparency. However, unoptimized PNGs can easily balloon to 5MB or 10MB each. ShrinkIMG strips invisible metadata chunks and optimizes color tables, slashing PNG size by up to 80% while keeping every edge pixel razor-sharp.',
    steps: [
      { step: '01', title: 'Drop PNG Graphics', desc: 'Upload your transparent logos, illustrations, stickers, or screenshots.' },
      { step: '02', title: 'Lossless Palette Tuning', desc: 'Our engine cleans unneeded color layers and compression blocks without touching visible pixels.' },
      { step: '03', title: 'Compare & Export', desc: 'Slide the before/after inspector to inspect transparency and text borders before saving.' },
    ],
    faqs: [
      { q: 'Will my transparent background remain transparent?', a: 'Yes! Full alpha transparency channel is strictly preserved during compression.' },
      { q: 'Why are PNG files usually so much bigger than JPGs?', a: 'PNG uses lossless compression and stores complete pixel arrays plus alpha transparency, whereas JPG discards subtle color gradients. ShrinkIMG bridges this gap by removing redundant byte patterns.' },
      { q: 'Should I convert my PNG to WebP instead?', a: 'If your target audience uses modern browsers, converting to WebP will often save an extra 20-30% beyond compressed PNG. You can switch to WebP with one click using the format selector.' },
    ],
  },
  '/compress-jpeg': {
    slug: '/compress-jpeg',
    badge: 'SMART JPEG QUANTIZER',
    h1First: 'COMPRESS JPEG & JPG PHOTOS.',
    h1Highlight: 'ZERO VISIBLE ARTIFACTS.',
    subhead: 'Drastically reduce photographic file sizes for faster web loading, smaller email attachments, and optimized mobile viewing.',
    pageTitle: 'Compress JPEG / JPG Images Online Free | ShrinkIMG',
    metaDescription: 'Reduce JPEG and JPG image file sizes with visually lossless compression. Batch compress camera and smartphone photos instantly in your browser.',
    defaultSettings: {
      level: 'balanced',
      outputFormat: 'image/jpeg',
    },
    introTitle: 'Faster Websites & Lighter Photos with Smart JPEG Compression',
    introText: 'Modern smartphone cameras capture JPEG photos that are 8MB to 15MB each, creating enormous bottlenecks for websites and email attachments. ShrinkIMG uses perceptually tuned quantization to eliminate high-frequency noise that the human eye cannot detect, saving 70-85% in file weight with zero noticeable difference in quality.',
    steps: [
      { step: '01', title: 'Select JPEG/JPG Images', desc: 'Upload camera rolls, travel photos, or e-commerce product imagery.' },
      { step: '02', title: 'Fine-Tune Quality', desc: 'Slide from 90% Pristine Quality down to 40% Smallest File depending on your speed requirements.' },
      { step: '03', title: 'Instant Download', desc: 'Export your optimized JPEGs ready for web deployment or instant sharing.' },
    ],
    faqs: [
      { q: 'What is the optimal JPEG quality setting for web pages?', a: 'A quality level between 70% and 75% is the universal sweet spot. It provides roughly 70-80% file size reduction while remaining indistinguishable from the original on Retina displays.' },
      { q: 'Is there any difference between .jpg and .jpeg?', a: 'No, JPG and JPEG are completely identical formats. The 3-letter extension was simply a legacy requirement for older Windows operating systems.' },
      { q: 'Does ShrinkIMG strip EXIF camera metadata for privacy?', a: 'Yes! Re-encoding in your browser automatically strips sensitive GPS location and camera serial metadata, protecting your personal privacy.' },
    ],
  },
  '/convert-and-compress-to-webp': {
    slug: '/convert-and-compress-to-webp',
    badge: 'NEXT-GEN WEBP CONVERTER',
    h1First: 'CONVERT & COMPRESS TO WEBP.',
    h1Highlight: 'NEXT-GEN WEB PERFORMANCE.',
    subhead: 'Transform legacy JPG and PNG images into modern WebP format for 30%+ superior compression and 100/100 Google PageSpeed scores.',
    pageTitle: 'Convert & Compress to WebP Online Free | ShrinkIMG',
    metaDescription: 'Convert and compress JPG and PNG images to Google\'s next-gen WebP format. Cut file sizes by up to 85% for lightning-fast website loading.',
    defaultSettings: {
      level: 'balanced',
      outputFormat: 'image/webp',
    },
    introTitle: 'Boost SEO & PageSpeed Scores with WebP',
    introText: 'Google considers page load speed a core ranking factor in search algorithms. Google created the WebP format specifically to replace JPEG and PNG on the web. By converting your assets to WebP with ShrinkIMG, you get identical visual quality at roughly 30% smaller sizes than even compressed JPEGs, plus full transparency support.',
    steps: [
      { step: '01', title: 'Drop JPG, PNG, or AVIF Files', desc: 'Select any traditional image format to begin the conversion process.' },
      { step: '02', title: 'WebP Encoding in Real Time', desc: 'Our engine decodes your source image and re-encodes it into optimized WebP container format.' },
      { step: '03', title: 'Deploy to Web', desc: 'Download your WebP images to instantly improve your website’s Google Core Web Vitals.' },
    ],
    faqs: [
      { q: 'Do all modern browsers support WebP?', a: 'Yes! Chrome, Safari, Firefox, Edge, and all mobile browsers have 100% full WebP support.' },
      { q: 'Can WebP replace transparent PNGs?', a: 'Yes! Unlike JPEG, WebP supports full 8-bit alpha transparency while producing files up to 60% smaller than standard PNG.' },
      { q: 'Will converting to WebP improve my website ranking?', a: 'Yes. Smaller images speed up Largest Contentful Paint (LCP), which is one of Google’s Core Web Vitals ranking metrics.' },
    ],
  },
};

interface SeoContentProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const SeoContent: React.FC<SeoContentProps> = ({ currentPath, onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const config = SEO_ROUTES[currentPath] || SEO_ROUTES['/'];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <section className="space-y-8 sm:space-y-12 pt-6 sm:pt-10">
      {/* 3 Step Visual Guide */}
      <div className="retro-window p-5 sm:p-7 bg-retro-surface">
        <div className="flex items-center space-x-2 pb-4 border-b-2 border-retro-cocoa/20">
          <span className="w-3 h-3 rounded-full bg-retro-mint border border-retro-cocoa"></span>
          <h3 className="font-mono font-black text-xs uppercase tracking-wider text-retro-cocoa">
            GUIDE // HOW IT WORKS
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-6">
          {config.steps.map((s, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-retro-cream border-2 border-retro-cocoa shadow-retro-sm space-y-2 relative"
            >
              <div className="w-8 h-8 rounded-lg bg-retro-gold border-2 border-retro-cocoa flex items-center justify-center font-mono font-black text-xs text-retro-cocoa shadow-[1.5px_1.5px_0px_#34201F]">
                {s.step}
              </div>
              <h4 className="font-extrabold text-sm text-retro-cocoa uppercase">{s.title}</h4>
              <p className="text-xs font-bold text-retro-cocoa/75 font-mono leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison Matrix: ShrinkIMG vs Competitors */}
      <div className="retro-window overflow-hidden">
        <div className="bg-retro-gold border-b-[3px] border-retro-cocoa px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm">⚡</span>
            <span className="font-extrabold text-xs uppercase tracking-wider text-retro-cocoa font-mono">
              COMPARISON_MATRIX.EXE
            </span>
          </div>
          <span className="text-[10px] font-mono font-black uppercase text-retro-cocoa/80 bg-white/50 px-2 py-0.5 rounded border border-retro-cocoa">
            UNBIASED BENCHMARK
          </span>
        </div>

        <div className="p-3 sm:p-6 bg-retro-surface overflow-x-auto">
          <p className="text-[10px] text-retro-cocoa/60 font-mono sm:hidden mb-2 font-bold flex items-center justify-between">
            <span>TABLE BENCHMARKS</span>
            <span>← Swipe to compare →</span>
          </p>
          <table className="w-full text-left text-xs font-mono border-collapse min-w-[500px]">
            <thead>
              <tr className="border-b-2 border-retro-cocoa">
                <th className="py-2.5 px-3 font-black text-retro-cocoa uppercase">Feature</th>
                <th className="py-2.5 px-3 font-black text-retro-coral uppercase bg-retro-mint/40 rounded-t-lg">
                  ShrinkIMG.in
                </th>
                <th className="py-2.5 px-3 font-black text-retro-cocoa/70 uppercase">TinyPNG</th>
                <th className="py-2.5 px-3 font-black text-retro-cocoa/70 uppercase">Adobe Free</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-retro-cocoa/15 font-bold">
              <tr>
                <td className="py-2.5 px-3 text-retro-cocoa">Where images are processed</td>
                <td className="py-2.5 px-3 text-emerald-800 bg-retro-mint/30 flex items-center space-x-1">
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>100% On Your Device</span>
                </td>
                <td className="py-2.5 px-3 text-retro-cocoa/70">Remote Cloud Servers</td>
                <td className="py-2.5 px-3 text-retro-cocoa/70">Remote Cloud Servers</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-retro-cocoa">Batch File Limit</td>
                <td className="py-2.5 px-3 text-emerald-800 bg-retro-mint/30 font-black">Up to 50 Photos</td>
                <td className="py-2.5 px-3 text-retro-cocoa/70">Max 20 Files</td>
                <td className="py-2.5 px-3 text-retro-cocoa/70">1 File at a time</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-retro-cocoa">Max File Size Cap</td>
                <td className="py-2.5 px-3 text-emerald-800 bg-retro-mint/30 font-black">75 MB per image</td>
                <td className="py-2.5 px-3 text-red-700 flex items-center space-x-1">
                  <X className="w-3.5 h-3.5" />
                  <span>5 MB Strict Cap</span>
                </td>
                <td className="py-2.5 px-3 text-retro-cocoa/70">Sign-in Required</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-retro-cocoa">Exact KB Sizing (e.g. Under 200KB)</td>
                <td className="py-2.5 px-3 text-emerald-800 bg-retro-mint/30 font-black flex items-center space-x-1">
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Yes (Binary Search)</span>
                </td>
                <td className="py-2.5 px-3 text-red-700 flex items-center space-x-1">
                  <X className="w-3.5 h-3.5" />
                  <span>No</span>
                </td>
                <td className="py-2.5 px-3 text-red-700 flex items-center space-x-1">
                  <X className="w-3.5 h-3.5" />
                  <span>No</span>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-retro-cocoa">Interactive Before/After Slider</td>
                <td className="py-2.5 px-3 text-emerald-800 bg-retro-mint/30 font-black flex items-center space-x-1">
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Real-Time Inspector</span>
                </td>
                <td className="py-2.5 px-3 text-red-700 flex items-center space-x-1">
                  <X className="w-3.5 h-3.5" />
                  <span>No</span>
                </td>
                <td className="py-2.5 px-3 text-retro-cocoa/70">Static Preview</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 text-retro-cocoa">Account or Sign-up</td>
                <td className="py-2.5 px-3 text-emerald-800 bg-retro-mint/30 font-black">Never Needed</td>
                <td className="py-2.5 px-3 text-retro-cocoa/70">Not required</td>
                <td className="py-2.5 px-3 text-red-700 flex items-center space-x-1">
                  <X className="w-3.5 h-3.5" />
                  <span>Adobe Account Required</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Accordion with Schema.org formatting */}
      <div className="retro-window p-5 sm:p-7 bg-retro-surface space-y-4">
        <div className="flex items-center space-x-2 pb-3 border-b-2 border-retro-cocoa/20">
          <span className="w-3 h-3 rounded-full bg-retro-coral border border-retro-cocoa"></span>
          <h3 className="font-mono font-black text-xs uppercase tracking-wider text-retro-cocoa">
            FREQUENTLY ASKED QUESTIONS
          </h3>
        </div>

        <div className="space-y-3">
          {config.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-xl border-2 border-retro-cocoa bg-retro-cream overflow-hidden shadow-retro-sm transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-3.5 sm:p-4 text-left flex items-center justify-between font-mono font-extrabold text-xs sm:text-sm text-retro-cocoa gap-2"
              >
                <span>{faq.q}</span>
                {openFaqIndex === idx ? (
                  <ChevronUp className="w-4 h-4 text-retro-coral flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-retro-cocoa flex-shrink-0" />
                )}
              </button>
              {openFaqIndex === idx && (
                <div className="px-3.5 sm:px-4 pb-4 pt-1 border-t border-retro-cocoa/15 text-xs font-mono font-bold text-retro-cocoa/80 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Internal Linking Hub / All Free Tools */}
      <div className="retro-window-sm p-4 sm:p-6 bg-retro-blue border-2 border-retro-cocoa shadow-retro space-y-3">
        <h4 className="font-mono font-black text-xs uppercase tracking-wider text-retro-cocoa flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5 text-retro-gold" />
          <span>EXPLORE ALL FREE IMAGE TOOLS ON SHRINKIMG</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {Object.entries(SEO_ROUTES).map(([path, route]) => (
            <button
              key={path}
              onClick={() => {
                onNavigate(path);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`p-2.5 rounded-lg border-2 border-retro-cocoa text-left font-mono transition-all flex items-center justify-between text-xs font-bold ${
                currentPath === path
                  ? 'bg-retro-cocoa text-white shadow-none translate-y-0.5'
                  : 'bg-retro-surface hover:bg-retro-cream text-retro-cocoa shadow-[1.5px_1.5px_0px_#34201F]'
              }`}
            >
              <span className="truncate">{route.badge}</span>
              <ArrowRight className="w-3 h-3 flex-shrink-0 ml-1 opacity-70" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
