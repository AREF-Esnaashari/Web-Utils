/**
 * DOM-free audio processing on planar Float32 channels: edits, effects,
 * analysis (peak, RMS, LUFS, BPM) and synthesis (tones, noise, DTMF,
 * metronome). Every function returns new buffers.
 */

import { pitchShift, timeStretch } from "./stretch";

export interface AudioData {
    sampleRate: number;
    channels: Float32Array[];
}

export type AudioParams = Record<string, number | string | boolean>;

const n = (p: AudioParams, k: string, d: number) => {
    const v = Number(p[k]);
    return Number.isFinite(v) ? v : d;
};
const dbToGain = (db: number) => 10 ** (db / 20);
export const gainToDb = (g: number) => (g > 0 ? 20 * Math.log10(g) : -Infinity);

const frames = (a: AudioData) => a.channels[0]?.length ?? 0;
const mapChannels = (a: AudioData, fn: (ch: Float32Array, c: number) => Float32Array): AudioData => ({ sampleRate: a.sampleRate, channels: a.channels.map(fn) });

export function peak(a: AudioData): number {
    let m = 0;
    for (const ch of a.channels) for (let i = 0; i < ch.length; i++) m = Math.max(m, Math.abs(ch[i]));
    return m;
}

export function rms(a: AudioData): number {
    let sum = 0, count = 0;
    for (const ch of a.channels) for (let i = 0; i < ch.length; i++) {
        sum += ch[i] * ch[i];
        count++;
    }
    return count ? Math.sqrt(sum / count) : 0;
}

// ---------------------------------------------------------------- Edits

export function reverse(a: AudioData): AudioData {
    return mapChannels(a, (ch) => ch.slice().reverse());
}

/** Linear up to 0.9, then a smooth tanh knee that never exceeds ±1. */
export function softClip(v: number): number {
    const a = Math.abs(v);
    return a <= 0.9 ? v : Math.sign(v) * (0.9 + 0.1 * Math.tanh((a - 0.9) / 0.1));
}

export function gain(a: AudioData, db: number, limit = true): AudioData {
    const g = dbToGain(db);
    return mapChannels(a, (ch) => ch.map((s) => (limit ? softClip(s * g) : Math.max(-1, Math.min(1, s * g)))));
}

export function normalize(a: AudioData, targetDb: number): AudioData {
    const p = peak(a);
    if (p === 0) throw new Error("The audio is completely silent, so it can't be normalised.");
    const g = dbToGain(targetDb) / p;
    return mapChannels(a, (ch) => ch.map((s) => s * g));
}

export function fade(a: AudioData, inSec: number, outSec: number, curve = "linear"): AudioData {
    const len = frames(a);
    const fi = Math.min(len, Math.round(inSec * a.sampleRate));
    const fo = Math.min(len, Math.round(outSec * a.sampleRate));
    const shape = (t: number) => (curve === "exponential" ? t * t : curve === "smooth" ? 0.5 - 0.5 * Math.cos(Math.PI * t) : t);
    return mapChannels(a, (ch) => {
        const out = ch.slice();
        for (let i = 0; i < fi; i++) out[i] *= shape(i / fi);
        for (let i = 0; i < fo; i++) out[len - 1 - i] *= shape(i / fo);
        return out;
    });
}

export function trim(a: AudioData, startSec: number, endSec: number): AudioData {
    const len = frames(a);
    const duration = len / a.sampleRate;
    const s = Math.max(0, startSec);
    const e = endSec > 0 ? Math.min(duration, endSec) : duration;
    if (e <= s) throw new Error(`The end (${e.toFixed(2)} s) must be after the start (${s.toFixed(2)} s). The audio is ${duration.toFixed(2)} s long.`);
    const from = Math.round(s * a.sampleRate);
    const to = Math.round(e * a.sampleRate);
    return mapChannels(a, (ch) => ch.slice(from, to));
}

