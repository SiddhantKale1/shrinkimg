import { CompressionSettings } from '../types';

export interface CompressResult {
  blob: Blob;
  width: number;
  height: number;
  url: string;
}

function loadImage(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image file.'));
    };
    img.src = url;
  });
}

function calculateDimensions(
  origW: number,
  origH: number,
  maxDimension?: number
): { width: number; height: number } {
  if (!maxDimension || (origW <= maxDimension && origH <= maxDimension)) {
    return { width: origW, height: origH };
  }

  if (origW > origH) {
    const ratio = origH / origW;
    return { width: maxDimension, height: Math.round(maxDimension * ratio) };
  } else {
    const ratio = origW / origH;
    return { width: Math.round(maxDimension * ratio), height: maxDimension };
  }
}

async function renderToBlob(
  img: HTMLImageElement,
  width: number,
  height: number,
  mimeType: string,
  quality: number
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) throw new Error('Canvas 2D context not available');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (mimeType === 'image/jpeg') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
  }

  ctx.drawImage(img, 0, 0, width, height);

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Canvas encoding failed.'));
      },
      mimeType,
      quality
    );
  });
}

export async function compressImage(
  file: File,
  settings: CompressionSettings,
  onProgress?: (progress: number) => void
): Promise<CompressResult> {
  onProgress?.(15);
  const img = await loadImage(file);
  onProgress?.(30);

  const origW = img.naturalWidth || img.width;
  const origH = img.naturalHeight || img.height;

  // Output format resolution:
  // For PNGs: standard canvas PNG encoder doesn't support lossy quality.
  // When compression is requested, converting to WebP preserves alpha transparency and reduces size by 75%+.
  let targetMime: string = file.type;
  if (settings.outputFormat !== 'original') {
    targetMime = settings.outputFormat;
  } else if (file.type === 'image/png') {
    // If user has chosen compression (quality < 0.95), modern WebP delivers transparent near-lossless compression
    targetMime = settings.quality < 0.95 ? 'image/webp' : 'image/png';
  } else if (!['image/jpeg', 'image/webp'].includes(file.type)) {
    targetMime = 'image/webp';
  }

  // Quality calculation:
  const quality = Math.max(0.1, Math.min(1.0, settings.quality));

  // 1. Exact Target Size Mode (if specified)
  if (settings.targetMaxKB && settings.targetMaxKB > 0) {
    const targetBytes = settings.targetMaxKB * 1024;
    let minQ = 0.15;
    let maxQ = 0.92;
    let bestBlob: Blob | null = null;
    let currentWidth = origW;
    let currentHeight = origH;

    if (currentWidth > 2560 || currentHeight > 2560) {
      const dims = calculateDimensions(currentWidth, currentHeight, 2560);
      currentWidth = dims.width;
      currentHeight = dims.height;
    }

    for (let iter = 0; iter < 4; iter++) {
      const q = (minQ + maxQ) / 2;
      onProgress?.(40 + iter * 12);
      const candidateBlob = await renderToBlob(img, currentWidth, currentHeight, targetMime, q);

      if (candidateBlob.size <= targetBytes) {
        bestBlob = candidateBlob;
        minQ = q;
      } else {
        maxQ = q;
      }
    }

    if (!bestBlob || bestBlob.size > targetBytes) {
      onProgress?.(85);
      const reduced = calculateDimensions(currentWidth, currentHeight, Math.round(Math.max(currentWidth, currentHeight) * 0.75));
      bestBlob = await renderToBlob(img, reduced.width, reduced.height, targetMime, 0.60);
      currentWidth = reduced.width;
      currentHeight = reduced.height;
    }

    onProgress?.(100);
    URL.revokeObjectURL(img.src);
    return {
      blob: bestBlob,
      width: currentWidth,
      height: currentHeight,
      url: URL.createObjectURL(bestBlob),
    };
  }

  // 2. Direct Quality-Driven Compression
  // When quality is lower, also gently scale down oversized images to hit deep size reduction
  let targetDimension: number | undefined = settings.maxWidthOrHeight;
  if (!targetDimension) {
    if (quality < 0.45 && Math.max(origW, origH) > 1920) {
      targetDimension = 1920; // High compression mode caps at 1080p/Full HD
    } else if (quality < 0.70 && Math.max(origW, origH) > 2560) {
      targetDimension = 2560; // Balanced mode caps at 2K/1440p
    }
  }

  const { width, height } = calculateDimensions(origW, origH, targetDimension);
  onProgress?.(60);

  const compressedBlob = await renderToBlob(img, width, height, targetMime, quality);
  onProgress?.(100);
  URL.revokeObjectURL(img.src);

  // Return compressed blob
  return {
    blob: compressedBlob,
    width,
    height,
    url: URL.createObjectURL(compressedBlob),
  };
}
