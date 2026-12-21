// Framework-free browser media device, stream constraint, audio meter, and
// MediaRecorder helpers shared across Mic Camera Test, Webcam Photo,
// Voice Recorder, and Webcam Recorder.

export interface MediaDeviceEntry {
    index: number;
    deviceId: string;
    groupId: string;
    kind: "videoinput" | "audioinput" | "audiooutput";
    label: string;
    hasLabel: boolean;
}

export interface NormalizedDeviceInventory {
    cameras: MediaDeviceEntry[];
    microphones: MediaDeviceEntry[];
    speakers: MediaDeviceEntry[];
    labelsUnlocked: boolean;
}

export type VideoResolutionPresetId = "auto" | "480p" | "720p" | "1080p" | "4k";

export interface VideoResolutionPreset {
    id: VideoResolutionPresetId;
    label: string;
    width?: number;
    height?: number;
}

export const VIDEO_RESOLUTION_PRESETS: readonly VideoResolutionPreset[] = [
    { id: "auto", label: "Auto (camera default)" },
    { id: "480p", label: "480p (640 × 480)", width: 640, height: 480 },
    { id: "720p", label: "720p HD (1280 × 720)", width: 1280, height: 720 },
    { id: "1080p", label: "1080p Full HD (1920 × 1080)", width: 1920, height: 1080 },
    { id: "4k", label: "4K UHD (3840 × 2160)", width: 3840, height: 2160 },
];

export const AUDIO_RECORDER_MIME_CANDIDATES = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/ogg;codecs=opus",
    "audio/mp4",
] as const;

export const VIDEO_RECORDER_MIME_CANDIDATES = [
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm",
    "video/mp4",
] as const;

export interface MediaErrorDescription {
    title: string;
    description: string;
}

function defaultLabelForKind(kind: MediaDeviceEntry["kind"], index: number): string {
    if (kind === "videoinput") return `Camera ${index}`;
    if (kind === "audioinput") return `Microphone ${index}`;
    return `Speaker ${index}`;
}

export function normalizeMediaDevices(
    devices: ReadonlyArray<{
        deviceId?: string;
        groupId?: string;
        kind?: string;
        label?: string;
    }>,
): NormalizedDeviceInventory {
    const cameras: MediaDeviceEntry[] = [];
    const microphones: MediaDeviceEntry[] = [];
    const speakers: MediaDeviceEntry[] = [];
    const seen = new Set<string>();
    let labelsUnlocked = false;

    for (const raw of devices) {
        if (
            raw.kind !== "videoinput" &&
            raw.kind !== "audioinput" &&
            raw.kind !== "audiooutput"
        ) {
            continue;
        }
        const deviceId = typeof raw.deviceId === "string" ? raw.deviceId : "";
        const dedupeKey = `${raw.kind}:${deviceId}`;
        if (deviceId && seen.has(dedupeKey)) continue;
        if (deviceId) seen.add(dedupeKey);

        const rawLabel = typeof raw.label === "string" ? raw.label.trim() : "";
        const hasLabel = rawLabel.length > 0;
        if (hasLabel) labelsUnlocked = true;

        const target =
            raw.kind === "videoinput"
                ? cameras
                : raw.kind === "audioinput"
                  ? microphones
                  : speakers;
        const index = target.length + 1;
        target.push({
            index,
            deviceId,
            groupId: typeof raw.groupId === "string" ? raw.groupId : "",
            kind: raw.kind,
            label: hasLabel ? rawLabel : `${defaultLabelForKind(raw.kind, index)} (grant permission to reveal name)`,
            hasLabel,
        });
    }

    return { cameras, microphones, speakers, labelsUnlocked };
}

export function buildVideoTrackConstraints(options: {
    deviceId?: string;
    preset?: VideoResolutionPresetId;
    facingMode?: "user" | "environment";
}): MediaTrackConstraints {
    const preset = VIDEO_RESOLUTION_PRESETS.find((item) => item.id === options.preset);
    const constraints: MediaTrackConstraints = {};
    if (options.deviceId) {
        constraints.deviceId = { exact: options.deviceId };
    } else if (options.facingMode) {
        constraints.facingMode = { ideal: options.facingMode };
    }
    if (preset?.width && preset?.height) {
        constraints.width = { ideal: preset.width };
        constraints.height = { ideal: preset.height };
    }
    return constraints;
}

export function buildAudioTrackConstraints(options: {
    deviceId?: string;
    echoCancellation?: boolean;
    noiseSuppression?: boolean;
    autoGainControl?: boolean;
}): MediaTrackConstraints {
    const constraints: MediaTrackConstraints = {};
    if (options.deviceId) {
        constraints.deviceId = { exact: options.deviceId };
    }
    if (typeof options.echoCancellation === "boolean") {
        constraints.echoCancellation = options.echoCancellation;
    }
    if (typeof options.noiseSuppression === "boolean") {
        constraints.noiseSuppression = options.noiseSuppression;
    }
    if (typeof options.autoGainControl === "boolean") {
        constraints.autoGainControl = options.autoGainControl;
    }
    return constraints;
}