export function removeSilence(a: AudioData, thresholdDb: number, minSilenceSec: number, keepSec = 0.1): AudioData {
    const len = frames(a);
    const win = Math.max(1, Math.round(a.sampleRate * 0.01));
    const thr = dbToGain(thresholdDb);
    const loud: boolean[] = [];
    for (let w = 0; w < len; w += win) {
        let m = 0;
        for (const ch of a.channels) for (let i = w; i < Math.min(len, w + win); i++) m = Math.max(m, Math.abs(ch[i]));
        loud.push(m >= thr);
    }
    const minWins = Math.max(1, Math.round(minSilenceSec / 0.01));
    const pad = Math.round(keepSec / 0.01);
    const keep = loud.map(() => true);
    for (let i = 0; i < loud.length; ) {
        if (loud[i]) {
            i++;
            continue;
        }
        let j = i;
        while (j < loud.length && !loud[j]) j++;
        if (j - i >= minWins) for (let k = i + pad; k < j - pad; k++) keep[k] = false;
        i = j;
    }
    const kept = keep.reduce((s, k) => s + (k ? 1 : 0), 0);
    if (!kept) throw new Error("Everything is below the silence threshold. Lower the threshold.");
    return mapChannels(a, (ch) => {
        const out = new Float32Array(kept * win);
        let o = 0;
        keep.forEach((k, w) => {
            if (!k) return;
            out.set(ch.subarray(w * win, Math.min(len, (w + 1) * win)), o);
            o += win;
        });
        return out.slice(0, Math.min(out.length, o));
    });
}

/** Resamples by `rate` (2 = twice as fast and an octave higher), with linear interpolation. */
export function changeSpeed(a: AudioData, rate: number): AudioData {
    if (!(rate > 0.1 && rate <= 4)) throw new Error("Speed must be between 0.1× and 4×.");
    const len = frames(a);
    const outLen = Math.max(1, Math.floor(len / rate));
    return mapChannels(a, (ch) => {
        const out = new Float32Array(outLen);
        for (let i = 0; i < outLen; i++) {
            const x = i * rate;
            const i0 = Math.floor(x);
            const f = x - i0;
            out[i] = (ch[i0] ?? 0) * (1 - f) + (ch[Math.min(len - 1, i0 + 1)] ?? 0) * f;
        }
        return out;
    });
}

// ---------------------------------------------------------------- Effects

/** Freeverb-style reverb: parallel comb filters into series all-pass filters. */
export function reverb(a: AudioData, mix: number, roomSize = 0.84, damping = 0.2): AudioData {
    const scale = a.sampleRate / 44100;
    const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617].map((d) => Math.round(d * scale));
    const allpasses = [556, 441, 341, 225].map((d) => Math.round(d * scale));
    const tail = Math.round(a.sampleRate * 2.5);
    return mapChannels(a, (ch, c) => {
        const len = ch.length + tail;
        const wet = new Float32Array(len);
        const spread = c * Math.round(23 * scale);
        for (const d0 of combs) {
            const d = d0 + spread;
            const buf = new Float32Array(d);
            let idx = 0, store = 0;
            for (let i = 0; i < len; i++) {
                const out = buf[idx];
                store = out * (1 - damping) + store * damping;
                buf[idx] = (i < ch.length ? ch[i] : 0) * 0.015 + store * roomSize;
                idx = (idx + 1) % d;
                wet[i] += out;
            }
        }
        for (const d0 of allpasses) {
            const d = d0 + spread;
            const buf = new Float32Array(d);
            let idx = 0;
            for (let i = 0; i < len; i++) {
                const bo = buf[idx];
                const input = wet[i];
                wet[i] = -input + bo;
                buf[idx] = input + bo * 0.5;
                idx = (idx + 1) % d;
            }
        }
        const out = new Float32Array(len);
        for (let i = 0; i < len; i++) out[i] = (i < ch.length ? ch[i] : 0) * (1 - mix * 0.5) + wet[i] * mix * 3;
        let end = len;
        while (end > ch.length && Math.abs(out[end - 1]) < 1e-4) end--;
        return out.slice(0, end);
    });
}

/** Circles the sound around the listener (8D audio) with a sine auto-pan. */
export function autoPan(a: AudioData, rateHz: number, depth: number): AudioData {
    const mono = a.channels.length === 1 ? a.channels[0] : a.channels[0].map((s, i) => (s + a.channels[1][i]) / 2);
    const left = new Float32Array(mono.length);
    const right = new Float32Array(mono.length);
    for (let i = 0; i < mono.length; i++) {
        const pan = Math.sin((2 * Math.PI * rateHz * i) / a.sampleRate) * depth;
        const angle = ((pan + 1) * Math.PI) / 4;
        left[i] = mono[i] * Math.cos(angle) * Math.SQRT2;
        right[i] = mono[i] * Math.sin(angle) * Math.SQRT2;
    }
    return { sampleRate: a.sampleRate, channels: [left, right] };
}

