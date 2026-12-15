/**
 * Pure helpers for turning RGB frames into an animated GIF89a.
 *
 * Everything here is DOM-free so the encoder can be unit-tested in Node and
 * moved to a worker later without touching the browser code.
 */

export const GIF_MIN_FPS = 1;
export const GIF_MAX_FPS = 30;
export const GIF_MIN_WIDTH = 16;
export const GIF_MAX_WIDTH = 960;
export const GIF_MAX_SECONDS = 60;
export const GIF_MAX_FRAMES = 300;
export const GIF_MAX_VIDEO_BYTES = 512 * 1024 * 1024;
export const GIF_MAX_COLORS = 256;
/** Keeps captured RGBA frames within a few hundred MB at the frame cap. */
export const GIF_MAX_CAPTURE_PIXELS = 48_000_000;

export interface VideoFileLike {
    name: string;
    type: string;
    size: number;
}

export function validateVideoFile(file: VideoFileLike): string | null {
    if (!file.size) return "That file is empty. Choose a video with content.";
    if (file.size > GIF_MAX_VIDEO_BYTES) {
        return `Choose a video smaller than ${Math.round(GIF_MAX_VIDEO_BYTES / (1024 * 1024))} MB.`;
    }
    const looksLikeVideo =
        file.type.startsWith("video/") || /\.(mp4|m4v|webm|mov|ogv|ogg|avi|mkv)$/i.test(file.name);
    if (!looksLikeVideo) return "Choose a video file such as MP4, WebM or MOV.";
    return null;
}

export function gifFileName(sourceName: string): string {
    const base = (sourceName || "video").replace(/\.[^./\\]+$/, "").trim();
    return `${base || "video"}.gif`;
}

export interface VideoToGifInput {
    start: number;
    end: number;
    fps: number;
    width: number;
    duration: number;
}

export interface VideoToGifOptions {
    start: number;
    end: number;
    fps: number;
    width: number;
    frameCount: number;
    delaysCs: number[];
}

/** Clamp and validate the clip controls, reporting actionable problems. */
export function normalizeVideoToGifOptions(input: VideoToGifInput): VideoToGifOptions {
    const { duration } = input;
    if (!Number.isFinite(duration) || duration <= 0) throw new Error("This video has no playable duration.");

    if (!Number.isFinite(input.start) || input.start < 0) throw new Error("Start time must be zero or more.");
    if (input.start >= duration) throw new Error("Start time is past the end of this video.");
    if (!Number.isFinite(input.end)) throw new Error("End time must be a number.");
    if (input.end <= input.start) throw new Error("End time must be after the start time.");

    const end = Math.min(input.end, duration);
    const range = end - input.start;
    if (range < 0.05) throw new Error("Select at least a fraction of a second.");
    if (range > GIF_MAX_SECONDS) throw new Error(`Select ${GIF_MAX_SECONDS} seconds or less.`);

    if (!Number.isFinite(input.fps)) throw new Error("Frame rate must be a number.");
    const fps = Math.round(input.fps);
    if (fps < GIF_MIN_FPS || fps > GIF_MAX_FPS) {
        throw new Error(`Frame rate must be between ${GIF_MIN_FPS} and ${GIF_MAX_FPS} fps.`);
    }

    if (!Number.isFinite(input.width)) throw new Error("Width must be a number.");
    const width = Math.round(input.width);
    if (width < GIF_MIN_WIDTH || width > GIF_MAX_WIDTH) {
        throw new Error(`Width must be between ${GIF_MIN_WIDTH} and ${GIF_MAX_WIDTH} pixels.`);
    }

    const frameCount = Math.max(1, Math.round(range * fps));
    if (frameCount > GIF_MAX_FRAMES) {
        throw new Error(
            `This selection needs ${frameCount} frames. Lower the frame rate or shorten the clip. The maximum is ${GIF_MAX_FRAMES} frames.`,
        );
    }

    return { start: input.start, end, fps, width, frameCount, delaysCs: frameDelays(fps, frameCount) };
}

export interface OutputSize {
    width: number;
    height: number;
}

