export type MediaKind = "video" | "audio";

export interface MediaLike {
    name: string;
    type: string;
    size: number;
}

export type OutputFormatId = "webm" | "mp4" | "wav";

export type Quality = "high" | "balanced" | "small";

export interface OutputFormat {
    id: OutputFormatId;
    label: string;
    extension: string;
    kind: MediaKind;
    description: string;
    mimeCandidates: string[];
}

/** 2 GB keeps the whole input plus a re-encoded copy inside a normal tab's memory. */
export const MAX_INPUT_BYTES = 2 * 1024 * 1024 * 1024;

export const INPUT_ACCEPT =
    "video/*,audio/*,.mp4,.m4v,.webm,.mov,.ogv,.avi,.mkv,.3gp,.mp3,.wav,.m4a,.aac,.ogg,.oga,.flac,.opus,.weba";

const VIDEO_EXTENSIONS = /\.(mp4|m4v|webm|mov|ogv|avi|mkv|3gp)$/i;
const AUDIO_EXTENSIONS = /\.(mp3|wav|m4a|aac|ogg|oga|flac|opus|weba)$/i;

export const OUTPUT_FORMATS: readonly OutputFormat[] = [
    {
        id: "webm",
        label: "WebM video",
        extension: "webm",
        kind: "video",
        description: "VP9 or VP8 video with Opus audio. Works in most browsers.",
        mimeCandidates: ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"],
    },
    {
        id: "mp4",
        label: "MP4 video",
        extension: "mp4",
        kind: "video",
        description: "H.264 video with AAC audio, when this browser can record it.",
        mimeCandidates: [
            "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
            "video/mp4;codecs=avc1,mp4a.40.2",
            "video/mp4",
        ],
    },
    {
        id: "wav",
        label: "WAV audio",
        extension: "wav",
        kind: "audio",
        description: "Uncompressed 16-bit PCM of the file's audio track.",
        mimeCandidates: [],
    },
];

export const RESOLUTION_OPTIONS: readonly { id: string; label: string; maxDimension: number | null }[] = [
    { id: "original", label: "Original size", maxDimension: null },
    { id: "1080", label: "Up to 1080p", maxDimension: 1920 },
    { id: "720", label: "Up to 720p", maxDimension: 1280 },
    { id: "480", label: "Up to 480p", maxDimension: 854 },
];

export const FPS_OPTIONS: readonly number[] = [30, 24, 15];

export const QUALITY_OPTIONS: readonly { id: Quality; label: string }[] = [
    { id: "high", label: "High quality" },
    { id: "balanced", label: "Balanced" },
    { id: "small", label: "Smaller file" },
];

export function mediaKindOf(file: MediaLike): MediaKind | null {
    const type = file.type.toLowerCase();
    if (type.startsWith("video/")) return "video";
    if (type.startsWith("audio/")) return "audio";
    if (VIDEO_EXTENSIONS.test(file.name)) return "video";
    if (AUDIO_EXTENSIONS.test(file.name)) return "audio";
    return null;
}

/** Returns an actionable message for a bad input, or null when the file is usable. */
export function validateMediaInput(file: MediaLike | null | undefined): string | null {
    if (!file) return "Choose a video or audio file first.";
    if (!Number.isFinite(file.size) || file.size <= 0) {
        return "This file is empty. Choose a file with content.";
    }
    if (file.size > MAX_INPUT_BYTES) {
        return "This file is larger than the 2 GB limit for in-browser conversion. Choose a smaller file.";
    }
    if (!mediaKindOf(file)) {
        return "Choose a video or audio file (MP4, WebM, MOV, MP3, WAV and similar).";
    }
    return null;
}

export function pickRecordingMimeType(
    candidates: readonly string[],
    isSupported: (mime: string) => boolean,
): string | null {
    for (const candidate of candidates) {
        if (isSupported(candidate)) return candidate;
    }
    return null;
}

