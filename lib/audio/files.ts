/**
 * File-level audio tools: join, mix, waveform and spectrogram images, Opus export
 * and ID3 tag editing. Pure helpers are exported for tests; decoding and encoding
 * use the browser's Web Audio, Canvas and WebCodecs APIs.
 */

import type { RgbaImage } from "@/lib/image/filters";
import { encodeWav } from "@/lib/video-converter";
import type { AudioData as Pcm } from "./dsp";

export interface AudioFileInput {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface AudioFileResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;

const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "audio";
const num = (f: Fields, k: string, d: number) => {
    const v = Number(f[k]);
    return f[k] !== undefined && f[k] !== "" && Number.isFinite(v) ? v : d;
};

export async function decodeAudioFiles(files: AudioFileInput[]): Promise<Pcm[]> {
    const ctx = new AudioContext();
    try {
        const out: Pcm[] = [];
        for (const f of files) {
            try {
                const buf = await ctx.decodeAudioData(f.bytes.slice().buffer);
                out.push({ sampleRate: buf.sampleRate, channels: Array.from({ length: buf.numberOfChannels }, (_, c) => buf.getChannelData(c).slice()) });
            } catch {
                throw new Error(`This browser cannot decode ${f.name}. Try MP3, WAV, M4A, OGG or FLAC.`);
            }
        }
        return out;
    } finally {
        void ctx.close();
    }
}

const wav = (name: string, a: Pcm) => ({ name, bytes: encodeWav(a.channels, a.sampleRate), mime: "audio/wav" });
const seconds = (a: Pcm) => a.channels[0].length / a.sampleRate;

function toStereo(a: Pcm, channels: number): Float32Array[] {
    if (a.channels.length === channels) return a.channels;
    if (channels === 1) return [a.channels[0].map((_, i) => a.channels.reduce((s, c) => s + c[i], 0) / a.channels.length)];
    return [a.channels[0], a.channels[1] ?? a.channels[0]];
}

/** Concatenate clips with an optional silent gap or crossfade (seconds). */
export function joinClips(clips: Pcm[], gap = 0, crossfade = 0): Pcm {
    if (!clips.length) throw new Error("Add at least one audio file.");
    const sr = clips[0].sampleRate;
    if (clips.some((c) => c.sampleRate !== sr)) throw new Error("All clips must share one sample rate.");
    const chans = Math.max(...clips.map((c) => c.channels.length)) > 1 ? 2 : 1;
    const g = Math.round(Math.max(0, gap) * sr);
    const cf = Math.round(Math.max(0, crossfade) * sr);
    let total = 0;
    clips.forEach((c, i) => {
        total += c.channels[0].length;
        if (i) total += cf ? -Math.min(cf, c.channels[0].length, clips[i - 1].channels[0].length) : g;
    });
    const out = Array.from({ length: chans }, () => new Float32Array(Math.max(1, total)));
    let pos = 0;
    clips.forEach((c, i) => {
        const src = toStereo(c, chans);
        const len = src[0].length;
        const overlap = i && cf ? Math.min(cf, len, clips[i - 1].channels[0].length) : 0;
        if (i && !cf) pos += g;
        pos -= overlap;
        for (let ch = 0; ch < chans; ch++) {
            for (let k = 0; k < len; k++) {
                const fadeIn = k < overlap ? k / overlap : 1;
                const at = pos + k;
                if (k < overlap) out[ch][at] = out[ch][at] * (1 - fadeIn) + src[ch][k] * fadeIn;
                else out[ch][at] = src[ch][k];
            }
        }
        pos += len;
    });
    return { sampleRate: sr, channels: out };
}

/** Sum tracks with per-track gain, then bring the peak to -1 dBFS if it clips or normalising is on. */
export function mixClips(clips: Pcm[], gainsDb: number[] = [], normalize = true): Pcm {
    if (clips.length < 2) throw new Error("Choose at least two audio files to mix.");
    const sr = clips[0].sampleRate;
    const chans = Math.max(...clips.map((c) => c.channels.length)) > 1 ? 2 : 1;
    const len = Math.max(...clips.map((c) => c.channels[0].length));
    const out = Array.from({ length: chans }, () => new Float32Array(len));
    clips.forEach((c, i) => {
        const g = 10 ** ((gainsDb[i] ?? 0) / 20);
        toStereo(c, chans).forEach((src, ch) => {
            for (let k = 0; k < src.length; k++) out[ch][k] += src[k] * g;
        });
    });
    let peak = 0;
    for (const ch of out) for (const v of ch) peak = Math.max(peak, Math.abs(v));
    const target = 10 ** (-1 / 20);
    if (peak > 0 && (normalize || peak > 1)) for (const ch of out) for (let k = 0; k < ch.length; k++) ch[k] *= target / peak;
    return { sampleRate: sr, channels: out };
}

export async function joinAudio(files: AudioFileInput[], fields: Fields = {}): Promise<AudioFileResult> {
    if (files.length < 2) throw new Error("Choose at least two audio files; they are joined in the order chosen.");
    const clips = await decodeAudioFiles(files);
    const out = joinClips(clips, num(fields, "gap", 0), num(fields, "crossfade", 0));
    return { text: `Joined ${files.length} files: ${files.map((f) => f.name).join(" + ")}\nLength: ${seconds(out).toFixed(2)} s`, files: [wav("joined.wav", out)] };
}

export async function mixAudio(files: AudioFileInput[], fields: Fields = {}): Promise<AudioFileResult> {
    const clips = await decodeAudioFiles(files);
    const gains = (fields.gains ?? "").split(/[\s,]+/).filter(Boolean).map(Number);
    const out = mixClips(clips, gains, fields.normalize !== "no");
    return { text: `Mixed ${files.length} tracks (${seconds(out).toFixed(2)} s).`, files: [wav("mix.wav", out)] };
}

/* ---------- images ---------- */

function hexRgb(h: string | undefined, d: [number, number, number]): [number, number, number] {
    const m = /^#?([0-9a-f]{6})$/i.exec(h ?? "");
    if (!m) return d;
    const v = parseInt(m[1], 16);
    return [v >> 16, (v >> 8) & 255, v & 255];
}

export function renderWaveform(a: Pcm, opts: { width: number; height: number; color?: string; background?: string; style?: string }): RgbaImage {
    const { width: w, height: h } = opts;
    const fg = hexRgb(opts.color, [37, 99, 235]);
    const transparent = opts.background === "transparent";
    const bg = hexRgb(opts.background, [255, 255, 255]);
    const px = new Uint8ClampedArray(w * h * 4);
    if (!transparent) for (let i = 0; i < px.length; i += 4) px.set([...bg, 255], i);
    const len = a.channels[0].length;
    const style = opts.style ?? "bars";
    const bar = style === "bars" ? Math.max(2, Math.round(w / 120)) : 1;
    const gap = style === "bars" ? Math.max(1, Math.round(bar / 2)) : 0;
    const cols = Math.floor(w / (bar + gap));
    const peaks = new Float32Array(cols);
    let max = 1e-9;
    for (let c = 0; c < cols; c++) {
        const s = Math.floor((c / cols) * len), e = Math.max(s + 1, Math.floor(((c + 1) / cols) * len));
        let p = 0;
        for (const ch of a.channels) for (let i = s; i < e; i += 1) p = Math.max(p, Math.abs(ch[i] ?? 0));
        peaks[c] = p;
        max = Math.max(max, p);
    }
    const mid = h / 2;
    for (let c = 0; c < cols; c++) {
        const amp = Math.max(1, (peaks[c] / max) * (h / 2 - 1));
        const x0 = c * (bar + gap);
        const y0 = Math.floor(style === "mirror-top" ? h - amp * 2 : mid - amp), y1 = Math.ceil(style === "mirror-top" ? h : mid + amp);
        for (let y = Math.max(0, y0); y < Math.min(h, y1); y++) for (let x = x0; x < Math.min(w, x0 + bar); x++) px.set([...fg, 255], (y * w + x) * 4);
    }
    return { width: w, height: h, pixels: px };
}

function fftMag(re: Float32Array, im: Float32Array): void {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
        let bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
            [im[i], im[j]] = [im[j], im[i]];
        }
    }
    for (let size = 2; size <= n; size <<= 1) {
        const ang = (-2 * Math.PI) / size;
        for (let s = 0; s < n; s += size) {
            for (let k = 0; k < size / 2; k++) {
                const wr = Math.cos(ang * k), wi = Math.sin(ang * k);
                const a = s + k, b = a + size / 2;
                const tr = re[b] * wr - im[b] * wi, ti = re[b] * wi + im[b] * wr;
                re[b] = re[a] - tr;
                im[b] = im[a] - ti;
                re[a] += tr;
                im[a] += ti;
            }
        }
    }
}

