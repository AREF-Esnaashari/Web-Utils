export function formatBytes(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
    if (bytes < 1024) return `${Math.round(bytes)} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0)} KB`;
    if (bytes < 1024 * 1024 * 1024) {
        const mb = bytes / (1024 * 1024);
        return `${mb.toFixed(mb < 10 ? 1 : 0)} MB`;
    }
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export const IMAGE_SIZE_WARN_BYTES = 20 * 1024 * 1024;
export const VIDEO_SIZE_WARN_BYTES = 80 * 1024 * 1024;
export const IMAGE_PIXEL_WORKER_THRESHOLD = 4_000_000;