/**
 * Output dimensions for a requested width, shrinking wide or tall videos so
 * the captured frames stay inside the pixel budget.
 */
export function outputSizeFor(
    sourceWidth: number,
    sourceHeight: number,
    requestedWidth: number,
    frameCount: number,
): OutputSize {
    if (
        !Number.isFinite(sourceWidth) ||
        !Number.isFinite(sourceHeight) ||
        sourceWidth <= 0 ||
        sourceHeight <= 0
    ) {
        throw new Error("This video has no picture size.");
    }
    if (!Number.isFinite(requestedWidth) || requestedWidth <= 0) throw new Error("Width must be a number.");
    const aspect = sourceHeight / sourceWidth;
    const frames = Math.max(1, Math.round(frameCount) || 1);
    const budgetWidth = Math.floor(Math.sqrt(GIF_MAX_CAPTURE_PIXELS / (frames * aspect)));
    const width = Math.max(GIF_MIN_WIDTH, Math.min(Math.round(requestedWidth), budgetWidth));
    const height = Math.max(1, Math.round(width * aspect));
    return { width, height };
}

/** Evenly spaced capture times, leaving the last frame one step before the end. */
export function frameTimestamps(start: number, end: number, frameCount: number): number[] {
    if (frameCount <= 0) return [];
    const step = (end - start) / frameCount;
    return Array.from({ length: frameCount }, (_, index) => start + index * step);
}

/**
 * Per-frame delays in centiseconds. GIF delays are integers, so remainders are
 * carried forward and the cumulative timing stays true to the frame rate.
 */
export function frameDelays(fps: number, frameCount: number): number[] {
    const delays: number[] = [];
    let elapsed = 0;
    for (let index = 1; index <= frameCount; index += 1) {
        const target = Math.round((index * 100) / fps);
        const delay = Math.max(1, target - elapsed);
        delays.push(delay);
        elapsed += delay;
    }
    return delays;
}

function overWhite(red: number, green: number, blue: number, alpha: number): [number, number, number] {
    const opacity = alpha / 255;
    return [
        Math.round(red * opacity + 255 * (1 - opacity)),
        Math.round(green * opacity + 255 * (1 - opacity)),
        Math.round(blue * opacity + 255 * (1 - opacity)),
    ];
}

interface ColorBucket {
    red: number;
    green: number;
    blue: number;
    count: number;
}

function channelRanges(box: ColorBucket[]): [number, number, number] {
    let minRed = 255;
    let maxRed = 0;
    let minGreen = 255;
    let maxGreen = 0;
    let minBlue = 255;
    let maxBlue = 0;
    for (const color of box) {
        minRed = Math.min(minRed, color.red);
        maxRed = Math.max(maxRed, color.red);
        minGreen = Math.min(minGreen, color.green);
        maxGreen = Math.max(maxGreen, color.green);
        minBlue = Math.min(minBlue, color.blue);
        maxBlue = Math.max(maxBlue, color.blue);
    }
    return [maxRed - minRed, maxGreen - minGreen, maxBlue - minBlue];
}

function splitBox(box: ColorBucket[]): [ColorBucket[], ColorBucket[]] {
    const ranges = channelRanges(box);
    const channel = ranges.indexOf(Math.max(...ranges));
    const key = channel === 0 ? "red" : channel === 1 ? "green" : "blue";
    const sorted = [...box].sort((left, right) => left[key] - right[key] || left.red - right.red);
    const total = sorted.reduce((sum, color) => sum + color.count, 0);
    let running = 0;
    let split = 1;
    for (let index = 0; index < sorted.length - 1; index += 1) {
        running += sorted[index].count;
        split = index + 1;
        if (running >= total / 2) break;
    }
    return [sorted.slice(0, split), sorted.slice(split)];
}

function averageColor(box: ColorBucket[]): [number, number, number] {
    let red = 0;
    let green = 0;
    let blue = 0;
    let count = 0;
    for (const color of box) {
        red += color.red * color.count;
        green += color.green * color.count;
        blue += color.blue * color.count;
        count += color.count;
    }
    if (!count) return [0, 0, 0];
    return [Math.round(red / count), Math.round(green / count), Math.round(blue / count)];
}