/** Magnitude spectrum (dB) of `n` samples starting at `start`, Hann windowed. */
export function spectrum(ch: Float32Array, start: number, n: number): Float32Array {
    const re = new Float32Array(n), im = new Float32Array(n);
    for (let i = 0; i < n; i++) re[i] = (ch[start + i] ?? 0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)));
    fftMag(re, im);
    const out = new Float32Array(n / 2);
    for (let i = 0; i < n / 2; i++) out[i] = 20 * Math.log10(Math.hypot(re[i], im[i]) / (n / 4) + 1e-9);
    return out;
}

function heat(t: number): [number, number, number] {
    // Perceptual "magma"-like ramp: black → purple → orange → pale yellow.
    const stops: [number, number, number][] = [[0, 0, 4], [80, 18, 123], [182, 54, 121], [251, 136, 97], [252, 253, 191]];
    const x = Math.min(0.9999, Math.max(0, t)) * (stops.length - 1);
    const i = Math.floor(x), f = x - i;
    return [0, 1, 2].map((c) => stops[i][c] + (stops[i + 1][c] - stops[i][c]) * f) as [number, number, number];
}

export function renderSpectrogram(a: Pcm, opts: { width: number; height: number; fftSize?: number; scale?: string; range?: number }): RgbaImage {
    const { width: w, height: h } = opts;
    const n = opts.fftSize ?? 2048;
    const mono = a.channels.length === 1 ? a.channels[0] : a.channels[0].map((v, i) => (v + (a.channels[1]?.[i] ?? v)) / 2);
    const px = new Uint8ClampedArray(w * h * 4);
    const nyq = a.sampleRate / 2, minF = 20;
    const range = opts.range ?? 90;
    const log = opts.scale !== "linear";
    for (let x = 0; x < w; x++) {
        const start = Math.floor((x / w) * Math.max(0, mono.length - n));
        const spec = spectrum(mono, start, n);
        for (let y = 0; y < h; y++) {
            const t = 1 - y / (h - 1);
            const f = log ? minF * (nyq / minF) ** t : t * nyq;
            const bin = Math.min(spec.length - 1, Math.round((f / nyq) * spec.length));
            const v = (spec[bin] + range) / range;
            px.set([...heat(v), 255], (y * w + x) * 4);
        }
    }
    return { width: w, height: h, pixels: px };
}

