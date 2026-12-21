// Framework-free bitrate presets, MediaRecorder options, and filename helpers
// for Webcam Recorder.

import { buildMediaFilename, extensionForMediaMime } from "@/lib/media-devices";

export type VideoBitratePresetId = "compact" | "standard" | "high";

export interface VideoBitratePreset {
    id: VideoBitratePresetId;
    label: string;
    videoBitsPerSecond: number;
}

export const VIDEO_BITRATE_PRESETS: readonly VideoBitratePreset[] = [
    { id: "compact", label: "Compact (1 Mbps)", videoBitsPerSecond: 1_000_000 },
    { id: "standard", label: "Standard (2.5 Mbps)", videoBitsPerSecond: 2_500_000 },
    { id: "high", label: "High Quality (5 Mbps)", videoBitsPerSecond: 5_000_000 },
];

export function getVideoBitrate(presetId: VideoBitratePresetId): number {
    return (
        VIDEO_BITRATE_PRESETS.find((item) => item.id === presetId)?.videoBitsPerSecond ??
        2_500_000
    );
}

export function buildWebcamRecorderOptions(
    mimeType: string,
    qualityId: VideoBitratePresetId,
): MediaRecorderOptions {
    const options: MediaRecorderOptions = {
        videoBitsPerSecond: getVideoBitrate(qualityId),
    };
    if (mimeType.trim()) {
        options.mimeType = mimeType.trim();
    }
    return options;
}

export function webcamRecordingFilename(mimeType: string, at?: Date): string {
    return buildMediaFilename(
        "webcam-recording",
        extensionForMediaMime(mimeType, "webm"),
        at,
    );
}
