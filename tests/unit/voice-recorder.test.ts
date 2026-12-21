import { describe, expect, it } from "vitest";
import {
    downsampleWaveform,
    encodePcmWav,
    voiceRecordingFilename,
} from "@/lib/voice-recorder";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { isThinCatalogPath } from "@/lib/catalog";

describe("voice-recorder helpers", () => {
    it("encodes valid 16-bit PCM RIFF/WAVE headers and stereo interleaved samples", () => {
        const left = new Float32Array([0, 0.5, -0.5, 1.5]);
        const right = new Float32Array([0, -0.5, 0.5, -1.5]);
        const wav = encodePcmWav([left, right], 44100);

        expect(wav.byteLength).toBe(44 + 4 * 2 * 2);
        const text = (start: number, len: number) =>
            String.fromCharCode(...wav.slice(start, start + len));
        expect(text(0, 4)).toBe("RIFF");
        expect(text(8, 4)).toBe("WAVE");
        expect(text(12, 4)).toBe("fmt ");
        expect(text(36, 4)).toBe("data");

        const view = new DataView(wav.buffer);
        expect(view.getUint16(22, true)).toBe(2);
        expect(view.getUint32(24, true)).toBe(44100);
        expect(view.getUint32(40, true)).toBe(16);
        expect(view.getInt16(44 + 12, true)).toBe(32767);
        expect(view.getInt16(44 + 14, true)).toBe(-32768);
    });

    it("rejects empty channels, mismatched channel lengths, and invalid sample rates", () => {
        expect(() => encodePcmWav([], 44100)).toThrow(/no samples/);
        expect(() => encodePcmWav([new Float32Array(0)], 44100)).toThrow(/no samples/);
        expect(() =>
            encodePcmWav([new Float32Array(4), new Float32Array(2)], 44100),
        ).toThrow(/same sample length/);
        expect(() => encodePcmWav([new Float32Array(4)], 0)).toThrow(/positive number/);
    });

    it("downsamples waveform peaks and builds accurate recording filenames", () => {
        expect(downsampleWaveform([], 8)).toEqual([0, 0, 0, 0, 0, 0, 0, 0]);
        const bars = downsampleWaveform([0, 0.8, 0.1, -0.4, 0.2, 0.3], 3);
        expect(bars).toEqual([0.8, 0.4, 0.3]);

        const stamp = new Date("2026-12-21T10:20:30Z");
        expect(voiceRecordingFilename("wav", "audio/webm", stamp)).toBe(
            "voice-recording-20261221-102030.wav",
        );
        expect(voiceRecordingFilename("native", "audio/ogg;codecs=opus", stamp)).toBe(
            "voice-recording-20261221-102030.ogg",
        );

        expect(IMPLEMENTED_CATALOG_SLUGS.has("voice-recorder")).toBe(true);
        expect(isThinCatalogPath("/voice-recorder")).toBe(false);
    });
});
