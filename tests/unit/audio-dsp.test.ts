import { describe, expect, it } from "vitest";
import {
    biquad,
    bpmReport,
    changeSpeed,
    detectBpm,
    fade,
    gain,
    inspectAudio,
    integratedLufs,
    loudnessReport,
    normalize,
    peak,
    processAudio,
    removeSilence,
    removeVocals,
    reverse,
    softClip,
    synthesize,
    trim,
    type AudioData,
} from "@/lib/audio/dsp";

const SR = 8000;
const sine = (f: number, sec: number, amp = 0.5, sr = SR) => Float32Array.from({ length: Math.round(sr * sec) }, (_, i) => Math.sin((2 * Math.PI * f * i) / sr) * amp);
const mono = (ch: Float32Array, sr = SR): AudioData => ({ sampleRate: sr, channels: [ch] });

describe("audio edits", () => {
    it("reverses, trims and fades", () => {
        const a = mono(Float32Array.from([0.1, 0.2, 0.3]));
        expect(Array.from(reverse(a).channels[0])).toEqual([0.3, 0.2, 0.1].map(Math.fround));
        const long = mono(sine(100, 2));
        expect(trim(long, 0.5, 1.5).channels[0].length).toBe(SR);
        expect(() => trim(long, 1.5, 1)).toThrow(/must be after the start/);
        const faded = fade(mono(new Float32Array(SR).fill(1)), 0.25, 0.25);
        expect(faded.channels[0][0]).toBe(0);
        expect(faded.channels[0][SR / 4]).toBe(1);
        expect(faded.channels[0][SR - 1]).toBe(0);
    });
    it("normalizes peaks and applies gain with soft limiting", () => {
        expect(peak(normalize(mono(sine(100, 1, 0.25)), 0))).toBeCloseTo(1, 4);
        expect(() => normalize(mono(new Float32Array(10)), -1)).toThrow(/silent/);
        expect(peak(gain(mono(sine(100, 1, 0.9)), 12))).toBeLessThanOrEqual(1);
        expect(softClip(0.5)).toBe(0.5);
        expect(softClip(5)).toBeLessThanOrEqual(1);
    });
    it("removes silence and changes speed", () => {
        const withGap = new Float32Array(SR * 3);
        withGap.set(sine(200, 1), 0);
        withGap.set(sine(200, 1), SR * 2);
        const out = removeSilence(mono(withGap), -40, 0.5, 0.1);
        expect(out.channels[0].length).toBeLessThan(SR * 2.4);
        expect(out.channels[0].length).toBeGreaterThan(SR * 1.9);
        expect(changeSpeed(mono(sine(100, 2)), 2).channels[0].length).toBe(SR);
        expect(() => changeSpeed(mono(sine(100, 1)), 10)).toThrow(/between/);
    });
});

describe("audio effects", () => {
    it("filters with biquads", () => {
        const highTone = sine(3000, 1, 0.5);
        const lp = biquad(highTone, SR, "lowpass", 300);
        expect(peak(mono(lp.slice(SR / 2)))).toBeLessThan(0.05);
        const lowTone = sine(100, 1, 0.5);
        expect(peak(mono(biquad(lowTone, SR, "lowpass", 1000).slice(SR / 2)))).toBeGreaterThan(0.45);
    });
    it("removes centre vocals and needs stereo", () => {
        const centre = sine(440, 1);
        const out = removeVocals({ sampleRate: SR, channels: [centre, centre.slice()] }, false);
        expect(peak(out)).toBeLessThan(1e-6);
        expect(() => removeVocals(mono(centre), true)).toThrow(/stereo/);
    });
    it("runs every processing op", () => {
        const stereo: AudioData = { sampleRate: SR, channels: [sine(220, 1), sine(330, 1)] };
        for (const op of ["reverse", "normalize", "gain", "fade", "trim", "speed", "slowed-reverb", "nightcore", "8d", "eq", "vocals", "voice"]) {
            const out = processAudio(stereo, op, {});
            expect(out.channels[0].length).toBeGreaterThan(0);
        }
        expect(processAudio(stereo, "8d", {}).channels).toHaveLength(2);
        expect(processAudio(stereo, "slowed-reverb", { rate: 0.85, mix: 50 }).channels[0].length).toBeGreaterThan(SR / 0.85);
        expect(() => processAudio(stereo, "nope", {})).toThrow(/Unknown audio operation/);
    });
});

describe("audio analysis", () => {
    it("measures loudness close to the BS.1770 reference", () => {
        const sr = 48000;
        // A 1 kHz sine at -20 dBFS peak reads -23 LUFS on one channel and -20 LUFS on two identical channels.
        const tone = sine(1000, 5, 0.1, sr);
        const lufs = integratedLufs({ sampleRate: sr, channels: [tone, tone.slice()] });
        expect(lufs).toBeGreaterThan(-20.6);
        expect(lufs).toBeLessThan(-19.4);
        expect(loudnessReport({ sampleRate: sr, channels: [tone] })).toMatch(/Integrated loudness: -\d+\.\d LUFS/);
        expect(inspectAudio({ sampleRate: sr, channels: [tone] })).toMatch(/Channels: mono/);
    });
    it("detects the tempo of a click track", () => {
        const click = synthesize("metronome", { bpm: 120, beats: 4, bars: 8, accent: false, volume: 100 });
        const { bpm } = detectBpm(click);
        expect(Math.abs(bpm - 120)).toBeLessThan(2);
        expect(bpmReport(click)).toMatch(/Tempo: 1(19|20|21)/);
    });
});

describe("synthesis", () => {
    it("generates tones, noise and binaural beats", () => {
        const tone = synthesize("tone", { frequency: 440, duration: 1, volume: 50 });
        expect(tone.channels[0].length).toBe(44100);
        expect(peak(tone)).toBeCloseTo(0.5, 2);
        expect(() => synthesize("tone", { frequency: 50000 })).toThrow(/Frequency/);
        expect(synthesize("noise", { color: "pink", duration: 1 }).channels).toHaveLength(2);
        const bin = synthesize("binaural", { base: 200, beat: 10, duration: 1 });
        expect(bin.channels).toHaveLength(2);
        expect(Array.from(bin.channels[0].slice(30000, 30010))).not.toEqual(Array.from(bin.channels[1].slice(30000, 30010)));
    });
    it("generates sweeps, DTMF, metronome and speaker tests", () => {
        expect(synthesize("sweep", { from: 20, to: 2000, duration: 2 }).channels[0].length).toBe(88200);
        expect(synthesize("dtmf", { digits: "12", toneMs: 100, gapMs: 50 }).channels[0].length).toBe(Math.round(44100 * 0.15) * 2);
        expect(() => synthesize("dtmf", { digits: "12X" })).toThrow(/not a DTMF key/);
        expect(synthesize("metronome", { bpm: 60, beats: 4, bars: 1 }).channels[0].length).toBe(44100 * 4);
        const sp = synthesize("speaker", { order: "lr" });
        expect(peak({ sampleRate: 44100, channels: [sp.channels[1].slice(0, 88200)] })).toBe(0);
        expect(peak({ sampleRate: 44100, channels: [sp.channels[0].slice(0, 88200)] })).toBeGreaterThan(0.3);
    });
});
