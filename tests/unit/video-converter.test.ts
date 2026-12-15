import { describe, expect, it } from "vitest";
import {
    MAX_INPUT_BYTES,
    OUTPUT_FORMATS,
    availableOutputFormats,
    encodeWav,
    estimateVideoBitrate,
    mediaKindOf,
    outputFileName,
    pickRecordingMimeType,
    progressFraction,
    scaleToMaxDimension,
    validateMediaInput,
} from "@/lib/video-converter";

const file = (overrides: Partial<{ name: string; type: string; size: number }> = {}) => ({
    name: "clip.mp4",
    type: "video/mp4",
    size: 1024,
    ...overrides,
});

describe("validateMediaInput", () => {
    it("requires a file", () => {
        expect(validateMediaInput(null)).toMatch(/choose a video or audio file/i);
        expect(validateMediaInput(undefined)).toMatch(/choose a video or audio file/i);
    });

    it("rejects empty and oversized files", () => {
        expect(validateMediaInput(file({ size: 0 }))).toMatch(/empty/i);
        expect(validateMediaInput(file({ size: MAX_INPUT_BYTES + 1 }))).toMatch(/2 GB limit/i);
        expect(validateMediaInput(file({ size: Number.NaN }))).toMatch(/empty/i);
    });

    it("accepts audio and video by MIME type or extension", () => {
        expect(validateMediaInput(file())).toBeNull();
        expect(validateMediaInput(file({ name: "voice.wav", type: "audio/wav" }))).toBeNull();
        expect(validateMediaInput(file({ name: "take.mov", type: "" }))).toBeNull();
        expect(validateMediaInput(file({ name: "track.mp3", type: "" }))).toBeNull();
    });

    it("rejects unrelated files with an actionable message", () => {
        expect(validateMediaInput(file({ name: "notes.txt", type: "text/plain" }))).toMatch(
            /video or audio file/i,
        );
        expect(validateMediaInput(file({ name: "photo.png", type: "image/png" }))).toMatch(
            /video or audio file/i,
        );
    });
});

describe("mediaKindOf", () => {
    it("classifies by MIME type first and extension second", () => {
        expect(mediaKindOf(file())).toBe("video");
        expect(mediaKindOf(file({ name: "sound", type: "audio/ogg" }))).toBe("audio");
        expect(mediaKindOf(file({ name: "clip.webm", type: "" }))).toBe("video");
        expect(mediaKindOf(file({ name: "clip.flac", type: "" }))).toBe("audio");
        expect(mediaKindOf(file({ name: "readme.md", type: "text/markdown" }))).toBeNull();
    });
});

describe("pickRecordingMimeType", () => {
    it("returns the first supported candidate", () => {
        expect(pickRecordingMimeType(["a", "b", "c"], (mime) => mime === "b")).toBe("b");
        expect(pickRecordingMimeType(["a"], () => true)).toBe("a");
    });

    it("returns null when nothing is supported", () => {
        expect(pickRecordingMimeType(["a", "b"], () => false)).toBeNull();
        expect(pickRecordingMimeType([], () => true)).toBeNull();
    });
});

describe("availableOutputFormats", () => {
    it("always offers WAV and only recordable video formats", () => {
        const none = availableOutputFormats(() => false);
        expect(none.map((format) => format.id)).toEqual(["wav"]);

        const webm = availableOutputFormats((mime) => mime.startsWith("video/webm"));
        expect(webm.map((format) => format.id)).toEqual(["webm", "wav"]);

        const everything = availableOutputFormats(() => true);
        expect(everything.map((format) => format.id)).toEqual(
            OUTPUT_FORMATS.map((format) => format.id),
        );
    });
});

describe("outputFileName", () => {
    it("swaps the extension", () => {
        expect(outputFileName("clip.mp4", "webm")).toBe("clip.webm");
        expect(outputFileName("my.take.mov", "wav")).toBe("my.take.wav");
        expect(outputFileName("noext", "wav")).toBe("noext.wav");
    });

    it("avoids overwriting the input when the extension matches", () => {
        expect(outputFileName("clip.webm", "webm")).toBe("clip-converted.webm");
        expect(outputFileName("CLIP.WAV", ".wav")).toBe("CLIP-converted.wav");
    });

    it("falls back to a media name", () => {
        expect(outputFileName("", "wav")).toBe("media.wav");
        expect(outputFileName("   ", "webm")).toBe("media.webm");
    });
});