async function pngBytes(img: RgbaImage): Promise<Uint8Array> {
    const canvas = document.createElement("canvas");
    canvas.width = img.width;
    canvas.height = img.height;
    canvas.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(img.pixels), img.width, img.height), 0, 0);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/png"));
    if (!blob) throw new Error("This browser cannot export PNG.");
    return new Uint8Array(await blob.arrayBuffer());
}

const size = (f: Fields, dw: number, dh: number) => {
    const w = Math.round(num(f, "width", dw)), h = Math.round(num(f, "height", dh));
    if (w < 64 || h < 32 || w > 8000 || h > 4000) throw new Error("Use a width from 64 to 8000 and a height from 32 to 4000 pixels.");
    return [w, h] as const;
};

export async function waveformImage(files: AudioFileInput[], fields: Fields = {}): Promise<AudioFileResult> {
    if (!files.length) throw new Error("Choose an audio file.");
    const [a] = await decodeAudioFiles(files.slice(0, 1));
    const [w, h] = size(fields, 1600, 300);
    const img = renderWaveform(a, { width: w, height: h, color: fields.color, background: fields.transparent === "yes" ? "transparent" : fields.background, style: fields.style });
    return { text: `${files[0].name}: ${seconds(a).toFixed(2)} s, ${w} × ${h} px waveform.`, files: [{ name: `${stem(files[0].name)}-waveform.png`, bytes: await pngBytes(img), mime: "image/png" }] };
}

export async function spectrogramImage(files: AudioFileInput[], fields: Fields = {}): Promise<AudioFileResult> {
    if (!files.length) throw new Error("Choose an audio file.");
    const [a] = await decodeAudioFiles(files.slice(0, 1));
    const [w, h] = size(fields, 1200, 512);
    const img = renderSpectrogram(a, { width: w, height: h, fftSize: Number(fields.fft) || 2048, scale: fields.scale, range: num(fields, "range", 90) });
    return { text: `${files[0].name}: ${seconds(a).toFixed(2)} s, ${a.sampleRate} Hz. Frequency axis: ${fields.scale === "linear" ? "linear" : "logarithmic"} 20 Hz to ${(a.sampleRate / 2000).toFixed(1)} kHz.`, files: [{ name: `${stem(files[0].name)}-spectrogram.png`, bytes: await pngBytes(img), mime: "image/png" }] };
}