/**
 * Build an RGB palette from RGBA frames. Up to `maxColors` exact colours are
 * kept as-is; larger inputs are reduced with a weighted median cut.
 */
export function buildPalette(frames: ArrayLike<Uint8ClampedArray>, maxColors = GIF_MAX_COLORS): Uint8Array {
    if (!Number.isInteger(maxColors) || maxColors < 2 || maxColors > GIF_MAX_COLORS) {
        throw new Error(`Palette size must be between 2 and ${GIF_MAX_COLORS}.`);
    }
    if (!frames.length) throw new Error("Add at least one frame.");

    const histogram = new Map<number, number>();
    for (let frameIndex = 0; frameIndex < frames.length; frameIndex += 1) {
        const frame = frames[frameIndex];
        if (frame.length % 4 !== 0) throw new Error("Frames must be RGBA pixel data.");
        for (let offset = 0; offset < frame.length; offset += 4) {
            const [red, green, blue] = overWhite(frame[offset], frame[offset + 1], frame[offset + 2], frame[offset + 3]);
            const key = (red << 16) | (green << 8) | blue;
            histogram.set(key, (histogram.get(key) ?? 0) + 1);
        }
    }
    if (!histogram.size) throw new Error("There are no pixels to encode.");

    const keys = [...histogram.keys()].sort((left, right) => left - right);
    if (keys.length <= maxColors) {
        const palette = new Uint8Array(keys.length * 3);
        keys.forEach((key, index) => {
            palette[index * 3] = (key >> 16) & 0xff;
            palette[index * 3 + 1] = (key >> 8) & 0xff;
            palette[index * 3 + 2] = key & 0xff;
        });
        return palette;
    }

    let boxes: ColorBucket[][] = [
        keys.map((key) => ({
            red: (key >> 16) & 0xff,
            green: (key >> 8) & 0xff,
            blue: key & 0xff,
            count: histogram.get(key) ?? 1,
        })),
    ];
    while (boxes.length < maxColors) {
        let bestIndex = -1;
        let bestScore = 0;
        boxes.forEach((box, index) => {
            if (box.length < 2) return;
            const ranges = channelRanges(box);
            const population = box.reduce((sum, color) => sum + color.count, 0);
            const score = Math.max(...ranges) * population;
            if (score > bestScore) {
                bestScore = score;
                bestIndex = index;
            }
        });
        if (bestIndex === -1) break;
        const [left, right] = splitBox(boxes[bestIndex]);
        boxes = [...boxes.slice(0, bestIndex), left, right, ...boxes.slice(bestIndex + 1)];
    }

    const palette = new Uint8Array(boxes.length * 3);
    boxes.forEach((box, index) => {
        const [red, green, blue] = averageColor(box);
        palette[index * 3] = red;
        palette[index * 3 + 1] = green;
        palette[index * 3 + 2] = blue;
    });
    return palette;
}

/** Map one RGBA frame to palette indices. Share `cache` between frames. */
export function mapFrameToPalette(
    frame: Uint8ClampedArray,
    palette: Uint8Array,
    cache: Map<number, number> = new Map(),
): Uint8Array {
    if (frame.length % 4 !== 0) throw new Error("Frames must be RGBA pixel data.");
    if (!palette.length || palette.length % 3 !== 0 || palette.length > GIF_MAX_COLORS * 3) {
        throw new Error("Palette must contain between 1 and 256 RGB colours.");
    }
    const colorCount = palette.length / 3;
    const indices = new Uint8Array(frame.length / 4);
    for (let offset = 0, pixel = 0; offset < frame.length; offset += 4, pixel += 1) {
        const [red, green, blue] = overWhite(frame[offset], frame[offset + 1], frame[offset + 2], frame[offset + 3]);
        const key = (red << 16) | (green << 8) | blue;
        let index = cache.get(key);
        if (index === undefined) {
            let best = 0;
            let bestDistance = Infinity;
            for (let candidate = 0; candidate < colorCount; candidate += 1) {
                const deltaRed = red - palette[candidate * 3];
                const deltaGreen = green - palette[candidate * 3 + 1];
                const deltaBlue = blue - palette[candidate * 3 + 2];
                const distance = deltaRed * deltaRed * 3 + deltaGreen * deltaGreen * 6 + deltaBlue * deltaBlue;
                if (distance < bestDistance) {
                    bestDistance = distance;
                    best = candidate;
                }
            }
            cache.set(key, best);
            index = best;
        }
        indices[pixel] = index;
    }
    return indices;
}

