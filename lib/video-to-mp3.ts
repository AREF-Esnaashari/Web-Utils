import { parseWav } from "@/lib/audio-ops";
import type { WorkerHandlerContext } from "@/lib/workers/tool-worker-handler";

/** 2 GB keeps source media and decoded PCM comfortably within typical browser tab memory. */
export const MAX_VIDEO_TO_MP3_BYTES = 2 * 1024 * 1024 * 1024;

export const VIDEO_TO_MP3_ACCEPT =
    "video/*,audio/*,.mp4,.m4v,.webm,.mov,.ogv,.avi,.mkv,.3gp,.mp3,.wav,.m4a,.aac,.ogg,.oga,.flac,.opus,.weba";

export const MP3_BITRATES = [64, 96, 128, 192, 256, 320] as const;
export type Mp3BitrateKbps = (typeof MP3_BITRATES)[number];

export const MP3_CHANNELS_MODES = ["auto", "stereo", "mono"] as const;
export type Mp3ChannelsMode = (typeof MP3_CHANNELS_MODES)[number];

export const STANDARD_MP3_SAMPLE_RATES = [
    8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100, 48000,
] as const;

export interface VideoToMp3Options {
    bitrateKbps: Mp3BitrateKbps;
    channelsMode: Mp3ChannelsMode;
    normalize: boolean;
    trimStartSec: number;
    trimEndSec: number | null;
}

export const DEFAULT_VIDEO_TO_MP3_OPTIONS: VideoToMp3Options = {
    bitrateKbps: 192,
    channelsMode: "auto",
    normalize: false,
    trimStartSec: 0,
    trimEndSec: null,
};

export interface MediaFileLike {
    name: string;
    type: string;
    size: number;
}

export interface PreparedPcmAudio {
    channels: 1 | 2;
    sampleRate: number;
    frameCount: number;
    durationSeconds: number;
    leftBuffer: ArrayBuffer;
    rightBuffer: ArrayBuffer | null;
}

export interface Mp3EncodeJob {
    channels: 1 | 2;
    sampleRate: number;
    bitrateKbps: Mp3BitrateKbps;
    frameCount: number;
    leftBuffer: ArrayBuffer;
    rightBuffer: ArrayBuffer | null;
}

export interface Mp3EncodeResult {
    mp3Buffer: ArrayBuffer;
    channels: 1 | 2;
    sampleRate: number;
    bitrateKbps: Mp3BitrateKbps;
    durationSeconds: number;
    byteLength: number;
}

const VIDEO_EXTENSIONS = /\.(mp4|m4v|webm|mov|ogv|avi|mkv|3gp)$/i;
const AUDIO_EXTENSIONS = /\.(mp3|wav|m4a|aac|ogg|oga|flac|opus|weba)$/i;

/** Returns an actionable error message for invalid media input, or null when acceptable. */
export function validateVideoToMp3File(file: MediaFileLike | null | undefined): string | null {
    if (!file) return "Choose a video or audio file first.";
    if (!Number.isFinite(file.size) || file.size <= 0) {
        return "This file is empty. Choose a media file with audio content.";
    }
    if (file.size > MAX_VIDEO_TO_MP3_BYTES) {
        return "This file exceeds the 2 GB browser memory limit. Choose a smaller video or trim it first.";
    }
    const type = file.type.toLowerCase();
    const isMedia =
        type.startsWith("video/") ||
        type.startsWith("audio/") ||
        VIDEO_EXTENSIONS.test(file.name) ||
        AUDIO_EXTENSIONS.test(file.name);
    if (!isMedia) {
        return "Unsupported file type. Choose a video or audio file (MP4, WebM, MOV, MKV, WAV, M4A, MP3, OGG, FLAC).";
    }
    return null;
}

