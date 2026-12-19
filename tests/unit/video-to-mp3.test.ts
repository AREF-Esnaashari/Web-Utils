import { describe, expect, it, vi } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { encodeWav } from "@/lib/video-converter";
import { runCatalogTool } from "@/lib/catalog/ops";
import { runOnMainThread, WorkerCancelledError } from "@/lib/workers/tool-worker";
import {
    MAX_VIDEO_TO_MP3_BYTES,
    buildMp3OutputFilename,
    closestMp3SampleRate,
    decodePcmWavToFloats,
    encodePcmToMp3Job,
    parseVideoToMp3OptionsFromFields,
    preparePcmForMp3,
    validateVideoToMp3File,
    validateVideoToMp3Options,
} from "@/lib/video-to-mp3";

function sineWave(freqHz: number, sampleRate: number, seconds: number, amplitude = 0.4): Float32Array {
    const frames = Math.round(sampleRate * seconds);
    const out = new Float32Array(frames);
    for (let i = 0; i < frames; i += 1) {
        out[i] = amplitude * Math.sin((2 * Math.PI * freqHz * i) / sampleRate);
    }
    return out;
}

function hasValidMp3SyncHeader(bytes: Uint8Array): boolean {
    for (let i = 0; i + 1 < bytes.length; i += 1) {
        if (bytes[i] === 0xff && (bytes[i + 1] & 0xe0) === 0xe0) {
            return true;
        }
    }
    return false;
}

describe("video-to-mp3 validation & naming", () => {
    it("validates media file presence, size limits, and extensions/MIME types", () => {
        expect(validateVideoToMp3File(null)).toMatch(/Choose a video/i);
        expect(validateVideoToMp3File({ name: "empty.mp4", type: "video/mp4", size: 0 })).toMatch(/empty/i);
        expect(
            validateVideoToMp3File({ name: "huge.mp4", type: "video/mp4", size: MAX_VIDEO_TO_MP3_BYTES + 1 }),
        ).toMatch(/2 GB/i);
        expect(validateVideoToMp3File({ name: "notes.txt", type: "text/plain", size: 100 })).toMatch(
            /Unsupported file type/i,
        );

        expect(validateVideoToMp3File({ name: "clip.mp4", type: "video/mp4", size: 1024 })).toBeNull();
        expect(validateVideoToMp3File({ name: "movie.mkv", type: "", size: 1024 })).toBeNull();
        expect(validateVideoToMp3File({ name: "voice.m4a", type: "", size: 1024 })).toBeNull();
    });

    it("validates options and trim ranges against duration", () => {
        expect(validateVideoToMp3Options({ bitrateKbps: 320, channelsMode: "mono", trimStartSec: 1, trimEndSec: 3 }, 5)).toEqual({
            bitrateKbps: 320,
            channelsMode: "mono",
            normalize: false,
            trimStartSec: 1,
            trimEndSec: 3,
        });

        expect(() => validateVideoToMp3Options({ bitrateKbps: 999 as never })).toThrow(/Unsupported bitrate/);
        expect(() => validateVideoToMp3Options({ channelsMode: "quad" as never })).toThrow(/Unsupported channel/);
        expect(() => validateVideoToMp3Options({ trimStartSec: -1 })).toThrow(/0 seconds/);
        expect(() => validateVideoToMp3Options({ trimStartSec: 4, trimEndSec: 2 })).toThrow(/strictly after/);
        expect(() => validateVideoToMp3Options({ trimStartSec: 6 }, 5)).toThrow(/past the track duration/);
        expect(() => validateVideoToMp3Options({ trimEndSec: 8 }, 5)).toThrow(/exceeds the track duration/);
    });

    it("builds safe .mp3 filenames and maps sample rates cleanly", () => {
        expect(buildMp3OutputFilename("holiday.mp4")).toBe("holiday.mp3");
        expect(buildMp3OutputFilename("podcast.mp3", 128)).toBe("podcast-128kbps.mp3");
        expect(buildMp3OutputFilename("a:b/c.mov")).toBe("a-b-c.mp3");

        expect(closestMp3SampleRate(44100)).toBe(44100);
        expect(closestMp3SampleRate(48000)).toBe(48000);
        expect(closestMp3SampleRate(96000)).toBe(48000);
        expect(closestMp3SampleRate(15900)).toBe(16000);
        expect(() => closestMp3SampleRate(0)).toThrow(/invalid sample rate/i);
    });

    it("parses catalog fields safely", () => {
        expect(
            parseVideoToMp3OptionsFromFields({
                bitrateKbps: "256",
                channelsMode: "mono",
                normalize: "true",
                trimStartSec: "1",
                trimEndSec: "4",
            }),
        ).toEqual({
            bitrateKbps: 256,
            channelsMode: "mono",
            normalize: true,
            trimStartSec: 1,
            trimEndSec: 4,
        });
    });
});