type BiquadType = "lowshelf" | "peaking" | "highshelf" | "lowpass" | "highpass" | "bandpass";

/** RBJ audio-EQ-cookbook biquad. */
export function biquad(ch: Float32Array, sampleRate: number, type: BiquadType, freq: number, gainDb = 0, q = 0.707): Float32Array {
    const A = 10 ** (gainDb / 40);
    const w0 = (2 * Math.PI * Math.min(freq, sampleRate / 2 - 1)) / sampleRate;
    const cos = Math.cos(w0);
    const alpha = Math.sin(w0) / (2 * q);
    const sqA = 2 * Math.sqrt(A) * alpha;
    let b0: number, b1: number, b2: number, a0: number, a1: number, a2: number;
    switch (type) {
        case "lowshelf":
            [b0, b1, b2] = [A * (A + 1 - (A - 1) * cos + sqA), 2 * A * (A - 1 - (A + 1) * cos), A * (A + 1 - (A - 1) * cos - sqA)];
            [a0, a1, a2] = [A + 1 + (A - 1) * cos + sqA, -2 * (A - 1 + (A + 1) * cos), A + 1 + (A - 1) * cos - sqA];
            break;
        case "highshelf":
            [b0, b1, b2] = [A * (A + 1 + (A - 1) * cos + sqA), -2 * A * (A - 1 + (A + 1) * cos), A * (A + 1 + (A - 1) * cos - sqA)];
            [a0, a1, a2] = [A + 1 - (A - 1) * cos + sqA, 2 * (A - 1 - (A + 1) * cos), A + 1 - (A - 1) * cos - sqA];
            break;
        case "peaking":
            [b0, b1, b2] = [1 + alpha * A, -2 * cos, 1 - alpha * A];
            [a0, a1, a2] = [1 + alpha / A, -2 * cos, 1 - alpha / A];
            break;
        case "lowpass":
            [b0, b1, b2] = [(1 - cos) / 2, 1 - cos, (1 - cos) / 2];
            [a0, a1, a2] = [1 + alpha, -2 * cos, 1 - alpha];
            break;
        case "highpass":
            [b0, b1, b2] = [(1 + cos) / 2, -(1 + cos), (1 + cos) / 2];
            [a0, a1, a2] = [1 + alpha, -2 * cos, 1 - alpha];
            break;
        default:
            [b0, b1, b2] = [alpha, 0, -alpha];
            [a0, a1, a2] = [1 + alpha, -2 * cos, 1 - alpha];
    }
    const out = new Float32Array(ch.length);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < ch.length; i++) {
        const x = ch[i];
        const y = (b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
        out[i] = y;
        x2 = x1;
        x1 = x;
        y2 = y1;
        y1 = y;
    }
    return out;
}

export function equalize(a: AudioData, bassDb: number, midDb: number, trebleDb: number): AudioData {
    return mapChannels(a, (ch) => {
        let out = biquad(ch, a.sampleRate, "lowshelf", 120, bassDb);
        out = biquad(out, a.sampleRate, "peaking", 1000, midDb, 0.9);
        return biquad(out, a.sampleRate, "highshelf", 6000, trebleDb);
    });
}

/** Cancels centre-panned sound (usually lead vocals) and keeps the bass. */
export function removeVocals(a: AudioData, keepBass: boolean): AudioData {
    if (a.channels.length < 2) throw new Error("Vocal removal needs a stereo file; this one is mono.");
    const [l, r] = a.channels;
    const side = l.map((s, i) => (s - r[i]) / 2);
    const bass = keepBass ? biquad(l.map((s, i) => (s + r[i]) / 2), a.sampleRate, "lowpass", 160) : null;
    const out = side.map((s, i) => s + (bass ? bass[i] : 0));
    return { sampleRate: a.sampleRate, channels: [out, out.slice()] };
}