/** Validate MP3 encoding options and optional trim bounds against decoded duration. */
export function validateVideoToMp3Options(
    partial: Partial<VideoToMp3Options> = {},
    durationSeconds?: number,
): VideoToMp3Options {
    const merged: VideoToMp3Options = { ...DEFAULT_VIDEO_TO_MP3_OPTIONS, ...partial };
    if (!MP3_BITRATES.includes(merged.bitrateKbps)) {
        throw new Error(`Unsupported bitrate "${String(merged.bitrateKbps)} kbps". Choose 64, 96, 128, 192, 256, or 320.`);
    }
    if (!MP3_CHANNELS_MODES.includes(merged.channelsMode)) {
        throw new Error(`Unsupported channel mode "${merged.channelsMode}". Choose auto, stereo, or mono.`);
    }
    if (!Number.isFinite(merged.trimStartSec) || merged.trimStartSec < 0) {
        throw new Error("Start time must be 0 seconds or greater.");
    }
    if (merged.trimEndSec !== null) {
        if (!Number.isFinite(merged.trimEndSec) || merged.trimEndSec <= 0) {
            throw new Error("End time must be greater than 0 seconds.");
        }
        if (merged.trimEndSec <= merged.trimStartSec) {
            throw new Error("End time must be strictly after the start time.");
        }
    }
    if (typeof durationSeconds === "number" && Number.isFinite(durationSeconds) && durationSeconds > 0) {
        if (merged.trimStartSec >= durationSeconds) {
            throw new Error(
                `Start time (${merged.trimStartSec.toFixed(1)}s) is past the track duration (${durationSeconds.toFixed(1)}s).`,
            );
        }
        if (merged.trimEndSec !== null && merged.trimEndSec > durationSeconds + 0.05) {
            throw new Error(
                `End time (${merged.trimEndSec.toFixed(1)}s) exceeds the track duration (${durationSeconds.toFixed(1)}s).`,
            );
        }
    }
    return {
        ...merged,
        normalize: Boolean(merged.normalize),
    };
}

/** Pick nearest standard MPEG-1 / MPEG-2 sample rate supported by LAME. */
export function closestMp3SampleRate(sampleRate: number): number {
    if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
        throw new Error("Audio track has an invalid sample rate.");
    }
    const rounded = Math.round(sampleRate);
    for (const candidate of STANDARD_MP3_SAMPLE_RATES) {
        if (candidate === rounded) return candidate;
    }
    let best: number = STANDARD_MP3_SAMPLE_RATES[STANDARD_MP3_SAMPLE_RATES.length - 1];
    let bestDiff = Math.abs(rounded - best);
    for (const candidate of STANDARD_MP3_SAMPLE_RATES) {
        const diff = Math.abs(rounded - candidate);
        if (diff < bestDiff) {
            bestDiff = diff;
            best = candidate;
        }
    }
    return best;
}