class BitWriter {
    private bytes: Uint8Array;
    private length = 0;
    private bits = 0;
    private bitCount = 0;

    constructor(capacity = 1024) {
        this.bytes = new Uint8Array(Math.max(16, capacity));
    }

    write(value: number, size: number): void {
        this.bits |= value << this.bitCount;
        this.bitCount += size;
        while (this.bitCount >= 8) {
            this.push(this.bits & 0xff);
            this.bits >>>= 8;
            this.bitCount -= 8;
        }
    }

    finish(): Uint8Array {
        if (this.bitCount > 0) this.push(this.bits & 0xff);
        return this.bytes.slice(0, this.length);
    }

    private push(byte: number): void {
        if (this.length === this.bytes.length) {
            const next = new Uint8Array(this.bytes.length * 2);
            next.set(this.bytes);
            this.bytes = next;
        }
        this.bytes[this.length] = byte;
        this.length += 1;
    }
}

/** GIF LZW with a variable code width, wrapped in 255-byte sub-blocks. */
export function lzwEncode(indices: Uint8Array, minCodeSize: number): Uint8Array {
    if (!Number.isInteger(minCodeSize) || minCodeSize < 2 || minCodeSize > 8) {
        throw new Error("LZW minimum code size must be between 2 and 8.");
    }
    const clearCode = 1 << minCodeSize;
    const endCode = clearCode + 1;
    const writer = new BitWriter(indices.length + 16);
    const dictionary = new Map<number, number>();
    let codeSize = minCodeSize + 1;
    let nextCode = endCode + 1;

    writer.write(clearCode, codeSize);
    let prefix = indices[0] ?? 0;
    for (let position = 1; position < indices.length; position += 1) {
        const next = indices[position];
        const key = (prefix << 8) | next;
        const existing = dictionary.get(key);
        if (existing !== undefined) {
            prefix = existing;
            continue;
        }
        writer.write(prefix, codeSize);
        if (nextCode < 4096) {
            dictionary.set(key, nextCode);
            nextCode += 1;
            // The decoder builds its table one code behind the encoder, so it
            // widens as soon as the encoder's next code reaches 2^codeSize.
            // The encoder must therefore widen one code later.
            if (nextCode > 1 << codeSize && codeSize < 12) codeSize += 1;
        } else {
            writer.write(clearCode, codeSize);
            dictionary.clear();
            codeSize = minCodeSize + 1;
            nextCode = endCode + 1;
        }
        prefix = next;
    }
    writer.write(prefix, codeSize);
    writer.write(endCode, codeSize);

    const raw = writer.finish();
    const blockCount = Math.ceil(raw.length / 255);
    const output = new Uint8Array(1 + raw.length + blockCount + 1);
    output[0] = minCodeSize;
    let offset = 0;
    let cursor = 1;
    while (offset < raw.length) {
        const size = Math.min(255, raw.length - offset);
        output[cursor] = size;
        cursor += 1;
        output.set(raw.subarray(offset, offset + size), cursor);
        cursor += size;
        offset += size;
    }
    output[cursor] = 0;
    return output;
}

export interface GifFrameData {
    indices: Uint8Array;
    delayCs: number;
}

export interface GifEncodeOptions {
    width: number;
    height: number;
    palette: Uint8Array;
    frames: GifFrameData[];
    /** 0 loops forever, -1 omits the loop extension. */
    loop?: number;
}

