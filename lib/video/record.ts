/**
 * Browser-side video rendering for the edit tools. Frames are drawn onto a canvas
 * in real time and captured with MediaRecorder, so output length equals play time.
 */

import { planFrame, planTime, placeText, targetBitrate, volumeGain, type FramePlan, type VideoParams } from "./edit";

export interface RecordResult {
    blob: Blob;
    extension: string;
}

export interface RecordOptions {
    signal: AbortSignal;
    onProgress: (fraction: number) => void;
}

const MIME_CANDIDATES: Record<string, string[]> = {
    mp4: ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1", "video/mp4"],
    webm: ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"],
};

export function pickVideoMime(preferred: string): { mime: string; extension: string } {
    if (typeof MediaRecorder === "undefined") throw new Error("This browser cannot record video. Use a recent Chrome, Edge, Firefox or Safari.");
    const order = preferred === "webm" ? ["webm", "mp4"] : ["mp4", "webm"];
    for (const ext of order) for (const mime of MIME_CANDIDATES[ext]) if (MediaRecorder.isTypeSupported(mime)) return { mime, extension: ext };
    throw new Error("This browser cannot record MP4 or WebM video.");
}

const aborted = () => new DOMException("Cancelled.", "AbortError");

export async function loadVideoFile(file: File, signal?: AbortSignal): Promise<HTMLVideoElement> {
    const video = document.createElement("video");
    video.preload = "auto";
    video.playsInline = true;
    video.crossOrigin = "anonymous";
    video.src = URL.createObjectURL(file);
    await new Promise<void>((ok, bad) => {
        video.onloadedmetadata = () => ok();
        video.onerror = () => bad(new Error(`This browser cannot open ${file.name}. Try MP4 (H.264) or WebM.`));
        signal?.addEventListener("abort", () => bad(aborted()), { once: true });
    });
    if (!Number.isFinite(video.duration)) {
        // Some WebM files report Infinity until the end is read.
        video.currentTime = 1e9;
        await new Promise((ok) => (video.ondurationchange = ok));
        video.currentTime = 0;
    }
    return video;
}

export function releaseVideo(video: HTMLVideoElement): void {
    video.pause();
    URL.revokeObjectURL(video.src);
    video.removeAttribute("src");
    video.load();
}

export function seek(video: HTMLVideoElement, t: number): Promise<void> {
    return new Promise((ok) => {
        if (Math.abs(video.currentTime - t) < 0.001 && video.readyState >= 2) return ok();
        video.onseeked = () => ok();
        video.currentTime = t;
    });
}

export function drawPlanned(ctx: CanvasRenderingContext2D, src: CanvasImageSource, plan: FramePlan): void {
    const { width: w, height: h } = plan;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate((plan.turns * Math.PI) / 2);
    ctx.scale(plan.flipX ? -1 : 1, plan.flipY ? -1 : 1);
    const dw = plan.turns % 2 ? h : w, dh = plan.turns % 2 ? w : h;
    ctx.drawImage(src, plan.sx, plan.sy, plan.sw, plan.sh, -dw / 2, -dh / 2, dw, dh);
    ctx.restore();
}

export function drawText(ctx: CanvasRenderingContext2D, w: number, h: number, p: VideoParams): void {
    const text = String(p.text ?? "").trim();
    if (!text) return;
    const place = placeText(w, h, p);
    ctx.save();
    ctx.font = `${p.bold === false || p.bold === "false" ? "" : "bold "}${place.fontPx}px ${String(p.font ?? "system-ui, sans-serif")}`;
    ctx.textAlign = place.align;
    ctx.textBaseline = place.baseline;
    const lines = text.split(/\r?\n/);
    const lh = place.fontPx * 1.2;
    const total = lh * lines.length;
    const y0 = place.baseline === "top" ? place.y : place.baseline === "middle" ? place.y - total / 2 + lh / 2 : place.y - total + lh;
    lines.forEach((line, i) => {
        const y = y0 + i * lh;
        if (p.box === true || p.box === "true") {
            const m = ctx.measureText(line);
            ctx.fillStyle = "rgba(0,0,0,0.55)";
            const bh = lh, bw = m.width + place.fontPx;
            const by = place.baseline === "top" ? y : place.baseline === "middle" ? y - bh / 2 : y - bh;
            ctx.fillRect(place.x - bw / 2, by, bw, bh);
        }
        ctx.lineWidth = Math.max(2, place.fontPx / 8);
        ctx.strokeStyle = "rgba(0,0,0,0.85)";
        ctx.strokeText(line, place.x, y);
        ctx.fillStyle = String(p.color ?? "#ffffff");
        ctx.fillText(line, place.x, y);
    });
    ctx.restore();
}