describe("video-to-mp3 PCM preparation & real MP3 encoding", () => {
    it("trims, mixes down channels, resamples, and normalizes PCM", () => {
        const left = sineWave(440, 44100, 1.0, 0.25);
        const right = sineWave(660, 44100, 1.0, 0.25);

        const monoTrimmed = preparePcmForMp3([left, right], 44100, {
            channelsMode: "mono",
            trimStartSec: 0.25,
            trimEndSec: 0.75,
            normalize: true,
        });
        expect(monoTrimmed.channels).toBe(1);
        expect(monoTrimmed.sampleRate).toBe(44100);
        expect(monoTrimmed.frameCount).toBe(22050);
        expect(monoTrimmed.rightBuffer).toBeNull();
        const monoInt16 = new Int16Array(monoTrimmed.leftBuffer);
        const maxAbs = monoInt16.reduce((m, s) => Math.max(m, Math.abs(s)), 0);
        // Peak-normalized to -1 dBFS (~29200 in 16-bit signed range)
        expect(maxAbs).toBeGreaterThan(25000);
        expect(maxAbs).toBeLessThanOrEqual(32767);

        // Resamples non-standard 96000 Hz down to 48000 Hz
        const resampled = preparePcmForMp3([sineWave(440, 96000, 0.2, 0.5)], 96000, {
            channelsMode: "stereo",
        });
        expect(resampled.channels).toBe(2);
        expect(resampled.sampleRate).toBe(48000);
        expect(resampled.rightBuffer).not.toBeNull();
    });

    it("encodes valid MPEG Layer-3 frames with progress reporting and honors abort signals", async () => {
        const left = sineWave(440, 44100, 0.5, 0.5);
        const right = sineWave(554.37, 44100, 0.5, 0.5);
        const pcm = preparePcmForMp3([left, right], 44100, { bitrateKbps: 192 });

        const onProgress = vi.fn();
        const result = await runOnMainThread(
            encodePcmToMp3Job,
            {
                channels: pcm.channels,
                sampleRate: pcm.sampleRate,
                bitrateKbps: 192,
                frameCount: pcm.frameCount,
                leftBuffer: pcm.leftBuffer,
                rightBuffer: pcm.rightBuffer,
            },
            { onProgress },
        );

        const bytes = new Uint8Array(result.mp3Buffer);
        expect(bytes.byteLength).toBeGreaterThan(1000);
        expect(hasValidMp3SyncHeader(bytes)).toBe(true);
        expect(result.bitrateKbps).toBe(192);
        expect(result.channels).toBe(2);
        expect(result.sampleRate).toBe(44100);
        expect(onProgress).toHaveBeenCalled();

        // Cancellation
        const controller = new AbortController();
        controller.abort();
        const abortedPcm = preparePcmForMp3([left], 44100);
        await expect(
            runOnMainThread(
                encodePcmToMp3Job,
                {
                    channels: abortedPcm.channels,
                    sampleRate: abortedPcm.sampleRate,
                    bitrateKbps: 128,
                    frameCount: abortedPcm.frameCount,
                    leftBuffer: abortedPcm.leftBuffer,
                    rightBuffer: abortedPcm.rightBuffer,
                },
                { signal: controller.signal },
            ),
        ).rejects.toBeInstanceOf(WorkerCancelledError);
    });

    it("decodes PCM WAV cleanly and executes video-to-mp3 via runCatalogTool", async () => {
        const wavBytes = encodeWav([sineWave(440, 44100, 0.3, 0.4)], 44100);
        const decoded = decodePcmWavToFloats(wavBytes);
        expect(decoded?.sampleRate).toBe(44100);
        expect(decoded?.channels.length).toBe(1);

        const wavFile = new File([wavBytes as BlobPart], "sample.wav", { type: "audio/wav" });
        const result = await runCatalogTool("video-to-mp3", {
            files: [wavFile],
            text: "",
            fields: { bitrateKbps: "128" },
        });
        expect(result.files?.length).toBe(1);
        expect(result.files![0].name).toBe("sample.mp3");
        expect(result.files![0].mime).toBe("audio/mpeg");
        expect(hasValidMp3SyncHeader(result.files![0].bytes)).toBe(true);

        const badFile = new File([new Uint8Array(0)], "empty.mp4", { type: "video/mp4" });
        await expect(
            runCatalogTool("video-to-mp3", { files: [badFile], text: "", fields: {} }),
        ).rejects.toThrow(/empty/i);
    });

    it("registers video-to-mp3 as a shipped non-thin catalog route", () => {
        expect(IMPLEMENTED_CATALOG_SLUGS.has("video-to-mp3")).toBe(true);
        expect(isThinCatalogPath("/video-to-mp3")).toBe(false);
    });
});