/** Build a clean .mp3 output filename derived from the input file name. */
export function buildMp3OutputFilename(inputName: string, bitrateKbps?: Mp3BitrateKbps): string {
    const clean = inputName.trim() || "audio-track";
    const withoutExt = clean.replace(/\.[^./\\]+$/, "").trim() || "audio-track";
    const sanitized = withoutExt.replace(/[<>:"/\\|?*\x00-\x1f]+/g, "-").trim() || "audio-track";
    if (clean.toLowerCase().endsWith(".mp3")) {
        return bitrateKbps ? `${sanitized}-${bitrateKbps}kbps.mp3` : `${sanitized}-converted.mp3`;
    }
    return `${sanitized}.mp3`;
}

function resampleFloatChannel(input: Float32Array, fromRate: number, toRate: number): Float32Array {
    if (fromRate === toRate || input.length === 0) return input;
    const targetLength = Math.max(1, Math.round((input.length * toRate) / fromRate));
    const out = new Float32Array(targetLength);
    const ratio = (input.length - 1) / Math.max(1, targetLength - 1);
    for (let i = 0; i < targetLength; i += 1) {
        const pos = i * ratio;
        const idx = Math.floor(pos);
        const frac = pos - idx;
        const nextIdx = Math.min(input.length - 1, idx + 1);
        out[i] = input[idx] * (1 - frac) + input[nextIdx] * frac;
    }
    return out;
}

function floatToInt16(samples: Float32Array, gain: number): ArrayBuffer {
    const buffer = new ArrayBuffer(samples.length * 2);
    const out = new Int16Array(buffer);
    for (let i = 0; i < samples.length; i += 1) {
        const scaled = samples[i] * gain;
        const clamped = scaled < -1 ? -1 : scaled > 1 ? 1 : scaled;
        out[i] = clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff);
    }
    return buffer;
}

/**
 * Mixes, trims, optionally normalizes & resamples decoded Float32 audio channels into
 * transferable Int16 PCM buffers ready for MP3 encoding.
 */
export function preparePcmForMp3(
    channelData: readonly Float32Array[],
    sampleRate: number,
    rawOptions: Partial<VideoToMp3Options> = {},
): PreparedPcmAudio {
    if (!channelData.length) {
        throw new Error("No audio channels found in the media file.");
    }
    if (!Number.isFinite(sampleRate) || sampleRate <= 0) {
        throw new Error("Invalid audio sample rate.");
    }

    const totalSourceFrames = channelData.reduce((max, ch) => Math.max(max, ch.length), 0);
    if (totalSourceFrames === 0) {
        throw new Error("The decoded audio track has zero samples.");
    }

    const totalDurationSec = totalSourceFrames / sampleRate;
    const options = validateVideoToMp3Options(rawOptions, totalDurationSec);

    const startFrame = Math.min(totalSourceFrames - 1, Math.floor(options.trimStartSec * sampleRate));
    const endFrame =
        options.trimEndSec === null
            ? totalSourceFrames
            : Math.min(totalSourceFrames, Math.max(startFrame + 1, Math.ceil(options.trimEndSec * sampleRate)));
    const sliceLength = endFrame - startFrame;
    if (sliceLength <= 0) {
        throw new Error("Selected trim range contains no audio samples.");
    }

    const outChannels: 1 | 2 =
        options.channelsMode === "mono" ? 1 : options.channelsMode === "stereo" ? 2 : channelData.length === 1 ? 1 : 2;

    let leftFloat: Float32Array;
    let rightFloat: Float32Array | null = null;

    if (outChannels === 1) {
        leftFloat = new Float32Array(sliceLength);
        const count = channelData.length;
        for (let i = 0; i < sliceLength; i += 1) {
            let sum = 0;
            for (let c = 0; c < count; c += 1) {
                sum += channelData[c][startFrame + i] ?? 0;
            }
            leftFloat[i] = sum / count;
        }
    } else if (channelData.length === 1) {
        leftFloat = channelData[0].slice(startFrame, endFrame);
        rightFloat = leftFloat.slice();
    } else if (channelData.length === 2) {
        leftFloat = channelData[0].slice(startFrame, endFrame);
        rightFloat = channelData[1].slice(startFrame, endFrame);
    } else {
        // Multi-channel mixdown (L + even channels on left, R + odd channels on right)
        leftFloat = new Float32Array(sliceLength);
        rightFloat = new Float32Array(sliceLength);
        let leftCount = 0;
        let rightCount = 0;
        for (let c = 0; c < channelData.length; c += 1) {
            if (c % 2 === 0) leftCount += 1;
            else rightCount += 1;
        }
        for (let i = 0; i < sliceLength; i += 1) {
            let lSum = 0;
            let rSum = 0;
            for (let c = 0; c < channelData.length; c += 1) {
                const s = channelData[c][startFrame + i] ?? 0;
                if (c % 2 === 0) lSum += s;
                else rSum += s;
            }
            leftFloat[i] = lSum / Math.max(1, leftCount);
            rightFloat[i] = rSum / Math.max(1, rightCount);
        }
    }

    const targetRate = closestMp3SampleRate(sampleRate);
    if (targetRate !== Math.round(sampleRate)) {
        leftFloat = resampleFloatChannel(leftFloat, sampleRate, targetRate);
        if (rightFloat) {
            rightFloat = resampleFloatChannel(rightFloat, sampleRate, targetRate);
        }
    }

    let gain = 1;
    if (options.normalize) {
        let peak = 0;
        for (let i = 0; i < leftFloat.length; i += 1) {
            const abs = Math.abs(leftFloat[i]);
            if (abs > peak) peak = abs;
        }
        if (rightFloat) {
            for (let i = 0; i < rightFloat.length; i += 1) {
                const abs = Math.abs(rightFloat[i]);
                if (abs > peak) peak = abs;
            }
        }
        if (peak > 1e-6) {
            // -1 dBFS target prevents inter-sample MP3 quantization clipping.
            gain = 0.89125 / peak;
        }
    }

    const leftBuffer = floatToInt16(leftFloat, gain);
    const rightBuffer = rightFloat ? floatToInt16(rightFloat, gain) : null;

    return {
        channels: outChannels,
        sampleRate: targetRate,
        frameCount: leftFloat.length,
        durationSeconds: leftFloat.length / targetRate,
        leftBuffer,
        rightBuffer,
    };
}

/** Decode uncompressed PCM WAV bytes into Float32 channels (used when Web Audio is absent). */
export function decodePcmWavToFloats(wavBytes: Uint8Array): { channels: Float32Array[]; sampleRate: number } | null {
    const info = parseWav(wavBytes);
    if (!info || info.audioFormat !== 1) return null;
    const bytesPerSample = info.bitsPerSample / 8;
    if (![8, 16, 24, 32].includes(info.bitsPerSample)) return null;
    const frameSize = info.channels * bytesPerSample;
    const frames = Math.floor(info.dataLength / frameSize);
    if (frames <= 0) return null;

    const view = new DataView(wavBytes.buffer, wavBytes.byteOffset, wavBytes.byteLength);
    const channels = Array.from({ length: info.channels }, () => new Float32Array(frames));

    for (let f = 0; f < frames; f += 1) {
        for (let c = 0; c < info.channels; c += 1) {
            const offset = info.dataOffset + f * frameSize + c * bytesPerSample;
            let sample = 0;
            if (info.bitsPerSample === 8) {
                sample = (view.getUint8(offset) - 128) / 128;
            } else if (info.bitsPerSample === 16) {
                sample = view.getInt16(offset, true) / 32768;
            } else if (info.bitsPerSample === 24) {
                const raw =
                    view.getUint8(offset) | (view.getUint8(offset + 1) << 8) | (view.getInt8(offset + 2) << 16);
                sample = raw / 8388608;
            } else {
                sample = view.getInt32(offset, true) / 2147483648;
            }
            channels[c][f] = sample;
        }
    }

    return { channels, sampleRate: info.sampleRate };
}

/**
 * Pure worker-safe MP3 encoder using lazy-loaded @breezystack/lamejs.
 * Processes 1152-sample MPEG blocks so cancellation & progress remain accurate.
 */
export async function encodePcmToMp3Job(
    job: Mp3EncodeJob,
    ctx: WorkerHandlerContext,
): Promise<Mp3EncodeResult> {
    ctx.throwIfAborted();
    if (!MP3_BITRATES.includes(job.bitrateKbps)) {
        throw new Error(`Unsupported MP3 bitrate: ${job.bitrateKbps} kbps.`);
    }
    if (job.frameCount <= 0 || job.leftBuffer.byteLength === 0) {
        throw new Error("No PCM audio samples provided for MP3 encoding.");
    }

    ctx.reportProgress(0.02, "Loading MP3 encoder...", "Loading");
    const { Mp3Encoder } = await import("@breezystack/lamejs");
    ctx.throwIfAborted();

    const left = new Int16Array(job.leftBuffer);
    const right = job.channels === 2 && job.rightBuffer ? new Int16Array(job.rightBuffer) : undefined;
    const sampleCount = left.length;
    const sampleRate = closestMp3SampleRate(job.sampleRate);

    const encoder = new Mp3Encoder(job.channels, sampleRate, job.bitrateKbps);
    // 1152 samples per MPEG-1 Layer III frame * 16 frames (~0.4s per progress checkpoint)
    const blockSize = 1152 * 16;
    const mp3Chunks: Uint8Array[] = [];
    let totalBytes = 0;

    for (let offset = 0; offset < sampleCount; offset += blockSize) {
        ctx.throwIfAborted();
        const end = Math.min(sampleCount, offset + blockSize);
        const leftSlice = left.subarray(offset, end);
        const encoded =
            right !== undefined
                ? encoder.encodeBuffer(leftSlice, right.subarray(offset, end))
                : encoder.encodeBuffer(leftSlice);
        if (encoded.length > 0) {
            mp3Chunks.push(encoded);
            totalBytes += encoded.length;
        }
        const ratio = Math.min(0.95, 0.05 + (end / sampleCount) * 0.9);
        ctx.reportProgress(ratio, `Encoding MP3 at ${job.bitrateKbps} kbps...`, "Encoding");
    }

    ctx.throwIfAborted();
    const tail = encoder.flush();
    if (tail.length > 0) {
        mp3Chunks.push(tail);
        totalBytes += tail.length;
    }

    if (totalBytes === 0) {
        throw new Error("MP3 encoder produced no output bytes.");
    }

    const outBuffer = new ArrayBuffer(totalBytes);
    const out = new Uint8Array(outBuffer);
    let cursor = 0;
    for (const chunk of mp3Chunks) {
        out.set(chunk, cursor);
        cursor += chunk.length;
    }

    ctx.reportProgress(1, "MP3 encoding complete.", "Done");

    return {
        mp3Buffer: outBuffer,
        channels: job.channels,
        sampleRate,
        bitrateKbps: job.bitrateKbps,
        durationSeconds: sampleCount / sampleRate,
        byteLength: totalBytes,
    };
}

/** Parse catalog-ops fields into validated VideoToMp3Options. */
export function parseVideoToMp3OptionsFromFields(fields: Record<string, string>): VideoToMp3Options {
    const partial: Partial<VideoToMp3Options> = {};
    if (fields.bitrateKbps) partial.bitrateKbps = Number(fields.bitrateKbps) as Mp3BitrateKbps;
    else if (fields.bitrate) partial.bitrateKbps = Number(fields.bitrate) as Mp3BitrateKbps;
    if (fields.channelsMode && MP3_CHANNELS_MODES.includes(fields.channelsMode as Mp3ChannelsMode)) {
        partial.channelsMode = fields.channelsMode as Mp3ChannelsMode;
    }
    if (fields.normalize !== undefined) {
        partial.normalize = fields.normalize === "true" || fields.normalize === "1";
    }
    if (fields.trimStartSec) partial.trimStartSec = Number(fields.trimStartSec);
    if (fields.trimEndSec) partial.trimEndSec = Number(fields.trimEndSec);
    return validateVideoToMp3Options(partial);
}