export function voiceChange(a: AudioData, preset: string): AudioData {
    switch (preset) {
        case "chipmunk":
            return changeSpeed(a, 1.5);
        case "deep":
            return changeSpeed(a, 0.75);
        case "robot":
            return mapChannels(a, (ch) => ch.map((s, i) => s * Math.sin((2 * Math.PI * 50 * i) / a.sampleRate) * 1.6));
        case "telephone":
            return mapChannels(a, (ch) => biquad(biquad(ch, a.sampleRate, "highpass", 400), a.sampleRate, "lowpass", 3200).map((s) => Math.max(-0.8, Math.min(0.8, s * 1.8))));
        case "echo":
            return mapChannels(a, (ch) => {
                const d = Math.round(a.sampleRate * 0.28);
                const out = new Float32Array(ch.length + d * 4);
                out.set(ch);
                for (let i = d; i < out.length; i++) out[i] += out[i - d] * 0.45;
                return out;
            });
        case "cave":
            return reverb(a, 0.7, 0.92, 0.1);
        default:
            throw new Error("Choose a voice effect.");
    }
}

export function processAudio(a: AudioData, op: string, p: AudioParams): AudioData {
    if (!frames(a)) throw new Error("The audio has no samples.");
    switch (op) {
        case "none":
            return a;
        case "reverse":
            return reverse(a);
        case "normalize":
            return normalize(a, n(p, "target", -1));
        case "gain":
            return gain(a, n(p, "db", 6), p.limit !== false && p.limit !== "false");
        case "fade":
            return fade(a, n(p, "fadeIn", 2), n(p, "fadeOut", 3), String(p.curve ?? "linear"));
        case "trim":
            return trim(a, n(p, "start", 0), n(p, "end", 0));
        case "ringtone":
            return fade(trim(a, n(p, "start", 0), n(p, "start", 0) + n(p, "length", 30)), 0.5, n(p, "fadeOut", 2));
        case "silence":
            return removeSilence(a, n(p, "threshold", -45), n(p, "minSilence", 0.5), n(p, "keep", 0.1));
        case "speed":
            return changeSpeed(a, n(p, "rate", 1.25));
        case "slowed-reverb":
            return reverb(changeSpeed(a, n(p, "rate", 0.85)), n(p, "mix", 40) / 100);
        case "nightcore":
            return changeSpeed(a, n(p, "rate", 1.25));
        case "8d":
            return autoPan(a, n(p, "rate", 0.15), n(p, "depth", 90) / 100);
        case "eq":
            return equalize(a, n(p, "bass", 0), n(p, "mid", 0), n(p, "treble", 0));
        case "vocals":
            return removeVocals(a, p.keepBass !== false && p.keepBass !== "false");
        case "voice":
            return voiceChange(a, String(p.preset ?? "chipmunk"));
        case "tempo":
            return timeStretch(a, n(p, "tempo", 100) / 100);
        case "pitch":
            return pitchShift(a, n(p, "semitones", 0) + n(p, "cents", 0) / 100);
        default:
            throw new Error(`Unknown audio operation "${op}".`);
    }
}

// ---------------------------------------------------------------- Analysis

/** Integrated loudness per ITU-R BS.1770-4 (K-weighting, 400 ms blocks, absolute and relative gating). */
export function integratedLufs(a: AudioData): number {
    const sr = a.sampleRate;
    const weighted = a.channels.slice(0, 2).map((ch) => biquad(biquad(ch, sr, "highshelf", 1681.97, 3.99984, 0.7071752), sr, "highpass", 38.135, 0, 0.5003270));
    const block = Math.round(sr * 0.4);
    const hop = Math.round(sr * 0.1);
    const len = weighted[0].length;
    const loudness: number[] = [];
    for (let s = 0; s + block <= len; s += hop) {
        let sum = 0;
        for (const ch of weighted) {
            let e = 0;
            for (let i = s; i < s + block; i++) e += ch[i] * ch[i];
            sum += e / block;
        }
        loudness.push(sum);
    }
    if (!loudness.length) return -Infinity;
    const toL = (z: number) => -0.691 + 10 * Math.log10(z);
    const abs = loudness.filter((z) => toL(z) > -70);
    if (!abs.length) return -Infinity;
    const relGate = toL(abs.reduce((s, z) => s + z, 0) / abs.length) - 10;
    const rel = abs.filter((z) => toL(z) > relGate);
    return toL(rel.reduce((s, z) => s + z, 0) / rel.length);
}