function startRecorder(canvas: HTMLCanvasElement, audio: MediaStream | null, mime: string, bitrate: number) {
    const stream = canvas.captureStream(30);
    const tracks = [...stream.getVideoTracks(), ...(audio?.getAudioTracks() ?? [])];
    const recorder = new MediaRecorder(new MediaStream(tracks), { mimeType: mime, videoBitsPerSecond: bitrate, audioBitsPerSecond: 128_000 });
    const chunks: BlobPart[] = [];
    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    const done = new Promise<Blob>((ok) => (recorder.onstop = () => ok(new Blob(chunks, { type: mime.split(";")[0] }))));
    recorder.start(250);
    return {
        recorder,
        stop: async () => {
            if (recorder.state !== "inactive") recorder.stop();
            const blob = await done;
            for (const t of tracks) t.stop();
            if (!blob.size) throw new Error("The browser produced an empty recording. Keep the tab visible and try again.");
            return blob;
        },
    };
}

/** Play [start, end) of the video at `rate`, calling draw on each animation frame until done. */
function playRange(video: HTMLVideoElement, end: number, signal: AbortSignal, draw: () => void, onTick: (t: number) => void): Promise<void> {
    return new Promise((ok, bad) => {
        let raf = 0;
        const stop = () => {
            cancelAnimationFrame(raf);
            video.pause();
        };
        const tick = () => {
            if (signal.aborted) {
                stop();
                return bad(aborted());
            }
            draw();
            onTick(video.currentTime);
            if (video.ended || video.currentTime >= end - 0.02) {
                stop();
                return ok();
            }
            raf = requestAnimationFrame(tick);
        };
        video.play().then(() => (raf = requestAnimationFrame(tick)), (e) => bad(e));
    });
}

function audioGraph(video: HTMLVideoElement | HTMLAudioElement, gain: number) {
    const ctx = new AudioContext();
    const source = ctx.createMediaElementSource(video);
    const g = ctx.createGain();
    g.gain.value = gain;
    const dest = ctx.createMediaStreamDestination();
    if (gain > 1) {
        const limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -1;
        limiter.knee.value = 0;
        limiter.ratio.value = 20;
        limiter.attack.value = 0.002;
        limiter.release.value = 0.1;
        source.connect(g).connect(limiter).connect(dest);
    } else source.connect(g).connect(dest);
    return { ctx, stream: dest.stream };
}

/** Trim, crop, rotate, resize, speed, loop, text, volume and compress in one pass. */
export async function renderEdit(file: File, params: VideoParams, opts: RecordOptions): Promise<RecordResult> {
    const video = await loadVideoFile(file, opts.signal);
    try {
        const plan = planFrame(video.videoWidth, video.videoHeight, params);
        const time = planTime(video.duration, params);
        const { mime, extension } = pickVideoMime(String(params.format ?? "mp4"));
        const canvas = document.createElement("canvas");
        canvas.width = plan.width;
        canvas.height = plan.height;
        const ctx = canvas.getContext("2d", { alpha: false })!;
        const mute = params.mute === true || params.mute === "true";
        const graph = mute ? null : audioGraph(video, volumeGain(params));
        if (mute) video.muted = true;
        video.playbackRate = time.rate;
        (video as HTMLVideoElement & { preservesPitch?: boolean }).preservesPitch = params.keepPitch !== false && params.keepPitch !== "false";
        await seek(video, time.start);
        const draw = () => {
            drawPlanned(ctx, video, plan);
            drawText(ctx, plan.width, plan.height, params);
        };
        draw();
        const rec = startRecorder(canvas, graph?.stream ?? null, mime, targetBitrate(params, plan, time.duration));
        const span = time.end - time.start;
        try {
            for (let loop = 0; loop < time.loops; loop++) {
                if (loop) {
                    rec.recorder.pause();
                    await seek(video, time.start);
                    draw();
                    rec.recorder.resume();
                }
                await playRange(video, time.end, opts.signal, draw, (t) => opts.onProgress(Math.min(1, (loop * span + (t - time.start)) / (span * time.loops))));
            }
            const blob = await rec.stop();
            opts.onProgress(1);
            return { blob, extension };
        } finally {
            void graph?.ctx.close();
        }
    } finally {
        releaseVideo(video);
    }
}

