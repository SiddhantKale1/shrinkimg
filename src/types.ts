export type CompressionLevel = 'low' | 'balanced' | 'high' | 'custom';

export type OutputFormat = 'original' | 'image/webp' | 'image/jpeg' | 'image/png';

export interface CompressionSettings {
  level: CompressionLevel;
  quality: number; // 0.1 to 1.0 (Higher = better quality, lower = smaller file)
  targetMaxKB?: number; // Optional exact limit
  maxWidthOrHeight?: number;
  outputFormat: OutputFormat;
}

export interface CompressedItem {
  id: string;
  file: File;
  name: string;
  originalSize: number;
  originalWidth?: number;
  originalHeight?: number;
  originalUrl: string;
  compressedSize?: number;
  compressedBlob?: Blob;
  compressedUrl?: string;
  savingsPercent?: number;
  status: 'pending' | 'processing' | 'done' | 'error';
  errorMessage?: string;
  progress: number; // 0 to 100
}
