import { describe, expect, it } from "vitest";
import { buildId3, buildOggOpus, joinClips, mixClips, readId3, renderSpectrogram, renderWaveform, spectrum } from "@/lib/audio/files";
import { processAudio, type AudioData } from "@/lib/audio/dsp";
import { pitchShift, timeStretch } from "@/lib/audio/stretch";

const sr = 8000;
const tone = (hz: number, sec: number, amp = 0.5): AudioData => ({ sampleRate: sr, channels: [Float32Array.from({ length: Math.round(sr * sec) }, (_, i) => amp * Math.sin((2 * Math.PI * hz * i) / sr))] });
const crossings = (ch: Float32Array) => {
    let n = 0;
    for (let i = 1; i < ch.length; i++) if (ch[i - 1] < 0 && ch[i] >= 0) n++;
    return n;
};

describe("time stretch and pitch", () => {
    it("changes length but keeps pitch", () => {
        const a = tone(200, 1);
        const fast = timeStretch(a, 2);
        expect(fast.channels[0].length).toBe(4000);
        expect(crossings(fast.channels[0]) / 0.5).toBeGreaterThan(180);
        expect(crossings(fast.channels[0]) / 0.5).toBeLessThan(220);
        expect(processAudio(a, "tempo", { tempo: 50 }).channels[0].length).toBe(16000);
        expect(() => timeStretch(a, 10)).toThrow();
    });
    it("changes pitch but keeps length", () => {
        const up = pitchShift(tone(200, 1), 12);
        expect(up.channels[0].length).toBe(8000);
        const hz = crossings(up.channels[0].subarray(400, 7600)) / 0.9;
        expect(hz).toBeGreaterThan(360);
        expect(hz).toBeLessThan(440);
        expect(() => pitchShift(tone(200, 0.1), 30)).toThrow();
    });
});

describe("join and mix", () => {
    it("joins with gaps and crossfades", () => {
        const a = tone(100, 0.5), b = tone(300, 0.25);
        expect(joinClips([a, b]).channels[0].length).toBe(6000);
        expect(joinClips([a, b], 0.5).channels[0].length).toBe(10000);
        expect(joinClips([a, b], 0, 0.1).channels[0].length).toBe(5200);
        expect(() => joinClips([a, { ...b, sampleRate: 44100 }])).toThrow();
    });
    it("mixes and normalises", () => {
        const m = mixClips([tone(100, 0.5, 0.9), tone(100, 0.25, 0.9)]);
        expect(m.channels[0].length).toBe(4000);
        expect(Math.max(...m.channels[0].map(Math.abs))).toBeCloseTo(10 ** (-1 / 20), 3);
        expect(() => mixClips([tone(1, 1)])).toThrow();
    });
});

describe("images", () => {
    it("draws a waveform and a spectrogram", () => {
        const w = renderWaveform(tone(100, 0.5), { width: 200, height: 50, color: "#ff0000", background: "#000000" });
        expect([w.width, w.height]).toEqual([200, 50]);
        expect(Array.from(w.pixels.slice((25 * 200) * 4, (25 * 200) * 4 + 4))).toEqual([255, 0, 0, 255]);
        const s = renderSpectrogram(tone(1000, 0.5), { width: 20, height: 40, fftSize: 256 });
        expect(s.pixels.length).toBe(20 * 40 * 4);
    });
    it("finds the tone's FFT bin", () => {
        const spec = spectrum(tone(1000, 0.2).channels[0], 0, 512);
        const peak = spec.indexOf(Math.max(...spec));
        expect(peak).toBe(Math.round((1000 / sr) * 512));
    });
});

describe("containers and tags", () => {
    it("writes Ogg Opus pages", () => {
        const ogg = buildOggOpus([new Uint8Array([1, 2, 3]), new Uint8Array(300)], 2, 44100);
        expect(new TextDecoder().decode(ogg.subarray(0, 4))).toBe("OggS");
        expect(new TextDecoder().decode(ogg.subarray(28, 36))).toBe("OpusHead");
        expect(ogg[28 + 9]).toBe(2);
        const pages = [...new TextDecoder("latin1").decode(ogg).matchAll(/OggS/g)].length;
        expect(pages).toBe(3);
    });
    it("round-trips ID3 tags", () => {
        const tag = buildId3({ title: "Café Song", artist: "Ann", year: "2024", comment: "nice" }, { mime: "image/png", bytes: new Uint8Array([9, 9]) });
        const file = new Uint8Array([...tag, 0xff, 0xfb, 0x90, 0x00]);
        const read = readId3(file);
        expect(read.tags).toEqual({ title: "Café Song", artist: "Ann", year: "2024", comment: "nice" });
        expect(read.hasCover).toBe(true);
        expect(read.size).toBe(tag.length);
        expect(readId3(new Uint8Array([0xff, 0xfb])).size).toBe(0);
    });
});