/** Play several videos back to back on one canvas sized from the first, letterboxing the rest. */
export async function renderMerge(files: File[], params: VideoParams, opts: RecordOptions): Promise<RecordResult> {
    if (files.length < 2) throw new Error("Choose at least two videos; they play in the order chosen.");
    const videos: HTMLVideoElement[] = [];
    try {
        for (const f of files) videos.push(await loadVideoFile(f, opts.signal));
        const first = planFrame(videos[0].videoWidth, videos[0].videoHeight, params);
        const { width: W, height: H } = first;
        const { mime, extension } = pickVideoMime(String(params.format ?? "mp4"));
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d", { alpha: false })!;
        const actx = new AudioContext();
        const dest = actx.createMediaStreamDestination();
        for (const v of videos) actx.createMediaElementSource(v).connect(dest);
        const total = videos.reduce((s, v) => s + v.duration, 0);
        const rec = startRecorder(canvas, dest.stream, mime, targetBitrate(params, first, total));
        let before = 0;
        try {
            for (const v of videos) {
                await seek(v, 0);
                const k = Math.min(W / v.videoWidth, H / v.videoHeight);
                const dw = v.videoWidth * k, dh = v.videoHeight * k;
                const draw = () => {
                    ctx.fillStyle = "#000";
                    ctx.fillRect(0, 0, W, H);
                    ctx.drawImage(v, (W - dw) / 2, (H - dh) / 2, dw, dh);
                };
                await playRange(v, v.duration, opts.signal, draw, (t) => opts.onProgress((before + t) / total));
                before += v.duration;
            }
            const blob = await rec.stop();
            opts.onProgress(1);
            return { blob, extension };
        } finally {
            void actx.close();
        }
    } finally {
        videos.forEach(releaseVideo);
    }
}

async function loadImage(file: File): Promise<ImageBitmap> {
    try {
        return await createImageBitmap(file);
    } catch {
        throw new Error(`${file.name} is not an image this browser can open.`);
    }
}

function wait(ms: number, signal: AbortSignal, frame: (elapsed: number) => void): Promise<void> {
    return new Promise((ok, bad) => {
        const t0 = performance.now();
        const tick = () => {
            if (signal.aborted) return bad(aborted());
            const e = performance.now() - t0;
            frame(Math.min(e, ms));
            if (e >= ms) return ok();
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
}

function cover(ctx: CanvasRenderingContext2D, img: CanvasImageSource & { width: number; height: number }, W: number, H: number, fit: string, zoom = 1): void {
    const k = (fit === "cover" ? Math.max(W / img.width, H / img.height) : Math.min(W / img.width, H / img.height)) * zoom;
    const dw = img.width * k, dh = img.height * k;
    ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
}

/** Slideshow from images, with optional crossfades, a slow zoom and a soundtrack. */
export async function renderSlideshow(files: File[], params: VideoParams, opts: RecordOptions): Promise<RecordResult> {
    const images = files.filter((f) => f.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp|avif)$/i.test(f.name));
    const audioFile = files.find((f) => f.type.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|aac|flac)$/i.test(f.name));
    if (!images.length) throw new Error("Choose one or more images (and optionally an audio file).");
    const bitmaps = await Promise.all(images.map(loadImage));
    const [w, h] = String(params.resolution ?? "1280x720").split("x").map(Number);
    const W = Math.round(w / 2) * 2, H = Math.round(h / 2) * 2;
    const per = Math.max(0.5, Math.min(30, Number(params.seconds ?? 3))) * 1000;
    const fade = Math.min(per / 2, Math.max(0, Number(params.fade ?? 0.5)) * 1000);
    const fit = String(params.fit ?? "contain");
    const zoom = params.zoom === true || params.zoom === "true";
    const { mime, extension } = pickVideoMime(String(params.format ?? "mp4"));
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    let audioEl: HTMLAudioElement | null = null, graph: ReturnType<typeof audioGraph> | null = null;
    if (audioFile) {
        audioEl = new Audio(URL.createObjectURL(audioFile));
        graph = audioGraph(audioEl, 1);
    }
    const bg = String(params.background ?? "#000000");
    const paint = (i: number, t: number) => {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);
        const z = zoom ? 1 + 0.08 * (t / per) : 1;
        cover(ctx, bitmaps[i], W, H, fit, z);
        if (fade && i + 1 < bitmaps.length && t > per - fade) {
            ctx.globalAlpha = (t - (per - fade)) / fade;
            ctx.fillRect(0, 0, W, H);
            cover(ctx, bitmaps[i + 1], W, H, fit, zoom ? 1 : 1);
            ctx.globalAlpha = 1;
        }
    };
    paint(0, 0);
    const rec = startRecorder(canvas, graph?.stream ?? null, mime, targetBitrate(params, { width: W, height: H }, (per * bitmaps.length) / 1000));
    try {
        if (audioEl) void audioEl.play();
        for (let i = 0; i < bitmaps.length; i++) {
            await wait(per, opts.signal, (e) => {
                paint(i, e);
                opts.onProgress((i * per + e) / (per * bitmaps.length));
            });
        }
        audioEl?.pause();
        const blob = await rec.stop();
        opts.onProgress(1);
        return { blob, extension };
    } finally {
        bitmaps.forEach((b) => b.close());
        void graph?.ctx.close();
        if (audioEl) URL.revokeObjectURL(audioEl.src);
    }
}