export interface AudioMeterStats {
    rms: number;
    peak: number;
    decibels: number;
    percent: number;
    clipping: boolean;
    active: boolean;
}

export function analyzeAudioSamples(samples: ArrayLike<number>): AudioMeterStats {
    if (!samples.length) {
        return {
            rms: 0,
            peak: 0,
            decibels: -60,
            percent: 0,
            clipping: false,
            active: false,
        };
    }

    let sumSquares = 0;
    let peak = 0;
    for (let i = 0; i < samples.length; i += 1) {
        const raw = Number(samples[i]);
        const abs = Number.isFinite(raw) ? Math.min(1, Math.abs(raw)) : 0;
        sumSquares += abs * abs;
        if (abs > peak) peak = abs;
    }

    const rms = Math.sqrt(sumSquares / samples.length);
    const db = rms > 0 ? Math.max(-60, Math.min(0, 20 * Math.log10(rms))) : -60;
    const percent = Math.round(((db + 60) / 60) * 100);
    return {
        rms: Number(rms.toFixed(4)),
        peak: Number(peak.toFixed(4)),
        decibels: Number(db.toFixed(1)),
        percent: Math.max(0, Math.min(100, percent)),
        clipping: peak >= 0.98,
        active: db > -48,
    };
}

export function formatDurationMs(ms: number): string {
    if (!Number.isFinite(ms) || ms <= 0) return "00:00";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");
    return hours > 0 ? `${hours}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function pickSupportedMime(
    candidates: readonly string[],
    isSupported: (mimeType: string) => boolean,
): string {
    for (const candidate of candidates) {
        try {
            if (isSupported(candidate)) return candidate;
        } catch {
            // Treat throwing probe as unsupported.
        }
    }
    return candidates[0] ?? "";
}

export function extensionForMediaMime(mimeType: string, fallback = "webm"): string {
    const base = mimeType.split(";")[0]?.trim().toLowerCase() ?? "";
    switch (base) {
        case "audio/ogg":
            return "ogg";
        case "audio/mp4":
        case "video/mp4":
            return "mp4";
        case "audio/mpeg":
            return "mp3";
        case "audio/wav":
        case "audio/wave":
            return "wav";
        case "image/png":
            return "png";
        case "image/jpeg":
            return "jpg";
        case "image/webp":
            return "webp";
        case "video/webm":
        case "audio/webm":
            return "webm";
        default:
            return fallback;
    }
}

export function buildMediaFilename(prefix: string, extension: string, at?: Date): string {
    const cleanPrefix = prefix.replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "") || "media";
    const cleanExt = extension.replace(/[^a-z0-9]+/gi, "").toLowerCase() || "bin";
    if (!at || Number.isNaN(at.getTime())) {
        return `${cleanPrefix}.${cleanExt}`;
    }
    const pad = (value: number) => String(value).padStart(2, "0");
    const stamp =
        `${at.getUTCFullYear()}${pad(at.getUTCMonth() + 1)}${pad(at.getUTCDate())}` +
        `-${pad(at.getUTCHours())}${pad(at.getUTCMinutes())}${pad(at.getUTCSeconds())}`;
    return `${cleanPrefix}-${stamp}.${cleanExt}`;
}

export function describeMediaError(
    error: unknown,
    target: "camera" | "microphone" | "media" = "media",
): MediaErrorDescription {
    let name = "";
    let message = "";
    if (error instanceof Error) {
        name = error.name;
        message = error.message;
    } else if (typeof error === "string") {
        message = error;
    } else if (error && typeof error === "object") {
        const record = error as { name?: unknown; message?: unknown };
        if (typeof record.name === "string") name = record.name;
        if (typeof record.message === "string") message = record.message;
    }

    const noun =
        target === "camera"
            ? "camera"
            : target === "microphone"
              ? "microphone"
              : "camera or microphone";

    if (name === "NotAllowedError" || name === "PermissionDeniedError") {
        return {
            title: "Permission denied",
            description: `Allow ${noun} access in your browser site permissions and try again.`,
        };
    }
    if (name === "NotFoundError" || name === "DevicesNotFoundError") {
        return {
            title: `No ${noun} found`,
            description: `No connected ${noun} was detected. Check the cable, Bluetooth connection, or system privacy settings.`,
        };
    }
    if (name === "NotReadableError" || name === "TrackStartError") {
        return {
            title: `${noun[0].toUpperCase()}${noun.slice(1)} is busy`,
            description: `Another application or browser tab is already using this ${noun}. Close it and try again.`,
        };
    }
    if (name === "OverconstrainedError" || name === "ConstraintNotSatisfiedError") {
        return {
            title: "Requested setting unsupported",
            description: `This ${noun} does not support the selected resolution or constraint. Try Auto.`,
        };
    }
    if (name === "SecurityError") {
        return {
            title: "Secure context required",
            description: "Camera and microphone access require HTTPS or localhost.",
        };
    }
    if (name === "NotSupportedError") {
        return {
            title: "Not supported in this browser",
            description: "Your browser does not support live media capture or the selected recording codec.",
        };
    }
    return {
        title: "Media access failed",
        description: message || `Could not access your ${noun}. Check permissions and try again.`,
    };
}
