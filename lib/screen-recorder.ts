/**
 * DOM-free helpers for the Screen Recorder so they run in Node tests
 * (vitest has no MediaRecorder / getDisplayMedia) as well as in the browser.
 * The component only wires these into MediaRecorder and rendering.
 */

/** MIME types tried, best (smallest) first, when a browser reports support. */
export const SCREEN_RECORDER_MIME_CANDIDATES = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
] as const;

/** Recordings stop automatically after this long. */
export const MAX_RECORDING_MS = 60_000;

/**
 * First candidate the browser supports. Falls back to the first candidate
 * when none is reported supported, mirroring the previous behaviour (the
 * MediaRecorder constructor then surfaces a NotSupportedError to the user).
 */
export function pickSupportedMimeType(isSupported: (mimeType: string) => boolean): string {
    for (const candidate of SCREEN_RECORDER_MIME_CANDIDATES) {
        try {
            if (isSupported(candidate)) return candidate;
        } catch {
            // A throwing probe counts as "not supported" for this candidate.
        }
    }
    return SCREEN_RECORDER_MIME_CANDIDATES[0];
}

/** File extension for a recording MIME type, ignoring codec parameters. */
export function extensionForMimeType(mimeType: string): string {
    const base = mimeType.split(";")[0]?.trim().toLowerCase() ?? "";
    switch (base) {
        case "video/mp4":
            return "mp4";
        case "video/quicktime":
            return "mov";
        case "video/x-matroska":
            return "mkv";
        case "video/webm":
        default:
            return "webm";
    }
}

const pad2 = (value: number): string => String(value).padStart(2, "0");

/**
 * Download name for a recording. With a valid `startedAt` a UTC timestamp
 * (`screen-recording-20261213-090930.webm`) keeps clips from overwriting
 * each other; without one it is plain `screen-recording.<ext>`.
 */
export function recordingFileName(mimeType: string, startedAt?: Date): string {
    const extension = extensionForMimeType(mimeType);
    if (!startedAt || Number.isNaN(startedAt.getTime())) {
        return `screen-recording.${extension}`;
    }
    const stamp =
        `${startedAt.getUTCFullYear()}${pad2(startedAt.getUTCMonth() + 1)}${pad2(startedAt.getUTCDate())}` +
        `-${pad2(startedAt.getUTCHours())}${pad2(startedAt.getUTCMinutes())}${pad2(startedAt.getUTCSeconds())}`;
    return `screen-recording-${stamp}.${extension}`;
}

/**
 * Recording length to actually use: the requested value rounded, capped at
 * MAX_RECORDING_MS. Missing, non-finite or non-positive input means "record
 * for the full allowed length".
 */
export function clampRecordingDurationMs(requestedMs?: number): number {
    if (requestedMs === undefined || !Number.isFinite(requestedMs) || requestedMs <= 0) {
        return MAX_RECORDING_MS;
    }
    return Math.min(MAX_RECORDING_MS, Math.round(requestedMs));
}

/** Milliseconds left before a recording started at `startedAtMs` must stop. */
export function remainingRecordingMs(startedAtMs: number, nowMs: number, maxMs?: number): number {
    const limit = clampRecordingDurationMs(maxMs);
    if (!Number.isFinite(startedAtMs) || !Number.isFinite(nowMs) || nowMs <= startedAtMs) {
        return limit;
    }
    return Math.max(0, limit - Math.round(nowMs - startedAtMs));
}

/** Human-readable byte size, e.g. `512 B`, `1.5 MB`. */
export function formatBytes(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"] as const;
    let value = bytes;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
        value /= 1024;
        unit += 1;
    }
    const rounded = unit === 0 ? String(Math.round(value)) : value.toFixed(1).replace(/\.0$/, "");
    return `${rounded} ${units[unit]}`;
}

export interface RecordingErrorDescription {
    title: string;
    description: string;
}

function errorNameAndMessage(error: unknown): { name: string; message: string } {
    if (error instanceof Error) return { name: error.name, message: error.message };
    if (typeof error === "string") return { name: "", message: error };
    if (error && typeof error === "object") {
        const record = error as { name?: unknown; message?: unknown };
        return {
            name: typeof record.name === "string" ? record.name : "",
            message: typeof record.message === "string" ? record.message : "",
        };
    }
    return { name: "", message: "" };
}

/** Friendly title + next-step description for a failed recording attempt. */
export function describeRecordingError(error: unknown): RecordingErrorDescription {
    const { name, message } = errorNameAndMessage(error);
    if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        return {
            title: "Permission denied",
            description: "Could not access your screen. Please allow screen sharing and try again.",
        };
    }
    if (name === "NotSupportedError") {
        return {
            title: "Unsupported",
            description: "Your browser doesn't support screen recording with the selected codec. Try a recent Chrome or Edge.",
        };
    }
    if (name === "NotReadableError" || name === "AbortError") {
        return {
            title: "Screen could not be read",
            description: "The screen capture was interrupted. Please try again, and close other capture apps first.",
        };
    }
    if (name === "InvalidStateError") {
        return {
            title: "Recorder is not ready",
            description: "The recorder was not ready to stop. Please start a new recording.",
        };
    }
    return {
        title: "Recording failed",
        description: message || "Something went wrong while recording. Please try again.",
    };
}
