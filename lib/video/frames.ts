/** Frame capture tools (browser): frame extractor, thumbnail grid and metadata report. */

import { zipSync } from "fflate";
import { formatTimecode, parseTimecode, sampleTimes } from "./edit";
import { loadVideoFile, releaseVideo, seek } from "./record";

export interface VideoFileInput {
    name: string;
    bytes: Uint8Array;
    type?: string;
}

export interface VideoFileResult {
    text?: string;
    files?: { name: string; bytes: Uint8Array; mime: string }[];
}

type Fields = Record<string, string>;
const stem = (n: string) => n.replace(/\.[^.]+$/, "") || "video";

function asFile(f: VideoFileInput): File {
    return new File([f.bytes as BlobPart], f.name, { type: f.type || "video/mp4" });
}

async function canvasBytes(canvas: HTMLCanvasElement, mime: string, quality?: number): Promise<Uint8Array> {
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, mime, quality));
    if (!blob) throw new Error("This browser could not encode the frame.");
    return new Uint8Array(await blob.arrayBuffer());
}

export async function extractFrames(files: VideoFileInput[], fields: Fields = {}): Promise<VideoFileResult> {
    if (!files.length) throw new Error("Choose a video file.");
    const video = await loadVideoFile(asFile(files[0]));
    try {
        const d = video.duration;
        const mode = fields.mode || "count";
        let times: number[];
        if (mode === "interval") {
            const every = Math.max(0.1, Number(fields.interval) || 1);
            times = [];
            for (let t = 0; t < d && times.length < 400; t += every) times.push(t);
        } else if (mode === "times") {
            times = (fields.times ?? "").split(/[\s,]+/).filter(Boolean).map(parseTimecode).filter((t) => t >= 0 && t < d);
            if (!times.length) throw new Error("Enter one or more times inside the video, such as 0:05, 12.5.");
        } else times = sampleTimes(d, Number(fields.count) || 10);
        const fmt = fields.format === "jpeg" ? "jpeg" : "png";
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d")!;
        const out: Record<string, Uint8Array> = {};
        const list: NonNullable<VideoFileResult["files"]> = [];
        for (const [i, t] of times.entries()) {
            await seek(video, t);
            ctx.drawImage(video, 0, 0);
            const bytes = await canvasBytes(canvas, `image/${fmt}`, 0.92);
            const name = `${stem(files[0].name)}-${String(i + 1).padStart(3, "0")}-${formatTimecode(t).replace(/:/g, "-")}.${fmt === "jpeg" ? "jpg" : "png"}`;
            out[name] = bytes;
            if (times.length <= 12) list.push({ name, bytes, mime: `image/${fmt}` });
        }
        const files2 = times.length > 12 ? [{ name: `${stem(files[0].name)}-frames.zip`, bytes: zipSync(out, { level: 0 }), mime: "application/zip" }] : list;
        return { text: `${times.length} frames at ${video.videoWidth} × ${video.videoHeight}: ${times.map(formatTimecode).join(", ")}`, files: files2 };
    } finally {
        releaseVideo(video);
    }
}

export async function thumbnailGrid(files: VideoFileInput[], fields: Fields = {}): Promise<VideoFileResult> {
    if (!files.length) throw new Error("Choose a video file.");
    const video = await loadVideoFile(asFile(files[0]));
    try {
        const cols = Math.max(1, Math.min(10, Number(fields.columns) || 4));
        const rows = Math.max(1, Math.min(20, Number(fields.rows) || 4));
        const tileW = Math.max(80, Math.min(800, Number(fields.tileWidth) || 320));
        const tileH = Math.round((tileW * video.videoHeight) / video.videoWidth);
        const gap = 6, header = fields.header === "no" ? 0 : 48;
        const canvas = document.createElement("canvas");
        canvas.width = cols * tileW + (cols + 1) * gap;
        canvas.height = header + rows * tileH + (rows + 1) * gap;
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = fields.background || "#111111";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        if (header) {
            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 18px system-ui, sans-serif";
            ctx.fillText(files[0].name, gap * 2, 22);
            ctx.font = "14px system-ui, sans-serif";
            ctx.fillText(`${formatTimecode(video.duration)} · ${video.videoWidth} × ${video.videoHeight} · ${(files[0].bytes.length / 1048576).toFixed(1)} MB`, gap * 2, 40);
        }
        const times = sampleTimes(video.duration, cols * rows);
        for (const [i, t] of times.entries()) {
            await seek(video, t);
            const x = gap + (i % cols) * (tileW + gap), y = header + gap + Math.floor(i / cols) * (tileH + gap);
            ctx.drawImage(video, x, y, tileW, tileH);
            if (fields.timestamps !== "no") {
                const label = formatTimecode(t);
                ctx.font = "bold 13px ui-monospace, monospace";
                const w = ctx.measureText(label).width + 8;
                ctx.fillStyle = "rgba(0,0,0,0.65)";
                ctx.fillRect(x + tileW - w - 4, y + tileH - 22, w, 18);
                ctx.fillStyle = "#ffffff";
                ctx.fillText(label, x + tileW - w, y + tileH - 8);
            }
        }
        const jpg = fields.format === "jpeg";
        return { text: `${cols} × ${rows} grid, ${canvas.width} × ${canvas.height} px.`, files: [{ name: `${stem(files[0].name)}-grid.${jpg ? "jpg" : "png"}`, bytes: await canvasBytes(canvas, jpg ? "image/jpeg" : "image/png", 0.9), mime: jpg ? "image/jpeg" : "image/png" }] };
    } finally {
        releaseVideo(video);
    }
}

