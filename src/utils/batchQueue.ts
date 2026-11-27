import { CompressedItem, CompressionSettings } from '../types';
import { compressImage } from './compressor';

export class BatchProcessor {
  private queue: CompressedItem[] = [];
  private concurrency: number = 3;
  private isProcessing: boolean = false;
  private onUpdate: (items: CompressedItem[]) => void;

  constructor(onUpdate: (items: CompressedItem[]) => void, concurrency: number = 3) {
    this.onUpdate = onUpdate;
    this.concurrency = concurrency;
  }

  public updateQueue(items: CompressedItem[]) {
    this.queue = [...items];
  }

  public async processQueue(settings: CompressionSettings) {
    if (this.isProcessing) return;
    this.isProcessing = true;

    const pendingIndices: number[] = [];
    this.queue.forEach((item, index) => {
      if (item.status === 'pending' || item.status === 'error') {
        pendingIndices.push(index);
      }
    });

    const runWorker = async (): Promise<void> => {
      while (pendingIndices.length > 0) {
        const nextIdx = pendingIndices.shift();
        if (nextIdx === undefined) break;

        const currentItem = this.queue[nextIdx];
        if (!currentItem) continue;

        // Mark processing
        this.queue[nextIdx] = {
          ...currentItem,
          status: 'processing',
          progress: 10,
        };
        this.onUpdate([...this.queue]);

        try {
          const result = await compressImage(
            currentItem.file,
            settings,
            (prog) => {
              this.queue[nextIdx] = {
                ...this.queue[nextIdx],
                progress: prog,
              };
              this.onUpdate([...this.queue]);
            }
          );

          const savingsPercent = Math.max(
            0,
            Math.round(((currentItem.originalSize - result.blob.size) / currentItem.originalSize) * 100)
          );

          this.queue[nextIdx] = {
            ...this.queue[nextIdx],
            compressedSize: result.blob.size,
            compressedBlob: result.blob,
            compressedUrl: result.url,
            savingsPercent,
            status: 'done',
            progress: 100,
          };
        } catch (err: unknown) {
          const errorMsg = err instanceof Error ? err.message : 'Compression failed';
          this.queue[nextIdx] = {
            ...this.queue[nextIdx],
            status: 'error',
            errorMessage: errorMsg,
            progress: 0,
          };
        }

        this.onUpdate([...this.queue]);
      }
    };

    // Run parallel workers up to concurrency
    const workers: Promise<void>[] = [];
    const activeWorkers = Math.min(this.concurrency, pendingIndices.length);
    for (let i = 0; i < activeWorkers; i++) {
      workers.push(runWorker());
    }

    await Promise.all(workers);
    this.isProcessing = false;
  }
}
