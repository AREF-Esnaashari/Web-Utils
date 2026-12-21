// Framework-free photo filter, aspect-ratio crop, and export helpers for Webcam Photo.

import { buildMediaFilename, extensionForMediaMime } from "@/lib/media-devices";

export type PhotoFilterId = "none" | "bw" | "sepia" | "warm" | "cool" | "vivid";
export type PhotoAspectId = "native" | "1:1" | "4:3" | "16:9" | "3:4";
export type PhotoMimeType = "image/png" | "image/jpeg" | "image/webp";

export interface PhotoFilterPreset {
    id: PhotoFilterId;
    label: string;
    cssFilter: string;
}

export const PHOTO_FILTERS: readonly PhotoFilterPreset[] = [
    { id: "none", label: "Original", cssFilter: "none" },
    { id: "bw", label: "B&W", cssFilter: "grayscale(100%) contrast(108%)" },
    { id: "sepia", label: "Sepia", cssFilter: "sepia(82%) contrast(104%)" },
    { id: "warm", label: "Warm", cssFilter: "saturate(118%) sepia(20%) brightness(103%)" },
    { id: "cool", label: "Cool", cssFilter: "saturate(106%) hue-rotate(10deg) brightness(102%)" },
    { id: "vivid", label: "Vivid", cssFilter: "saturate(135%) contrast(110%)" },
];

export const PHOTO_ASPECTS: readonly { id: PhotoAspectId; label: string; ratio: number | null }[] = [
    { id: "native", label: "Native camera", ratio: null },
    { id: "1:1", label: "1:1 Square", ratio: 1 },
    { id: "4:3", label: "4:3 Classic", ratio: 4 / 3 },
    { id: "16:9", label: "16:9 Widescreen", ratio: 16 / 9 },
    { id: "3:4", label: "3:4 Portrait", ratio: 3 / 4 },
];

export const PHOTO_TIMER_OPTIONS = [0, 3, 5, 10] as const;

export const PHOTO_OUTPUT_FORMATS: readonly { mime: PhotoMimeType; label: string }[] = [
    { mime: "image/png", label: "PNG (Lossless)" },
    { mime: "image/jpeg", label: "JPEG" },
    { mime: "image/webp", label: "WebP" },
];

export interface CropRect {
    sx: number;
    sy: number;
    sw: number;
    sh: number;
}

export function getPhotoFilterCss(filterId: PhotoFilterId): string {
    return PHOTO_FILTERS.find((item) => item.id === filterId)?.cssFilter ?? "none";
}

export function computePhotoCropRect(
    sourceWidth: number,
    sourceHeight: number,
    aspectId: PhotoAspectId,
): CropRect {
    if (!Number.isFinite(sourceWidth) || !Number.isFinite(sourceHeight) || sourceWidth <= 0 || sourceHeight <= 0) {
        throw new Error("Camera frame dimensions must be positive numbers.");
    }
    const swFull = Math.round(sourceWidth);
    const shFull = Math.round(sourceHeight);
    const targetRatio = PHOTO_ASPECTS.find((item) => item.id === aspectId)?.ratio ?? null;
    if (!targetRatio) {
        return { sx: 0, sy: 0, sw: swFull, sh: shFull };
    }
    const sourceRatio = swFull / shFull;
    if (Math.abs(sourceRatio - targetRatio) < 0.001) {
        return { sx: 0, sy: 0, sw: swFull, sh: shFull };
    }
    if (sourceRatio > targetRatio) {
        const sw = Math.max(1, Math.round(shFull * targetRatio));
        const sx = Math.floor((swFull - sw) / 2);
        return { sx, sy: 0, sw, sh: shFull };
    }
    const sh = Math.max(1, Math.round(swFull / targetRatio));
    const sy = Math.floor((shFull - sh) / 2);
    return { sx: 0, sy, sw: swFull, sh };
}

export function clampPhotoQuality(quality: number): number {
    if (!Number.isFinite(quality)) return 0.92;
    return Math.min(1, Math.max(0.5, Number(quality.toFixed(2))));
}

export function photoFilename(mimeType: PhotoMimeType, at?: Date): string {
    return buildMediaFilename("webcam-photo", extensionForMediaMime(mimeType, "png"), at);
}