export function detectBpm(a: AudioData, min = 70, max = 180): { bpm: number; confidence: number } {
    const sr = a.sampleRate;
    const mono = a.channels.length === 1 ? a.channels[0] : a.channels[0].map((s, i) => (s + a.channels[1][i]) / 2);
    const low = biquad(mono, sr, "lowpass", 150);
    const hop = Math.round(sr / 100);
    const env: number[] = [];
    for (let i = 0; i + hop <= low.length; i += hop) {
        let e = 0;
        for (let j = i; j < i + hop; j++) e += low[j] * low[j];
        env.push(Math.sqrt(e / hop));
    }
    const onset = env.map((v, i) => Math.max(0, v - (env[i - 1] ?? v)));
    const mean = onset.reduce((s, v) => s + v, 0) / (onset.length || 1);
    const o = onset.map((v) => v - mean);
    let best = 0, bestLag = 0, total = 0;
    const lags: number[] = [];
    for (let lag = Math.round(6000 / max); lag <= Math.round(6000 / min); lag++) {
        let c = 0;
        for (let i = 0; i + lag < o.length; i++) c += o[i] * o[i + lag];
        lags.push(c);
        total += Math.max(0, c);
        if (c > best) [best, bestLag] = [c, lag];
    }
    if (!bestLag || best <= 0) throw new Error("No steady beat was found. Try a longer clip with clear drums.");
    return { bpm: Math.round((6000 / bestLag) * 10) / 10, confidence: Math.min(1, (best / (total / lags.length || 1)) / 6) };
}

export function inspectAudio(a: AudioData): string {
    const len = frames(a);
    const dur = len / a.sampleRate;
    const pk = peak(a);
    const r = rms(a);
    let clipped = 0;
    for (const ch of a.channels) for (let i = 0; i < ch.length; i++) if (Math.abs(ch[i]) >= 0.999) clipped++;
    const perChannel = a.channels.map((ch, i) => {
        const p = peak({ sampleRate: a.sampleRate, channels: [ch] });
        return `  ${a.channels.length === 2 ? (i ? "Right" : "Left") : `Channel ${i + 1}`}: peak ${gainToDb(p).toFixed(1)} dBFS, RMS ${gainToDb(rms({ sampleRate: a.sampleRate, channels: [ch] })).toFixed(1)} dBFS`;
    });
    const mins = Math.floor(dur / 60);
    return [
        `Duration: ${mins}:${(dur - mins * 60).toFixed(2).padStart(5, "0")} (${dur.toFixed(3)} s)`,
        `Sample rate: ${a.sampleRate.toLocaleString("en-US")} Hz`,
        `Channels: ${a.channels.length === 1 ? "mono" : a.channels.length === 2 ? "stereo" : a.channels.length}`,
        `Samples per channel: ${len.toLocaleString("en-US")}`,
        "",
        `Peak level: ${gainToDb(pk).toFixed(2)} dBFS`,
        `RMS level: ${gainToDb(r).toFixed(2)} dBFS`,
        `Crest factor: ${(gainToDb(pk) - gainToDb(r)).toFixed(1)} dB`,
        `Integrated loudness: ${integratedLufs(a).toFixed(1)} LUFS`,
        `Clipped samples: ${clipped.toLocaleString("en-US")}${clipped ? " (the audio is distorting)" : ""}`,
        "",
        "Per channel:",
        ...perChannel,
    ].join("\n");
}

export function loudnessReport(a: AudioData): string {
    const lufs = integratedLufs(a);
    const pk = gainToDb(peak(a));
    const targets: [string, number][] = [["Spotify / YouTube / Tidal", -14], ["Apple Music", -16], ["Podcasts (Apple, Spotify)", -16], ["Amazon Music", -14], ["Broadcast (EBU R128)", -23], ["Broadcast (ATSC A/85)", -24]];
    return [
        `Integrated loudness: ${Number.isFinite(lufs) ? lufs.toFixed(1) : "silent"} LUFS`,
        `Sample peak: ${pk.toFixed(1)} dBFS`,
        `Duration: ${(frames(a) / a.sampleRate).toFixed(1)} s`,
        "",
        "Gain needed to reach common targets:",
        ...targets.map(([name, t]) => `  ${name.padEnd(28)} ${t} LUFS → ${Number.isFinite(lufs) ? `${t - lufs >= 0 ? "+" : ""}${(t - lufs).toFixed(1)} dB` : "n/a"}`),
        "",
        "Measured with ITU-R BS.1770 K-weighting and gating, over the first two channels.",
    ].join("\n");
}

