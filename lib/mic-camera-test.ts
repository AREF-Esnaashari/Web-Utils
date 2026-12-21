// Pure diagnostics formatting and track-settings summarization for Mic Camera Test.

import type { AudioMeterStats, NormalizedDeviceInventory } from "@/lib/media-devices";

export interface VideoTrackSummary {
    label: string;
    deviceId: string;
    width: number | null;
    height: number | null;
    resolution: string;
    aspectRatio: string;
    frameRate: number | null;
    facingMode: string | null;
    readyState: string;
}

export interface AudioTrackSummary {
    label: string;
    deviceId: string;
    sampleRate: number | null;
    channelCount: number | null;
    channelsLabel: string;
    echoCancellation: boolean | null;
    noiseSuppression: boolean | null;
    autoGainControl: boolean | null;
    readyState: string;
}

function gcd(a: number, b: number): number {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y !== 0) {
        const next = x % y;
        x = y;
        y = next;
    }
    return x || 1;
}

export function formatAspectRatio(width: number | null, height: number | null): string {
    if (!width || !height || width <= 0 || height <= 0) return "Unknown";
    const divisor = gcd(width, height);
    return `${Math.round(width / divisor)}:${Math.round(height / divisor)}`;
}

export function summarizeVideoTrack(
    settings: Partial<MediaTrackSettings>,
    label = "",
    readyState = "live",
): VideoTrackSummary {
    const width = typeof settings.width === "number" && settings.width > 0 ? Math.round(settings.width) : null;
    const height = typeof settings.height === "number" && settings.height > 0 ? Math.round(settings.height) : null;
    const frameRate =
        typeof settings.frameRate === "number" && Number.isFinite(settings.frameRate) && settings.frameRate > 0
            ? Number(settings.frameRate.toFixed(1))
            : null;
    const facingMode = typeof settings.facingMode === "string" && settings.facingMode ? settings.facingMode : null;
    const deviceId = typeof settings.deviceId === "string" ? settings.deviceId : "";

    return {
        label: label.trim() || "Active Camera",
        deviceId,
        width,
        height,
        resolution: width && height ? `${width} × ${height}` : "Unknown",
        aspectRatio: formatAspectRatio(width, height),
        frameRate,
        facingMode,
        readyState,
    };
}

export function summarizeAudioTrack(
    settings: Partial<MediaTrackSettings>,
    label = "",
    readyState = "live",
): AudioTrackSummary {
    const sampleRate =
        typeof settings.sampleRate === "number" && settings.sampleRate > 0
            ? Math.round(settings.sampleRate)
            : null;
    const channelCount =
        typeof settings.channelCount === "number" && settings.channelCount > 0
            ? Math.round(settings.channelCount)
            : null;
    const channelsLabel =
        channelCount === 1
            ? "Mono (1 ch)"
            : channelCount === 2
              ? "Stereo (2 ch)"
              : channelCount
                ? `${channelCount} channels`
                : "Unknown";

    return {
        label: label.trim() || "Active Microphone",
        deviceId: typeof settings.deviceId === "string" ? settings.deviceId : "",
        sampleRate,
        channelCount,
        channelsLabel,
        echoCancellation:
            typeof settings.echoCancellation === "boolean" ? settings.echoCancellation : null,
        noiseSuppression:
            typeof settings.noiseSuppression === "boolean" ? settings.noiseSuppression : null,
        autoGainControl:
            typeof settings.autoGainControl === "boolean" ? settings.autoGainControl : null,
        readyState,
    };
}

export interface DiagnosticReportInput {
    inventory: NormalizedDeviceInventory;
    video: VideoTrackSummary | null;
    audio: AudioTrackSummary | null;
    meter: AudioMeterStats | null;
    peakHoldDb?: number | null;
}

function formatFlag(value: boolean | null): string {
    if (value === null) return "browser default";
    return value ? "on" : "off";
}

export function formatMicCameraReport(input: DiagnosticReportInput): string {
    const lines: string[] = [
        "Web Utils — Mic & Camera Diagnostic Report",
        `Detected Cameras (${input.inventory.cameras.length}):`,
    ];

    if (input.inventory.cameras.length === 0) {
        lines.push("  - None detected");
    } else {
        for (const cam of input.inventory.cameras) {
            lines.push(`  - [${cam.index}] ${cam.label}`);
        }
    }

    lines.push(`Detected Microphones (${input.inventory.microphones.length}):`);
    if (input.inventory.microphones.length === 0) {
        lines.push("  - None detected");
    } else {
        for (const mic of input.inventory.microphones) {
            lines.push(`  - [${mic.index}] ${mic.label}`);
        }
    }

    if (input.inventory.speakers.length > 0) {
        lines.push(`Detected Audio Outputs (${input.inventory.speakers.length}):`);
        for (const spk of input.inventory.speakers) {
            lines.push(`  - [${spk.index}] ${spk.label}`);
        }
    }

    if (input.video) {
        lines.push(
            "",
            "Active Camera Stream:",
            `  Name: ${input.video.label}`,
            `  Resolution: ${input.video.resolution} (${input.video.aspectRatio})`,
            `  Frame rate: ${input.video.frameRate ? `${input.video.frameRate} fps` : "Unknown"}`,
            `  Facing mode: ${input.video.facingMode ?? "Unknown"}`,
            `  State: ${input.video.readyState}`,
        );
    }

    if (input.audio) {
        lines.push(
            "",
            "Active Microphone Stream:",
            `  Name: ${input.audio.label}`,
            `  Sample rate: ${input.audio.sampleRate ? `${input.audio.sampleRate} Hz` : "Unknown"}`,
            `  Channels: ${input.audio.channelsLabel}`,
            `  Echo cancellation: ${formatFlag(input.audio.echoCancellation)}`,
            `  Noise suppression: ${formatFlag(input.audio.noiseSuppression)}`,
            `  Auto gain control: ${formatFlag(input.audio.autoGainControl)}`,
            `  State: ${input.audio.readyState}`,
        );
        if (input.meter) {
            lines.push(
                `  Live level: ${input.meter.decibels} dBFS (${input.meter.percent}%), Peak hold: ${
                    typeof input.peakHoldDb === "number" ? `${input.peakHoldDb.toFixed(1)} dBFS` : `${input.meter.decibels} dBFS`
                }`,
            );
        }
    }

    return lines.join("\n");
}
