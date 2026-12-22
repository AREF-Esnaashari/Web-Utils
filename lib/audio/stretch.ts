/** Time-stretch (WSOLA) and pitch-shift on planar Float32 audio. */

import type { AudioData } from "./dsp";

function resample(ch: Float32Array, ratio: number): Float32Array {
    const len = Math.max(1, Math.round(ch.length / ratio));
    const out = new Float32Array(len);
    for (let i = 0; i < len; i++) {
        const x = i * ratio;
        const i0 = Math.floor(x), f = x - i0;
        out[i] = (ch[i0] ?? 0) * (1 - f) + (ch[i0 + 1] ?? ch[i0] ?? 0) * f;
    }
    return out;
}

/**
 * Waveform-similarity overlap-add. `tempo` > 1 plays faster (shorter) without changing pitch.
 * All channels share the same splice points so the stereo image stays intact.
 */
export function timeStretch(a: AudioData, tempo: number): AudioData {
    if (!(tempo >= 0.25 && tempo <= 4)) throw new Error("Tempo must be between 0.25× and 4×.");
    if (Math.abs(tempo - 1) < 1e-6) return { sampleRate: a.sampleRate, channels: a.channels.map((c) => c.slice()) };
    const sr = a.sampleRate;
    const win = Math.round(sr * 0.04), hop = win >> 1, search = Math.round(sr * 0.012);
    const len = a.channels[0].length;
    const outLen = Math.max(1, Math.round(len / tempo));
    const mono = new Float32Array(len);
    for (const ch of a.channels) for (let i = 0; i < len; i++) mono[i] += ch[i] / a.channels.length;
    const outs = a.channels.map(() => new Float32Array(outLen + win));
    const norm = new Float32Array(outLen + win);
    const w = new Float32Array(win).map((_, i) => 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / win));
    let prev = 0;
    for (let out = 0; out < outLen; out += hop) {
        const ideal = Math.round(out * tempo);
        let best = Math.min(Math.max(0, ideal), Math.max(0, len - win));
        if (out > 0) {
            // Pick the offset whose start best continues the previous frame's natural next hop.
            const target = prev + hop;
            let bestScore = -Infinity;
            const lo = Math.max(0, ideal - search), hi = Math.min(len - win, ideal + search);
            for (let cand = lo; cand <= hi; cand += 2) {
                let score = 0;
                for (let k = 0; k < hop; k += 4) score += (mono[target + k] ?? 0) * (mono[cand + k] ?? 0);
                if (score > bestScore) [bestScore, best] = [score, cand];
            }
        }
        for (let c = 0; c < outs.length; c++) {
            const src = a.channels[c], dst = outs[c];
            for (let k = 0; k < win; k++) dst[out + k] += (src[best + k] ?? 0) * w[k];
        }
        for (let k = 0; k < win; k++) norm[out + k] += w[k];
        prev = best;
    }
    return {
        sampleRate: sr,
        channels: outs.map((ch) => {
            const o = new Float32Array(outLen);
            for (let i = 0; i < outLen; i++) o[i] = norm[i] > 1e-3 ? ch[i] / norm[i] : ch[i];
            return o;
        }),
    };
}

/** Shift pitch by semitones while keeping the duration. */
export function pitchShift(a: AudioData, semitones: number): AudioData {
    if (!(Math.abs(semitones) <= 24)) throw new Error("Pitch shift must be within ±24 semitones.");
    if (semitones === 0) return { sampleRate: a.sampleRate, channels: a.channels.map((c) => c.slice()) };
    const ratio = 2 ** (semitones / 12);
    const stretched = timeStretch(a, 1 / ratio);
    const len = a.channels[0].length;
    return {
        sampleRate: a.sampleRate,
        channels: stretched.channels.map((ch) => {
            const r = resample(ch, ratio);
            const out = new Float32Array(len);
            out.set(r.subarray(0, len));
            return out;
        }),
    };
}