export function bpmReport(a: AudioData): string {
    const { bpm, confidence } = detectBpm(a);
    const alt = bpm < 100 ? bpm * 2 : bpm / 2;
    return [`Tempo: ${bpm} BPM`, `Confidence: ${confidence > 0.6 ? "high" : confidence > 0.3 ? "medium" : "low"}`, `Half/double-time alternative: ${Math.round(alt * 10) / 10} BPM`, "", `Beat length: ${(60000 / bpm).toFixed(0)} ms · bar of 4: ${((60 / bpm) * 4).toFixed(2)} s`].join("\n");
}

// ---------------------------------------------------------------- Synthesis

const SR = 44100;

function wave(shape: string, phase: number): number {
    const t = phase - Math.floor(phase);
    switch (shape) {
        case "square":
            return t < 0.5 ? 1 : -1;
        case "sawtooth":
            return 2 * t - 1;
        case "triangle":
            return 1 - 4 * Math.abs(t - 0.5);
        default:
            return Math.sin(2 * Math.PI * t);
    }
}

function envelope(buf: Float32Array, sr: number, ms = 10): Float32Array {
    const r = Math.min(buf.length / 2, Math.round((sr * ms) / 1000));
    for (let i = 0; i < r; i++) {
        buf[i] *= i / r;
        buf[buf.length - 1 - i] *= i / r;
    }
    return buf;
}

function checkDuration(sec: number): number {
    if (!(sec > 0 && sec <= 600)) throw new Error("Duration must be between 0 and 600 seconds.");
    return Math.round(sec * SR);
}

