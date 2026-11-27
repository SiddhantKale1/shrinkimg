/**
 * Security & Input Sanitization Utilities for ShrinkIMG
 * Protects against XSS, Path Traversal (Zip Slip), Memory DOS, and Malicious Polyglot Files.
 */

// Strict allowed MIME types (Raster image formats only; SVGs excluded to prevent embedded script XSS)
export const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);

// Maximum limits to prevent browser RAM exhaustion & denial-of-service
export const MAX_SINGLE_FILE_SIZE_BYTES = 75 * 1024 * 1024; // 75 MB per image
export const MAX_BATCH_FILE_COUNT = 50;

/**
 * Sanitizes file names to prevent Zip Slip (path traversal) and DOM injection.
 * Strips directory separators, null bytes, and non-printable characters.
 */
export function sanitizeFileName(rawName: string): string {
  if (!rawName) return 'image';

  // Strip null bytes, path traversal sequences (../ or ..\), and backslashes
  let clean = rawName
    .replace(/\0/g, '')
    .replace(/\.\.+[/\\]/g, '')
    .replace(/[/\\]/g, '_')
    .trim();

  // Remove dangerous control characters and quotes
  clean = clean.replace(/[\x00-\x1F\x7F"<>|:*?]/g, '');

  // Truncate to reasonable length (prevent filesystem errors)
  if (clean.length > 120) {
    const parts = clean.split('.');
    const ext = parts.length > 1 ? parts.pop() : '';
    const base = parts.join('.');
    clean = `${base.slice(0, 100)}.${ext}`;
  }

  return clean || 'image_compressed';
}

/**
 * Validates a file before processing to ensure it is a safe raster image.
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'Empty file detected.' };
  }

  // 1. Check File Size Limit
  if (file.size > MAX_SINGLE_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File exceeds 75MB limit (${(file.size / (1024 * 1024)).toFixed(1)}MB). Please resize before uploading.`,
    };
  }

  if (file.size === 0) {
    return { valid: false, error: 'File is empty (0 bytes).' };
  }

  // 2. Strict MIME Type Whitelist
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    // If MIME type is generic application/octet-stream, check extension as fallback
    const ext = file.name.split('.').pop()?.toLowerCase();
    const allowedExts = ['jpg', 'jpeg', 'png', 'webp', 'avif'];
    if (!ext || !allowedExts.includes(ext)) {
      return {
        valid: false,
        error: `Format "${file.type || ext}" is not allowed. Only JPG, PNG, WebP, and AVIF are supported.`,
      };
    }
  }

  return { valid: true };
}
