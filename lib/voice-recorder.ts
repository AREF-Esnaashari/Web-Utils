// Framework-free WAV encoding, waveform downsampling, and filename helpers for Voice Recorder.

import { buildMediaFilename, extensionForMediaMime } from "@/lib/media-devices";

export type VoiceExportFormat = "native" | "wav";

export function encodePcmWav(
    channels: ReadonlyArray<Float32Array>,
    sampleRate: number,
): Uint8Array {
    if (!channels.length || !channels[0].length) {
        throw new Error("Recorded audio contains no samples to encode as WAV.");
    }
    if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
        throw new Error("Sample rate must be a positive number.");
    }

    const channelCount = channels.length;
    const frameCount = channels[0].length;
    for (let ch = 1; ch < channelCount; ch += 1) {
        if (channels[ch].length !== frameCount) {
            throw new Error("All audio channels must have the same sample length.");
        }
    }

    const bytesPerSample = 2;
    const blockAlign = channelCount * bytesPerSample;
    const dataLength = frameCount * blockAlign;
    const buffer = new ArrayBuffer(44 + dataLength);
    const view = new DataView(buffer);

    const writeAscii = (offset: number, text: string) => {
        for (let i = 0; i < text.length; i += 1) {
            view.setUint8(offset + i, text.charCodeAt(i));
        }
    };

    writeAscii(0, "RIFF");
    view.setUint32(4, 36 + dataLength, true);
    writeAscii(8, "WAVE");
    writeAscii(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channelCount, true);
    view.setUint32(24, Math.round(sampleRate), true);
    view.setUint32(28, Math.round(sampleRate) * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeAscii(36, "data");
    view.setUint32(40, dataLength, true);

    let offset = 44;
    for (let i = 0; i < frameCount; i += 1) {
        for (let ch = 0; ch < channelCount; ch += 1) {
            const raw = channels[ch][i];
            const clamped = Number.isFinite(raw) ? Math.max(-1, Math.min(1, raw)) : 0;
            const int16 = clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767);
            view.setInt16(offset, int16, true);
            offset += 2;
        }
    }

    return new Uint8Array(buffer);
}

export function downsampleWaveform(samples: ArrayLike<number>, barCount = 48): number[] {
    const count = Math.max(1, Math.min(256, Math.round(barCount)));
    if (!samples.length) {
        return Array.from({ length: count }, () => 0);
    }

    const result: number[] = [];
    const step = samples.length / count;
    for (let b = 0; b < count; b += 1) {
        const start = Math.floor(b * step);
        const end = Math.max(start + 1, Math.floor((b + 1) * step));
        let peak = 0;
        for (let i = start; i < end && i < samples.length; i += 1) {
            const v = Math.abs(Number(samples[i]));
            if (Number.isFinite(v) && v > peak) peak = v;
        }
        result.push(Number(Math.min(1, peak).toFixed(3)));
    }
    return result;
}

export function voiceRecordingFilename(
    exportFormat: VoiceExportFormat,
    mimeType: string,
    at?: Date,
): string {
    const ext = exportFormat === "wav" ? "wav" : extensionForMediaMime(mimeType, "webm");
    return buildMediaFilename("voice-recording", ext, at);
}