describe("scaleToMaxDimension", () => {
    it("returns zero for invalid frames", () => {
        expect(scaleToMaxDimension(0, 100, 720)).toEqual({ width: 0, height: 0 });
        expect(scaleToMaxDimension(Number.NaN, 100, 720)).toEqual({ width: 0, height: 0 });
    });

    it("keeps original frames (rounded to even) without a limit", () => {
        expect(scaleToMaxDimension(1921, 1081, null)).toEqual({ width: 1920, height: 1080 });
        expect(scaleToMaxDimension(640, 360, 0)).toEqual({ width: 640, height: 360 });
    });

    it("fits the longest side and never upscales", () => {
        expect(scaleToMaxDimension(1920, 1080, 1280)).toEqual({ width: 1280, height: 720 });
        expect(scaleToMaxDimension(1080, 1920, 1280)).toEqual({ width: 720, height: 1280 });
        expect(scaleToMaxDimension(320, 240, 1280)).toEqual({ width: 320, height: 240 });
    });

    it("always produces even dimensions within the limit", () => {
        const scaled = scaleToMaxDimension(1919, 1079, 721);
        expect(scaled.width % 2).toBe(0);
        expect(scaled.height % 2).toBe(0);
        expect(Math.max(scaled.width, scaled.height)).toBeLessThanOrEqual(721);
    });
});

describe("estimateVideoBitrate", () => {
    it("orders quality presets and clamps to a sane range", () => {
        const low = estimateVideoBitrate(1920, 1080, 30, "small");
        const medium = estimateVideoBitrate(1920, 1080, 30, "balanced");
        const high = estimateVideoBitrate(1920, 1080, 30, "high");
        expect(low).toBeLessThan(medium);
        expect(medium).toBeLessThan(high);
        expect(estimateVideoBitrate(16, 16, 1, "small")).toBe(1_000_000);
        expect(estimateVideoBitrate(7680, 4320, 120, "high")).toBe(40_000_000);
    });
});

describe("progressFraction", () => {
    it("clamps and guards bogus durations", () => {
        expect(progressFraction(5, 10)).toBe(0.5);
        expect(progressFraction(-1, 10)).toBe(0);
        expect(progressFraction(20, 10)).toBe(1);
        expect(progressFraction(5, 0)).toBe(0);
        expect(progressFraction(Number.NaN, 10)).toBe(0);
        expect(progressFraction(5, Number.POSITIVE_INFINITY)).toBe(0);
    });
});

describe("encodeWav", () => {
    const ascii = (view: DataView, offset: number, length: number) =>
        Array.from({ length }, (_, index) => String.fromCharCode(view.getUint8(offset + index))).join("");

    it("writes a canonical PCM header for mono audio", () => {
        const samples = new Float32Array([0, 0.5, -0.5, 1, -1]);
        const wav = encodeWav([samples], 8000);
        const view = new DataView(wav.buffer);

        expect(ascii(view, 0, 4)).toBe("RIFF");
        expect(ascii(view, 8, 4)).toBe("WAVE");
        expect(ascii(view, 12, 4)).toBe("fmt ");
        expect(ascii(view, 36, 4)).toBe("data");
        expect(view.getUint32(16, true)).toBe(16);
        expect(view.getUint16(20, true)).toBe(1);
        expect(view.getUint16(22, true)).toBe(1);
        expect(view.getUint32(24, true)).toBe(8000);
        expect(view.getUint32(28, true)).toBe(16000);
        expect(view.getUint16(32, true)).toBe(2);
        expect(view.getUint16(34, true)).toBe(16);
        expect(view.getUint32(40, true)).toBe(samples.length * 2);
        expect(view.getUint32(4, true)).toBe(36 + samples.length * 2);
        expect(wav.byteLength).toBe(44 + samples.length * 2);

        expect(view.getInt16(44, true)).toBe(0);
        expect(view.getInt16(46, true)).toBe(Math.trunc(0.5 * 0x7fff));
        expect(view.getInt16(48, true)).toBe(Math.trunc(-0.5 * 0x8000));
        expect(view.getInt16(50, true)).toBe(0x7fff);
        expect(view.getInt16(52, true)).toBe(-0x8000);
    });

    it("clamps out-of-range samples and interleaves stereo frames", () => {
        const left = new Float32Array([2, -2]);
        const right = new Float32Array([0.25, -0.25]);
        const wav = encodeWav([left, right], 44100);
        const view = new DataView(wav.buffer);

        expect(view.getUint16(22, true)).toBe(2);
        expect(view.getUint32(28, true)).toBe(44100 * 4);
        expect(view.getUint16(32, true)).toBe(4);
        expect(view.getUint32(40, true)).toBe(8);
        expect(view.getInt16(44, true)).toBe(0x7fff);
        expect(view.getInt16(46, true)).toBe(Math.trunc(0.25 * 0x7fff));
        expect(view.getInt16(48, true)).toBe(-0x8000);
        expect(view.getInt16(50, true)).toBe(Math.trunc(-0.25 * 0x8000));
    });

    it("pads shorter channels with silence", () => {
        const wav = encodeWav([new Float32Array([1]), new Float32Array(3)], 8000);
        const view = new DataView(wav.buffer);
        expect(view.getUint32(40, true)).toBe(12);
        expect(view.getInt16(46, true)).toBe(0);
        expect(view.getInt16(50, true)).toBe(0);
    });

    it("rejects empty or invalid input", () => {
        expect(() => encodeWav([], 8000)).toThrow(/no audio channels/i);
        expect(() => encodeWav([new Float32Array(1)], 0)).toThrow(/sample rate/i);
        expect(() => encodeWav([new Float32Array(1)], Number.NaN)).toThrow(/sample rate/i);
    });
});