/* ---------- Ogg Opus ---------- */

let OGG_CRC: Uint32Array | null = null;
function oggCrc(bytes: Uint8Array): number {
    if (!OGG_CRC) {
        OGG_CRC = new Uint32Array(256);
        for (let i = 0; i < 256; i++) {
            let r = i << 24;
            for (let k = 0; k < 8; k++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1;
            OGG_CRC[i] = r >>> 0;
        }
    }
    let crc = 0;
    for (const b of bytes) crc = ((crc << 8) ^ OGG_CRC[((crc >>> 24) ^ b) & 255]) >>> 0;
    return crc;
}

function oggPage(packets: Uint8Array[], granule: bigint, serial: number, seq: number, flags: number): Uint8Array {
    const lacing: number[] = [];
    for (const p of packets) {
        let n = p.length;
        while (n >= 255) {
            lacing.push(255);
            n -= 255;
        }
        lacing.push(n);
    }
    const body = packets.reduce((s, p) => s + p.length, 0);
    const page = new Uint8Array(27 + lacing.length + body);
    const v = new DataView(page.buffer);
    page.set([0x4f, 0x67, 0x67, 0x53, 0, flags]);
    v.setBigUint64(6, granule, true);
    v.setUint32(14, serial, true);
    v.setUint32(18, seq, true);
    page[26] = lacing.length;
    page.set(lacing, 27);
    let o = 27 + lacing.length;
    for (const p of packets) {
        page.set(p, o);
        o += p.length;
    }
    v.setUint32(22, oggCrc(page), true);
    return page;
}

/** Wrap Opus packets (20 ms each at 48 kHz) in an Ogg container. */
export function buildOggOpus(packets: Uint8Array[], channels: number, inputRate: number, preSkip = 312, frameSamples = 960): Uint8Array {
    const head = new Uint8Array(19);
    head.set(new TextEncoder().encode("OpusHead"));
    const hv = new DataView(head.buffer);
    head[8] = 1;
    head[9] = channels;
    hv.setUint16(10, preSkip, true);
    hv.setUint32(12, inputRate, true);
    const vendor = new TextEncoder().encode("Web Utils");
    const tags = new Uint8Array(8 + 4 + vendor.length + 4);
    tags.set(new TextEncoder().encode("OpusTags"));
    new DataView(tags.buffer).setUint32(8, vendor.length, true);
    tags.set(vendor, 12);
    const serial = 0x57554f50;
    const pages = [oggPage([head], BigInt(0), serial, 0, 2), oggPage([tags], BigInt(0), serial, 1, 0)];
    let seq = 2, granule = BigInt(preSkip);
    for (let i = 0; i < packets.length; i += 50) {
        const group = packets.slice(i, i + 50);
        granule += BigInt(group.length * frameSamples);
        pages.push(oggPage(group, granule, serial, seq++, i + 50 >= packets.length ? 4 : 0));
    }
    const out = new Uint8Array(pages.reduce((s, p) => s + p.length, 0));
    let o = 0;
    for (const p of pages) {
        out.set(p, o);
        o += p.length;
    }
    return out;
}

function resampleTo(a: Pcm, rate: number): Float32Array[] {
    if (a.sampleRate === rate) return a.channels;
    const ratio = a.sampleRate / rate;
    return a.channels.map((ch) => {
        const out = new Float32Array(Math.round(ch.length / ratio));
        for (let i = 0; i < out.length; i++) {
            const x = i * ratio, i0 = Math.floor(x), f = x - i0;
            out[i] = (ch[i0] ?? 0) * (1 - f) + (ch[i0 + 1] ?? 0) * f;
        }
        return out;
    });
}

export async function audioToOpus(files: AudioFileInput[], fields: Fields = {}): Promise<AudioFileResult> {
    if (!files.length) throw new Error("Choose an audio file.");
    if (typeof AudioEncoder === "undefined") throw new Error("This browser has no WebCodecs audio encoder. Use a recent Chrome, Edge or Safari.");
    const bitrate = Math.round(num(fields, "bitrate", 96)) * 1000;
    const [a] = await decodeAudioFiles(files.slice(0, 1));
    const channels = fields.channels === "mono" ? 1 : Math.min(2, a.channels.length);
    const pcm = resampleTo({ sampleRate: a.sampleRate, channels: toStereo(a, channels) }, 48000);
    const config = { codec: "opus", sampleRate: 48000, numberOfChannels: channels, bitrate };
    if (!(await AudioEncoder.isConfigSupported(config)).supported) throw new Error("This browser cannot encode Opus.");
    const packets: Uint8Array[] = [];
    let failure: Error | null = null;
    const enc = new AudioEncoder({
        output: (chunk) => {
            const b = new Uint8Array(chunk.byteLength);
            chunk.copyTo(b);
            packets.push(b);
        },
        error: (e) => {
            failure = e as Error;
        },
    });
    enc.configure(config);
    const frame = 960 * 10;
    for (let s = 0; s < pcm[0].length; s += frame) {
        const n = Math.min(frame, pcm[0].length - s);
        const planar = new Float32Array(n * channels);
        for (let c = 0; c < channels; c++) planar.set(pcm[c].subarray(s, s + n), c * n);
        const data = new globalThis.AudioData({ format: "f32-planar", sampleRate: 48000, numberOfFrames: n, numberOfChannels: channels, timestamp: Math.round((s / 48000) * 1e6), data: planar });
        enc.encode(data);
        data.close();
    }
    await enc.flush();
    enc.close();
    if (failure) throw failure;
    const ogg = buildOggOpus(packets, channels, a.sampleRate);
    return { text: `${files[0].name} → Opus ${bitrate / 1000} kbps, ${channels === 1 ? "mono" : "stereo"}: ${ogg.length.toLocaleString("en-US")} bytes (${(ogg.length / files[0].bytes.length * 100).toFixed(0)}% of the original).`, files: [{ name: `${stem(files[0].name)}.opus`, bytes: ogg, mime: "audio/ogg" }] };
}

/* ---------- ID3 tags ---------- */

export const ID3_FIELDS: Record<string, string> = { title: "TIT2", artist: "TPE1", album: "TALB", albumArtist: "TPE2", year: "TYER", track: "TRCK", genre: "TCON", composer: "TCOM" };

const synchsafe = (b: Uint8Array, o: number) => ((b[o] & 0x7f) << 21) | ((b[o + 1] & 0x7f) << 14) | ((b[o + 2] & 0x7f) << 7) | (b[o + 3] & 0x7f);

function decodeText(b: Uint8Array): string {
    const enc = b[0], body = b.subarray(1);
    if (enc === 1 || enc === 2) {
        let le = enc === 1;
        let o = 0;
        if (body[0] === 0xff && body[1] === 0xfe) [le, o] = [true, 2];
        else if (body[0] === 0xfe && body[1] === 0xff) [le, o] = [false, 2];
        let s = "";
        for (; o + 1 < body.length; o += 2) {
            const c = le ? body[o] | (body[o + 1] << 8) : (body[o] << 8) | body[o + 1];
            if (!c) break;
            s += String.fromCharCode(c);
        }
        return s;
    }
    const end = body.indexOf(0);
    return new TextDecoder(enc === 3 ? "utf-8" : "latin1").decode(end >= 0 ? body.subarray(0, end) : body);
}

export function readId3(bytes: Uint8Array): { size: number; tags: Record<string, string>; hasCover: boolean } {
    if (!(bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33)) return { size: 0, tags: {}, hasCover: false };
    const major = bytes[3];
    const size = synchsafe(bytes, 6) + 10 + (bytes[5] & 0x10 ? 10 : 0);
    const tags: Record<string, string> = {};
    let hasCover = false;
    const byId = Object.fromEntries(Object.entries(ID3_FIELDS).map(([k, v]) => [v, k]));
    let o = 10;
    while (o + 10 <= size && bytes[o]) {
        const id = String.fromCharCode(...bytes.subarray(o, o + 4));
        const len = major === 4 ? synchsafe(bytes, o + 4) : new DataView(bytes.buffer, bytes.byteOffset).getUint32(o + 4);
        const body = bytes.subarray(o + 10, o + 10 + len);
        if (byId[id] || (id === "TDRC" && !tags.year)) tags[byId[id] ?? "year"] = decodeText(body);
        else if (id === "COMM" && body.length > 4) {
            const rest = body.subarray(4);
            const isWide = body[0] === 1 || body[0] === 2;
            let sep = 0;
            if (isWide) while (sep + 1 < rest.length && (rest[sep] || rest[sep + 1])) sep += 2;
            else sep = rest.indexOf(0);
            tags.comment = decodeText(new Uint8Array([body[0], ...rest.subarray(sep + (isWide ? 2 : 1))]));
        } else if (id === "APIC") hasCover = true;
        o += 10 + len;
    }
    return { size, tags, hasCover };
}

function frame(id: string, body: Uint8Array): Uint8Array {
    const out = new Uint8Array(10 + body.length);
    out.set(new TextEncoder().encode(id));
    new DataView(out.buffer).setUint32(4, body.length);
    out.set(body, 10);
    return out;
}

function utf16(s: string): Uint8Array {
    const out = new Uint8Array(3 + s.length * 2 + 2);
    out.set([1, 0xff, 0xfe]);
    for (let i = 0; i < s.length; i++) {
        out[3 + i * 2] = s.charCodeAt(i) & 255;
        out[4 + i * 2] = s.charCodeAt(i) >> 8;
    }
    return out;
}

/** Build an ID3v2.3 tag (UTF-16 text frames, optional JPEG/PNG cover). */
export function buildId3(tags: Record<string, string>, cover?: { mime: string; bytes: Uint8Array }): Uint8Array {
    const frames: Uint8Array[] = [];
    for (const [key, id] of Object.entries(ID3_FIELDS)) {
        const v = (tags[key] ?? "").trim();
        if (v) frames.push(frame(id, utf16(v)));
    }
    if (tags.comment?.trim()) {
        const t = utf16(tags.comment.trim());
        frames.push(frame("COMM", new Uint8Array([1, 0x65, 0x6e, 0x67, 0xff, 0xfe, 0, 0, ...t.subarray(1)])));
    }
    if (cover) {
        const mime = new TextEncoder().encode(cover.mime);
        frames.push(frame("APIC", new Uint8Array([0, ...mime, 0, 3, 0, ...cover.bytes])));
    }
    const size = frames.reduce((s, f) => s + f.length, 0) + 1024;
    const out = new Uint8Array(10 + size);
    out.set([0x49, 0x44, 0x33, 3, 0, 0, (size >> 21) & 0x7f, (size >> 14) & 0x7f, (size >> 7) & 0x7f, size & 0x7f]);
    let o = 10;
    for (const f of frames) {
        out.set(f, o);
        o += f.length;
    }
    return out;
}

export async function editAudioTags(files: AudioFileInput[], fields: Fields = {}): Promise<AudioFileResult> {
    const mp3 = files.find((f) => /\.mp3$/i.test(f.name) || f.type === "audio/mpeg");
    if (!mp3) throw new Error("Choose an MP3 file (and optionally a JPG or PNG cover).");
    const coverFile = files.find((f) => f !== mp3 && /^image\/(jpeg|png)$|\.(jpe?g|png)$/i.test(f.type || f.name));
    const old = readId3(mp3.bytes);
    const tags: Record<string, string> = {};
    for (const k of [...Object.keys(ID3_FIELDS), "comment"]) tags[k] = fields[k]?.trim() ? fields[k] : fields.keep === "no" ? "" : (old.tags[k] ?? "");
    const audio = mp3.bytes.subarray(old.size);
    const tag = buildId3(tags, coverFile ? { mime: /png/i.test(coverFile.type || coverFile.name) ? "image/png" : "image/jpeg", bytes: coverFile.bytes } : undefined);
    const out = new Uint8Array(tag.length + audio.length);
    out.set(tag);
    out.set(audio, tag.length);
    const lines = Object.entries(tags).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    return {
        text: [`Previous tags: ${Object.keys(old.tags).length ? Object.entries(old.tags).map(([k, v]) => `${k}=${v}`).join(", ") : "none"}${old.hasCover ? " (with cover)" : ""}`, "", "New tags:", ...(lines.length ? lines : ["(none)"]), coverFile ? `cover: ${coverFile.name}` : ""].filter((l, i, arr) => l || arr[i - 1] !== "").join("\n"),
        files: [{ name: `${stem(mp3.name)}.mp3`, bytes: out, mime: "audio/mpeg" }],
    };
}
