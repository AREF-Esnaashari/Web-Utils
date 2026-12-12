export type DummyUnit = "KB" | "MB" | "GB";

export const DUMMY_UNIT_MULTIPLIERS: Record<DummyUnit, number> = {
    KB: 1024,
    MB: 1024 * 1024,
    GB: 1024 * 1024 * 1024,
};

/** Browsers without the File System Access API keep the whole file in memory. */
export const DUMMY_MAX_IN_MEMORY_BYTES = 500 * 1024 * 1024;
/** Hard cap even when streaming to disk, to stop an extra zero filling the drive. */
export const DUMMY_MAX_STREAM_BYTES = 10 * 1024 * 1024 * 1024;

export function parseDummySize(sizeInput: string): number {
    return Math.max(0, Math.floor(Number(sizeInput) || 0));
}

export function dummySizeBytes(sizeInput: string, unit: DummyUnit): number {
    return parseDummySize(sizeInput) * DUMMY_UNIT_MULTIPLIERS[unit];
}

export function dummyFilename(name: string, extension: string): string {
    const safeName = name.trim() || "test-file";
    const safeExt = extension.trim().replace(/^\.+/, "") || "bin";
    return `${safeName}.${safeExt}`;
}

export function dummySizeAllowed(bytes: number, streamingSupported: boolean): boolean {
    if (bytes <= 0) return false;
    if (streamingSupported) return bytes <= DUMMY_MAX_STREAM_BYTES;
    return bytes <= DUMMY_MAX_IN_MEMORY_BYTES;
}