/** Video formats the browser can actually record, plus WAV which needs only Web Audio. */
export function availableOutputFormats(isTypeSupported: (mime: string) => boolean): OutputFormat[] {
    return OUTPUT_FORMATS.filter(
        (format) => format.kind === "audio" || pickRecordingMimeType(format.mimeCandidates, isTypeSupported) !== null,
    );
}

export function outputFileName(inputName: string, extension: string): string {
    const cleanExtension = extension.replace(/^\./, "").toLowerCase() || "bin";
    const source = inputName.trim() || "media";
    const base = source.replace(/\.[^./\\]+$/, "").trim() || "media";
    const already = source.toLowerCase().endsWith(`.${cleanExtension}`);
    return `${base}${already ? "-converted" : ""}.${cleanExtension}`;
}

function even(value: number): number {
    return Math.max(2, Math.floor(value / 2) * 2);
}

/** Fits a frame inside maxDimension on its longest side without upscaling; 0 means invalid. */
export function scaleToMaxDimension(
    width: number,
    height: number,
    maxDimension: number | null,
): { width: number; height: number } {
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
        return { width: 0, height: 0 };
    }
    if (!maxDimension || maxDimension <= 0) {
        return { width: even(width), height: even(height) };
    }
    const scale = Math.min(1, maxDimension / Math.max(width, height));
    return { width: even(width * scale), height: even(height * scale) };
}

const BITS_PER_PIXEL: Record<Quality, number> = { high: 0.12, balanced: 0.07, small: 0.04 };
const MIN_BITRATE = 1_000_000;
const MAX_BITRATE = 40_000_000;

export function estimateVideoBitrate(
    width: number,
    height: number,
    fps: number,
    quality: Quality,
): number {
    const pixels = Math.max(1, width * height);
    const frames = Math.max(1, Number.isFinite(fps) ? fps : 30);
    const raw = pixels * frames * BITS_PER_PIXEL[quality];
    return Math.round(Math.min(MAX_BITRATE, Math.max(MIN_BITRATE, raw)));
}

export function progressFraction(currentSeconds: number, durationSeconds: number): number {
    if (!Number.isFinite(currentSeconds) || !Number.isFinite(durationSeconds) || durationSeconds <= 0) {
        return 0;
    }
    return Math.min(1, Math.max(0, currentSeconds / durationSeconds));
}

function writeAscii(view: DataView, offset: number, text: string): void {
    for (let index = 0; index < text.length; index += 1) {
        view.setUint8(offset + index, text.charCodeAt(index));
    }
}

/** Encodes float channel data as a canonical 16-bit PCM WAV file. */
export function encodeWav(channels: Float32Array[], sampleRate: number): Uint8Array {
    if (!channels.length) throw new Error("No audio channels to encode.");
    if (!Number.isFinite(sampleRate) || sampleRate <= 0) throw new Error("Invalid sample rate.");
    const channelCount = channels.length;
    const frames = channels.reduce((longest, channel) => Math.max(longest, channel.length), 0);
    const bytesPerSample = 2;
    const dataSize = frames * channelCount * bytesPerSample;
    const buffer = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buffer);

    writeAscii(view, 0, "RIFF");
    view.setUint32(4, 36 + dataSize, true);
    writeAscii(view, 8, "WAVE");
    writeAscii(view, 12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channelCount, true);
    view.setUint32(24, Math.round(sampleRate), true);
    view.setUint32(28, Math.round(sampleRate) * channelCount * bytesPerSample, true);
    view.setUint16(32, channelCount * bytesPerSample, true);
    view.setUint16(34, 16, true);
    writeAscii(view, 36, "data");
    view.setUint32(40, dataSize, true);

    let offset = 44;
    for (let frame = 0; frame < frames; frame += 1) {
        for (let channel = 0; channel < channelCount; channel += 1) {
            const sample = channels[channel][frame] ?? 0;
            const clamped = Math.max(-1, Math.min(1, sample));
            view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
            offset += bytesPerSample;
        }
    }
    return new Uint8Array(buffer);
}