/** Audiogram: animated level bars over a background image or colour, with the audio. */
export async function renderAudiogram(files: File[], params: VideoParams, opts: RecordOptions): Promise<RecordResult> {
    const audioFile = files.find((f) => f.type.startsWith("audio/") || /\.(mp3|wav|m4a|ogg|aac|flac|opus)$/i.test(f.name));
    if (!audioFile) throw new Error("Choose an audio file (and optionally a background image).");
    const imageFile = files.find((f) => f !== audioFile && (f.type.startsWith("image/") || /\.(png|jpe?g|webp)$/i.test(f.name)));
    const bitmap = imageFile ? await loadImage(imageFile) : null;
    const [w, h] = String(params.resolution ?? "1080x1080").split("x").map(Number);
    const W = Math.round(w / 2) * 2, H = Math.round(h / 2) * 2;
    const audioEl = new Audio(URL.createObjectURL(audioFile));
    await new Promise<void>((ok, bad) => {
        audioEl.onloadedmetadata = () => ok();
        audioEl.onerror = () => bad(new Error(`This browser cannot play ${audioFile.name}.`));
    });
    const maxSec = Math.max(1, Math.min(600, Number(params.maxSeconds ?? 60)));
    const length = Math.min(audioEl.duration, maxSec);
    const actx = new AudioContext();
    const src = actx.createMediaElementSource(audioEl);
    const analyser = actx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.75;
    const dest = actx.createMediaStreamDestination();
    src.connect(analyser);
    src.connect(dest);
    const { mime, extension } = pickVideoMime(String(params.format ?? "mp4"));
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const bins = new Uint8Array(analyser.frequencyBinCount);
    const bars = Math.max(8, Math.min(128, Number(params.bars ?? 48)));
    const color = String(params.color ?? "#ffffff");
    const paint = () => {
        ctx.fillStyle = String(params.background ?? "#111827");
        ctx.fillRect(0, 0, W, H);
        if (bitmap) {
            cover(ctx, bitmap, W, H, "cover");
            ctx.fillStyle = "rgba(0,0,0,0.35)";
            ctx.fillRect(0, 0, W, H);
        }
        analyser.getByteFrequencyData(bins);
        const bw = (W * 0.8) / bars, base = H * 0.78, maxH = H * 0.3;
        ctx.fillStyle = color;
        for (let i = 0; i < bars; i++) {
            // Log-spaced bins so bass does not take up most of the bars.
            const b = Math.min(bins.length - 1, Math.floor(2 ** ((i / bars) * Math.log2(bins.length / 2)) * 2));
            const v = bins[b] / 255;
            const bh = Math.max(3, v * maxH);
            ctx.fillRect(W * 0.1 + i * bw + bw * 0.15, base - bh, bw * 0.7, bh * 2 - (bh - 3));
        }
        drawText(ctx, W, H, { ...params, textPosition: "top" });
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.8;
        ctx.fillRect(W * 0.1, H * 0.9, W * 0.8 * Math.min(1, audioEl.currentTime / length), Math.max(3, H * 0.006));
        ctx.globalAlpha = 1;
    };
    paint();
    const rec = startRecorder(canvas, dest.stream, mime, targetBitrate(params, { width: W, height: H }, length));
    try {
        await audioEl.play();
        await new Promise<void>((ok, bad) => {
            const tick = () => {
                if (opts.signal.aborted) return bad(aborted());
                paint();
                opts.onProgress(audioEl.currentTime / length);
                if (audioEl.ended || audioEl.currentTime >= length) return ok();
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        audioEl.pause();
        const blob = await rec.stop();
        opts.onProgress(1);
        return { blob, extension };
    } finally {
        bitmap?.close();
        void actx.close();
        URL.revokeObjectURL(audioEl.src);
    }
}