export function synthesize(kind: string, p: AudioParams): AudioData {
    const vol = Math.max(0, Math.min(1, n(p, "volume", 50) / 100));
    switch (kind) {
        case "tone": {
            const len = checkDuration(n(p, "duration", 3));
            const f = n(p, "frequency", 440);
            if (!(f >= 1 && f <= 22000)) throw new Error("Frequency must be between 1 and 22,000 Hz.");
            const shape = String(p.shape ?? "sine");
            const buf = new Float32Array(len).map((_, i) => wave(shape, (f * i) / SR) * vol);
            return { sampleRate: SR, channels: [envelope(buf, SR)] };
        }
        case "noise": {
            const len = checkDuration(n(p, "duration", 10));
            const color = String(p.color ?? "white");
            let seed = 12345;
            const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32) * 2 - 1;
            const buf = new Float32Array(len);
            let b0 = 0, b1 = 0, b2 = 0, brown = 0;
            for (let i = 0; i < len; i++) {
                const w = rnd();
                if (color === "pink") {
                    b0 = 0.99765 * b0 + w * 0.099046;
                    b1 = 0.963 * b1 + w * 0.2965164;
                    b2 = 0.57 * b2 + w * 1.0526913;
                    buf[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2 * vol;
                } else if (color === "brown") {
                    brown = (brown + 0.02 * w) / 1.02;
                    buf[i] = brown * 3.5 * vol;
                } else buf[i] = w * vol * 0.5;
            }
            return { sampleRate: SR, channels: [envelope(buf, SR, 50), envelope(buf.slice(), SR, 50)] };
        }
        case "binaural": {
            const len = checkDuration(n(p, "duration", 60));
            const base = n(p, "base", 200);
            const beat = n(p, "beat", 10);
            if (!(base >= 20 && base <= 1500) || !(beat > 0 && beat <= 40)) throw new Error("Use a carrier of 20-1500 Hz and a beat of 0-40 Hz.");
            const l = new Float32Array(len).map((_, i) => Math.sin((2 * Math.PI * base * i) / SR) * vol);
            const r = new Float32Array(len).map((_, i) => Math.sin((2 * Math.PI * (base + beat) * i) / SR) * vol);
            return { sampleRate: SR, channels: [envelope(l, SR, 500), envelope(r, SR, 500)] };
        }
        case "sweep": {
            const len = checkDuration(n(p, "duration", 10));
            const f0 = n(p, "from", 20), f1 = n(p, "to", 20000);
            if (!(f0 >= 1 && f1 >= 1 && f0 <= 22000 && f1 <= 22000)) throw new Error("Frequencies must be between 1 and 22,000 Hz.");
            const log = String(p.scale ?? "log") === "log";
            const T = len / SR;
            const buf = new Float32Array(len);
            for (let i = 0; i < len; i++) {
                const t = i / SR;
                const phase = log ? ((f0 * T) / Math.log(f1 / f0)) * (Math.exp((t / T) * Math.log(f1 / f0)) - 1) : f0 * t + ((f1 - f0) * t * t) / (2 * T);
                buf[i] = Math.sin(2 * Math.PI * phase) * vol;
            }
            return { sampleRate: SR, channels: [envelope(buf, SR)] };
        }
        case "dtmf": {
            const keys: Record<string, [number, number]> = { "1": [697, 1209], "2": [697, 1336], "3": [697, 1477], A: [697, 1633], "4": [770, 1209], "5": [770, 1336], "6": [770, 1477], B: [770, 1633], "7": [852, 1209], "8": [852, 1336], "9": [852, 1477], C: [852, 1633], "*": [941, 1209], "0": [941, 1336], "#": [941, 1477], D: [941, 1633] };
            const digits = String(p.digits ?? "").toUpperCase().replace(/[\s()-]/g, "");
            if (!digits) throw new Error("Enter digits to dial, such as 555-0123.");
            const bad = [...digits].find((d) => !keys[d] && d !== ",");
            if (bad) throw new Error(`"${bad}" is not a DTMF key. Use 0-9, *, #, A-D, and commas for pauses.`);
            const tone = Math.round(SR * n(p, "toneMs", 120) / 1000);
            const gap = Math.round(SR * n(p, "gapMs", 80) / 1000);
            const out: number[] = [];
            for (const d of digits) {
                if (d === ",") {
                    out.push(...new Array(SR / 2).fill(0));
                    continue;
                }
                const [lo, hi] = keys[d];
                const seg = new Float32Array(tone).map((_, i) => ((Math.sin((2 * Math.PI * lo * i) / SR) + Math.sin((2 * Math.PI * hi * i) / SR)) / 2) * vol);
                out.push(...envelope(seg, SR, 5), ...new Array(gap).fill(0));
            }
            return { sampleRate: SR, channels: [Float32Array.from(out)] };
        }
        case "metronome": {
            const bpm = n(p, "bpm", 120);
            if (!(bpm >= 20 && bpm <= 300)) throw new Error("Tempo must be between 20 and 300 BPM.");
            const beats = Math.max(1, Math.min(12, Math.round(n(p, "beats", 4))));
            const bars = Math.max(1, Math.min(64, Math.round(n(p, "bars", 4))));
            const beatLen = Math.round((SR * 60) / bpm);
            const buf = new Float32Array(beatLen * beats * bars);
            const click = Math.round(SR * 0.04);
            for (let b = 0; b < beats * bars; b++) {
                const accent = b % beats === 0 && p.accent !== false && p.accent !== "false";
                const f = accent ? 1600 : 1000;
                for (let i = 0; i < click; i++) buf[b * beatLen + i] = Math.sin((2 * Math.PI * f * i) / SR) * Math.exp(-i / (SR * 0.008)) * vol * (accent ? 1 : 0.7);
            }
            return { sampleRate: SR, channels: [buf] };
        }
        case "speaker": {
            const segLen = SR * 2;
            const make = () => envelope(new Float32Array(segLen).map((_, i) => Math.sin((2 * Math.PI * 440 * i) / SR) * vol), SR, 30);
            const silent = () => new Float32Array(segLen);
            const gapLen = Math.round(SR * 0.5);
            const join = (parts: Float32Array[]) => {
                const out = new Float32Array(parts.reduce((s, x) => s + x.length + gapLen, 0));
                let o = 0;
                for (const part of parts) {
                    out.set(part, o);
                    o += part.length + gapLen;
                }
                return out;
            };
            const order = String(p.order ?? "lrb");
            const seqL: Float32Array[] = [], seqR: Float32Array[] = [];
            for (const step of order) {
                seqL.push(step === "r" ? silent() : make());
                seqR.push(step === "l" ? silent() : make());
            }
            return { sampleRate: SR, channels: [join(seqL), join(seqR)] };
        }
        default:
            throw new Error(`Unknown sound "${kind}".`);
    }
}