function writeUint16(target: number[], value: number): void {
    target.push(value & 0xff, (value >> 8) & 0xff);
}

export function encodeGif(options: GifEncodeOptions): Uint8Array {
    const { width, height, palette, frames, loop = 0 } = options;
    if (!Number.isInteger(width) || width < 1 || width > 65535) throw new Error("GIF width is out of range.");
    if (!Number.isInteger(height) || height < 1 || height > 65535) throw new Error("GIF height is out of range.");
    if (!palette.length || palette.length % 3 !== 0 || palette.length > GIF_MAX_COLORS * 3) {
        throw new Error("Palette must contain between 1 and 256 RGB colours.");
    }
    if (!frames.length) throw new Error("Add at least one frame.");

    const colorCount = palette.length / 3;
    let tableSize = 2;
    let tableBits = 1;
    while (tableSize < colorCount) {
        tableSize *= 2;
        tableBits += 1;
    }
    const padded = new Uint8Array(tableSize * 3);
    padded.set(palette);
    const minCodeSize = Math.max(2, tableBits);

    const parts: Uint8Array[] = [];
    const header: number[] = [..."GIF89a"].map((character) => character.charCodeAt(0));
    writeUint16(header, width);
    writeUint16(header, height);
    header.push(0xf0 | (tableBits - 1), 0, 0);
    header.push(...padded.subarray(0, tableSize * 3));
    parts.push(Uint8Array.from(header));

    if (loop >= 0) {
        parts.push(
            Uint8Array.from([
                0x21, 0xff, 0x0b,
                ...[..."NETSCAPE2.0"].map((character) => character.charCodeAt(0)),
                0x03, 0x01, loop & 0xff, (loop >> 8) & 0xff, 0x00,
            ]),
        );
    }

    for (const frame of frames) {
        if (frame.indices.length !== width * height) {
            throw new Error("Every frame must match the GIF dimensions.");
        }
        const delay = Math.min(65535, Math.max(0, Math.round(frame.delayCs)));
        const control = [0x21, 0xf9, 0x04, 0x04];
        writeUint16(control, delay);
        control.push(0x00, 0x00);
        parts.push(Uint8Array.from(control));

        const descriptor: number[] = [0x2c];
        writeUint16(descriptor, 0);
        writeUint16(descriptor, 0);
        writeUint16(descriptor, width);
        writeUint16(descriptor, height);
        descriptor.push(0x00);
        parts.push(Uint8Array.from(descriptor));

        parts.push(lzwEncode(frame.indices, minCodeSize));
    }

    parts.push(Uint8Array.from([0x3b]));

    const total = parts.reduce((sum, part) => sum + part.length, 0);
    const output = new Uint8Array(total);
    let cursor = 0;
    for (const part of parts) {
        output.set(part, cursor);
        cursor += part.length;
    }
    return output;
}

export interface FramesToGifResult {
    bytes: Uint8Array;
    frameCount: number;
    paletteSize: number;
}

/** Quantize RGBA frames, apply delays and produce a complete GIF. */
export function framesToGif(
    frames: Uint8ClampedArray[],
    width: number,
    height: number,
    delaysCs: number[],
    options: { maxColors?: number; loop?: number } = {},
): FramesToGifResult {
    if (!frames.length) throw new Error("Add at least one frame.");
    if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
        throw new Error("Frame dimensions must be positive whole numbers.");
    }
    for (const frame of frames) {
        if (frame.length !== width * height * 4) throw new Error("Every frame must match the dimensions.");
    }
    const palette = buildPalette(frames, options.maxColors ?? GIF_MAX_COLORS);
    const cache = new Map<number, number>();
    const gifFrames = frames.map((frame, index) => ({
        indices: mapFrameToPalette(frame, palette, cache),
        delayCs: delaysCs[index] ?? delaysCs[delaysCs.length - 1] ?? 10,
    }));
    const bytes = encodeGif({ width, height, palette, frames: gifFrames, loop: options.loop ?? 0 });
    return { bytes, frameCount: frames.length, paletteSize: palette.length / 3 };
}