/** Container facts read from the bytes (MP4 boxes or WebM header) plus what the browser decodes. */
export function containerInfo(bytes: Uint8Array): string[] {
    const lines: string[] = [];
    const ascii = (o: number, n: number) => String.fromCharCode(...bytes.subarray(o, o + n));
    if (ascii(4, 4) === "ftyp") {
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        lines.push(`Container: MP4/MOV (brand ${ascii(8, 4).trim()})`);
        const boxes: string[] = [];
        const codecs = new Set<string>();
        let o = 0;
        while (o + 8 <= bytes.length && boxes.length < 40) {
            let size = view.getUint32(o);
            const type = ascii(o + 4, 4);
            if (size === 1 && o + 16 <= bytes.length) size = Number(view.getBigUint64(o + 8));
            if (size < 8) break;
            boxes.push(type);
            if (type === "moov") {
                const moov = bytes.subarray(o, Math.min(bytes.length, o + size));
                for (const c of ["avc1", "hvc1", "hev1", "av01", "vp09", "mp4a", "Opus", "ac-3", "ec-3", "fLaC"]) if (new TextDecoder("latin1").decode(moov).includes(c)) codecs.add(c);
                const mvhd = new TextDecoder("latin1").decode(moov).indexOf("mvhd");
                if (mvhd > 0) {
                    const at = mvhd + 4;
                    const v = moov[at];
                    const mv = new DataView(moov.buffer, moov.byteOffset + at);
                    const scale = v === 1 ? mv.getUint32(20) : mv.getUint32(12);
                    const dur = v === 1 ? Number(mv.getBigUint64(24)) : mv.getUint32(16);
                    const created = v === 1 ? Number(mv.getBigUint64(4)) : mv.getUint32(4);
                    if (scale) lines.push(`Container duration: ${formatTimecode(dur / scale)}`);
                    if (created) lines.push(`Created: ${new Date((created - 2082844800) * 1000).toISOString()}`);
                }
            }
            o += size;
        }
        lines.push(`Top-level boxes: ${boxes.join(", ")}`, `Fast start (moov before mdat): ${boxes.indexOf("moov") >= 0 && boxes.indexOf("moov") < boxes.indexOf("mdat") ? "yes" : "no"}`);
        if (codecs.size) lines.push(`Codecs found: ${[...codecs].join(", ")}`);
    } else if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
        const head = new TextDecoder("latin1").decode(bytes.subarray(0, 4096));
        lines.push(`Container: ${head.includes("webm") ? "WebM" : "Matroska"}`);
        const codecs = ["V_VP8", "V_VP9", "V_AV1", "V_MPEG4/ISO/AVC", "V_MPEGH/ISO/HEVC", "A_OPUS", "A_VORBIS", "A_AAC"].filter((c) => new TextDecoder("latin1").decode(bytes.subarray(0, 1 << 16)).includes(c));
        if (codecs.length) lines.push(`Codecs found: ${codecs.join(", ")}`);
    } else if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "AVI ") lines.push("Container: AVI");
    else lines.push("Container: unknown");
    return lines;
}

export async function videoMetadata(files: VideoFileInput[]): Promise<VideoFileResult> {
    if (!files.length) throw new Error("Choose a video file.");
    const f = files[0];
    const lines = [`File: ${f.name}`, `Size: ${f.bytes.length.toLocaleString("en-US")} bytes (${(f.bytes.length / 1048576).toFixed(2)} MB)`, `Type: ${f.type || "unknown"}`, ...containerInfo(f.bytes)];
    try {
        const video = await loadVideoFile(asFile(f));
        try {
            const d = video.duration;
            lines.push(`Duration: ${formatTimecode(d)} (${d.toFixed(3)} s)`, `Resolution: ${video.videoWidth} × ${video.videoHeight}${video.videoWidth ? ` (${(video.videoWidth / video.videoHeight).toFixed(3)}:1)` : " (no video track)"}`, `Average bitrate: ${((f.bytes.length * 8) / d / 1000).toFixed(0)} kbps`);
            const v = video as HTMLVideoElement & { audioTracks?: { length: number }; mozHasAudio?: boolean; webkitAudioDecodedByteCount?: number };
            if (v.audioTracks) lines.push(`Audio tracks: ${v.audioTracks.length}`);
        } finally {
            releaseVideo(video);
        }
    } catch (e) {
        lines.push(`Browser playback: not supported (${(e as Error).message})`);
    }
    return { text: lines.join("\n") };
}
