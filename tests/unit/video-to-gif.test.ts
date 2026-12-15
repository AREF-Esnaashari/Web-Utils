import { describe, expect, it } from "vitest";
import {
    GIF_MAX_CAPTURE_PIXELS,
    GIF_MAX_FRAMES,
    buildPalette,
    encodeGif,
    frameDelays,
    frameTimestamps,
    framesToGif,
    gifFileName,
    lzwEncode,
    mapFrameToPalette,
    normalizeVideoToGifOptions,
    outputSizeFor,
    validateVideoFile,
} from "@/lib/video/gif";

interface ParsedFrame {
    delayCs: number;
    indices: number[];
}

interface ParsedGif {
    width: number;
    height: number;
    palette: number[][];
    loop: number | null;
    frames: ParsedFrame[];
}

function ascii(bytes: Uint8Array, start: number, length: number): string {
    return String.fromCharCode(...bytes.subarray(start, start + length));
}

/** Minimal spec-based GIF reader used only to verify the encoder output. */
function parseGif(bytes: Uint8Array): ParsedGif {
    expect(ascii(bytes, 0, 6)).toBe("GIF89a");
    let offset = 6;
    const width = bytes[offset] | (bytes[offset + 1] << 8);
    offset += 2;
    const height = bytes[offset] | (bytes[offset + 1] << 8);
    offset += 2;
    const packed = bytes[offset];
    offset += 3;
    const palette: number[][] = [];
    if (packed & 0x80) {
        const tableSize = 1 << ((packed & 0x07) + 1);
        for (let index = 0; index < tableSize; index += 1) {
            palette.push([bytes[offset], bytes[offset + 1], bytes[offset + 2]]);
            offset += 3;
        }
    }

    let loop: number | null = null;
    let pendingDelay = 0;
    const frames: ParsedFrame[] = [];
    while (offset < bytes.length) {
        const introducer = bytes[offset];
        if (introducer === 0x3b) {
            offset += 1;
            break;
        }
        if (introducer === 0x21) {
            const label = bytes[offset + 1];
            offset += 2;
            if (label === 0xf9) {
                expect(bytes[offset]).toBe(4);
                offset += 1;
                offset += 1;
                pendingDelay = bytes[offset] | (bytes[offset + 1] << 8);
                offset += 2;
                offset += 1;
                expect(bytes[offset]).toBe(0);
                offset += 1;
            } else if (label === 0xff) {
                const size = bytes[offset];
                offset += 1;
                const application = ascii(bytes, offset, size);
                offset += size;
                while (bytes[offset] !== 0) {
                    const blockSize = bytes[offset];
                    offset += 1;
                    if (application === "NETSCAPE2.0" && blockSize >= 3 && bytes[offset] === 1) {
                        loop = bytes[offset + 1] | (bytes[offset + 2] << 8);
                    }
                    offset += blockSize;
                }
                offset += 1;
            } else {
                while (bytes[offset] !== 0) {
                    const blockSize = bytes[offset];
                    offset += 1 + blockSize;
                }
                offset += 1;
            }
            continue;
        }
        expect(introducer).toBe(0x2c);
        offset += 1;
        offset += 4;
        const frameWidth = bytes[offset] | (bytes[offset + 1] << 8);
        offset += 2;
        const frameHeight = bytes[offset] | (bytes[offset + 1] << 8);
        offset += 2;
        expect(frameWidth).toBe(width);
        expect(frameHeight).toBe(height);
        const imagePacked = bytes[offset];
        offset += 1;
        expect(imagePacked & 0x80).toBe(0);
        const minCodeSize = bytes[offset];
        offset += 1;
        const chunks: Uint8Array[] = [];
        while (bytes[offset] !== 0) {
            const blockSize = bytes[offset];
            offset += 1;
            chunks.push(bytes.subarray(offset, offset + blockSize));
            offset += blockSize;
        }
        offset += 1;
        const raw = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0));
        let cursor = 0;
        for (const chunk of chunks) {
            raw.set(chunk, cursor);
            cursor += chunk.length;
        }
        frames.push({ delayCs: pendingDelay, indices: decodeLzw(raw, minCodeSize) });
        pendingDelay = 0;
    }
    expect(offset).toBe(bytes.length);
    return { width, height, palette, loop, frames };
}

/** Straightforward GIF LZW decoder, written independently of the encoder. */
function decodeLzw(raw: Uint8Array, minCodeSize: number): number[] {
    const clearCode = 1 << minCodeSize;
    const endCode = clearCode + 1;
    let codeSize = minCodeSize + 1;
    let dictionary: number[][] = [];
    let nextCode = endCode + 1;
    const reset = () => {
        dictionary = [];
        for (let code = 0; code < clearCode; code += 1) dictionary[code] = [code];
        dictionary[clearCode] = [];
        dictionary[endCode] = [];
        nextCode = endCode + 1;
        codeSize = minCodeSize + 1;
    };
    reset();

    let bitPosition = 0;
    const readCode = () => {
        let value = 0;
        for (let bit = 0; bit < codeSize; bit += 1) {
            const byte = raw[bitPosition >> 3];
            if (byte === undefined) throw new Error("LZW stream ended early.");
            value |= ((byte >> (bitPosition & 7)) & 1) << bit;
            bitPosition += 1;
        }
        return value;
    };

    const output: number[] = [];
    let previous: number[] | null = null;
    while (bitPosition < raw.length * 8) {
        const code = readCode();
        if (code === clearCode) {
            reset();
            previous = null;
            continue;
        }
        if (code === endCode) return output;
        let entry: number[];
        if (dictionary[code]) entry = dictionary[code];
        else if (code === nextCode && previous) entry = [...previous, previous[0]];
        else throw new Error(`Invalid LZW code ${code}.`);
        output.push(...entry);
        if (previous) {
            dictionary[nextCode] = [...previous, entry[0]];
            nextCode += 1;
            if (nextCode === 1 << codeSize && codeSize < 12) codeSize += 1;
        }
        previous = entry;
    }
    throw new Error("LZW stream has no end code.");
}

function solidFrame(width: number, height: number, color: [number, number, number, number]): Uint8ClampedArray {
    const frame = new Uint8ClampedArray(width * height * 4);
    for (let pixel = 0; pixel < width * height; pixel += 1) frame.set(color, pixel * 4);
    return frame;
}

function patternFrame(width: number, height: number, seed: number): Uint8ClampedArray {
    const frame = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
            const offset = (y * width + x) * 4;
            frame[offset] = (x * 17 + seed) % 256;
            frame[offset + 1] = (y * 31 + seed * 3) % 256;
            frame[offset + 2] = ((x + y) * 11 + seed) % 256;
            frame[offset + 3] = 255;
        }
    }
    return frame;
}

describe("framesToGif", () => {
    it("encodes a real animated GIF whose frames decode back to the input colours", () => {
        const frames = [
            solidFrame(4, 3, [255, 0, 0, 255]),
            solidFrame(4, 3, [0, 128, 255, 255]),
            solidFrame(4, 3, [10, 200, 20, 255]),
        ];
        const result = framesToGif(frames, 4, 3, [5, 10, 15]);
        expect(result.frameCount).toBe(3);
        expect(result.paletteSize).toBe(3);

        const parsed = parseGif(result.bytes);
        expect(parsed.width).toBe(4);
        expect(parsed.height).toBe(3);
        expect(parsed.loop).toBe(0);
        expect(parsed.frames.map((frame) => frame.delayCs)).toEqual([5, 10, 15]);
        frames.forEach((frame, index) => {
            const { indices } = parsed.frames[index];
            expect(indices).toHaveLength(12);
            for (const index of indices) {
                expect(parsed.palette[index]).toEqual([frame[0], frame[1], frame[2]]);
            }
        });
    });

    it("round-trips multiframe patterns through LZW", () => {
        const frames = [patternFrame(16, 16, 0), patternFrame(16, 16, 7), patternFrame(16, 16, 19)];
        const parsed = parseGif(framesToGif(frames, 16, 16, [4, 4, 4]).bytes);
        expect(parsed.frames).toHaveLength(3);
        const palette = Uint8Array.from(parsed.palette.flat());
        const cache = new Map<number, number>();
        frames.forEach((frame, index) => {
            const decoded = parsed.frames[index].indices;
            expect(decoded).toHaveLength(frame.length / 4);
            expect(decoded).toEqual(Array.from(mapFrameToPalette(frame, palette, cache)));
        });
    });

    it("reduces more than 256 colours to a valid 256 colour GIF", () => {
        const frame = patternFrame(32, 32, 3);
        const result = framesToGif([frame], 32, 32, [10]);
        expect(result.paletteSize).toBe(256);
        const parsed = parseGif(result.bytes);
        expect(parsed.palette).toHaveLength(256);
        const decoded = parsed.frames[0].indices;
        expect(decoded).toHaveLength(32 * 32);
        for (const index of decoded) expect(index).toBeLessThan(256);
    });

    it("omits the loop extension when loop is negative", () => {
        const frame = solidFrame(2, 2, [1, 2, 3, 255]);
        expect(parseGif(framesToGif([frame], 2, 2, [10], { loop: 0 }).bytes).loop).toBe(0);
        expect(parseGif(framesToGif([frame], 2, 2, [10], { loop: -1 }).bytes).loop).toBeNull();
    });

    it("is deterministic and does not mutate the input frames", () => {
        const frame = patternFrame(8, 8, 5);
        const before = Array.from(frame);
        const first = framesToGif([frame], 8, 8, [10]).bytes;
        const second = framesToGif([frame], 8, 8, [10]).bytes;
        expect(Array.from(first)).toEqual(Array.from(second));
        expect(Array.from(frame)).toEqual(before);
        const changed = framesToGif([patternFrame(8, 8, 6)], 8, 8, [10]).bytes;
        expect(Array.from(changed)).not.toEqual(Array.from(first));
    });

    it("rejects empty frames and mismatched dimensions", () => {
        expect(() => framesToGif([], 4, 4, [])).toThrow(/add at least one frame/i);
        expect(() => framesToGif([solidFrame(2, 2, [0, 0, 0, 255])], 4, 4, [10])).toThrow(/dimensions/i);
        expect(() => framesToGif([solidFrame(2, 2, [0, 0, 0, 255])], 0, 2, [10])).toThrow(/dimensions/i);
    });
});

describe("buildPalette and mapFrameToPalette", () => {
    it("keeps every colour when the frame has 256 or fewer", () => {
        const frame = new Uint8ClampedArray([
            255, 0, 0, 255,
            0, 255, 0, 255,
            0, 0, 255, 255,
        ]);
        const palette = buildPalette([frame]);
        expect(palette.length).toBe(9);
        expect(Array.from(palette)).toEqual([0, 0, 255, 0, 255, 0, 255, 0, 0]);
        const indices = mapFrameToPalette(frame, palette);
        expect(Array.from(indices)).toEqual([2, 1, 0]);
    });

    it("composites transparent pixels over white", () => {
        const frame = new Uint8ClampedArray([0, 0, 0, 0, 0, 0, 0, 255]);
        const palette = buildPalette([frame]);
        expect(Array.from(palette)).toEqual([0, 0, 0, 255, 255, 255]);
        const indices = mapFrameToPalette(frame, palette);
        expect(Array.from(indices)).toEqual([1, 0]);
    });

    it("validates palette size and empty input", () => {
        expect(() => buildPalette([], 256)).toThrow(/add at least one frame/i);
        expect(() => buildPalette([new Uint8ClampedArray(0)], 256)).toThrow(/no pixels/i);
        expect(() => buildPalette([solidFrame(1, 1, [0, 0, 0, 255])], 1)).toThrow(/between 2 and 256/i);
        expect(() => buildPalette([solidFrame(1, 1, [0, 0, 0, 255])], 257)).toThrow(/between 2 and 256/i);
        expect(() => mapFrameToPalette(solidFrame(1, 1, [0, 0, 0, 255]), new Uint8Array(0))).toThrow(/palette/i);
        expect(() => mapFrameToPalette(new Uint8ClampedArray(3), new Uint8Array(3))).toThrow(/RGBA/i);
    });
});

describe("encodeGif", () => {
    it("pads small palettes to a power of two colour table", () => {
        const parsed = parseGif(
            encodeGif({
                width: 1,
                height: 1,
                palette: Uint8Array.from([9, 9, 9]),
                frames: [{ indices: Uint8Array.from([0]), delayCs: 10 }],
            }),
        );
        expect(parsed.palette).toHaveLength(2);
        expect(parsed.palette[0]).toEqual([9, 9, 9]);
        expect(parsed.frames[0].indices).toEqual([0]);
    });

    it("rejects invalid dimensions, palettes and frames", () => {
        const palette = Uint8Array.from([0, 0, 0, 255, 255, 255]);
        expect(() =>
            encodeGif({ width: 0, height: 1, palette, frames: [{ indices: new Uint8Array(0), delayCs: 1 }] }),
        ).toThrow(/width/i);
        expect(() =>
            encodeGif({ width: 1, height: 1, palette: new Uint8Array(0), frames: [{ indices: new Uint8Array(1), delayCs: 1 }] }),
        ).toThrow(/palette/i);
        expect(() => encodeGif({ width: 1, height: 1, palette, frames: [] })).toThrow(/at least one frame/i);
        expect(() =>
            encodeGif({ width: 2, height: 2, palette, frames: [{ indices: new Uint8Array(1), delayCs: 1 }] }),
        ).toThrow(/match the GIF dimensions/i);
    });
});

describe("lzwEncode", () => {
    it("round-trips long streams that fill and reset the dictionary", () => {
        const indices = new Uint8Array(20000);
        let state = 7;
        for (let index = 0; index < indices.length; index += 1) {
            state = (state * 1103515245 + 12345) & 0x7fffffff;
            indices[index] = state % 256;
        }
        const encoded = lzwEncode(indices, 8);
        expect(encoded[0]).toBe(8);
        expect(encoded[encoded.length - 1]).toBe(0);
        const raw: number[] = [];
        let offset = 1;
        while (encoded[offset] !== 0) {
            const size = encoded[offset];
            offset += 1;
            raw.push(...encoded.subarray(offset, offset + size));
            offset += size;
        }
        expect(decodeLzw(Uint8Array.from(raw), 8)).toEqual(Array.from(indices));
    });

    it("rejects out of range code sizes", () => {
        expect(() => lzwEncode(Uint8Array.from([0]), 1)).toThrow(/code size/i);
        expect(() => lzwEncode(Uint8Array.from([0]), 9)).toThrow(/code size/i);
    });
});

describe("outputSizeFor", () => {
    it("keeps landscape and portrait aspect ratios", () => {
        expect(outputSizeFor(1920, 1080, 480, 10)).toEqual({ width: 480, height: 270 });
        expect(outputSizeFor(1080, 1920, 480, 10)).toEqual({ width: 480, height: 853 });
        expect(outputSizeFor(1000, 1000, 320, 1)).toEqual({ width: 320, height: 320 });
    });

    it("shrinks the width when many frames would exceed the pixel budget", () => {
        const size = outputSizeFor(1920, 1080, 960, 300);
        expect(size.width).toBeLessThan(960);
        expect(size.width * size.height * 300).toBeLessThanOrEqual(GIF_MAX_CAPTURE_PIXELS);
        const small = outputSizeFor(1920, 1080, 960, 1);
        expect(small).toEqual({ width: 960, height: 540 });
    });

    it("rejects a video without a picture size", () => {
        expect(() => outputSizeFor(0, 0, 480, 10)).toThrow(/picture size/i);
        expect(() => outputSizeFor(Number.NaN, 1080, 480, 10)).toThrow(/picture size/i);
        expect(() => outputSizeFor(1920, 1080, Number.NaN, 10)).toThrow(/width/i);
    });
});

describe("frame timing", () => {
    it("spaces timestamps across the selected range", () => {
        expect(frameTimestamps(2, 3, 4)).toEqual([2, 2.25, 2.5, 2.75]);
        expect(frameTimestamps(0, 1, 1)).toEqual([0]);
        expect(frameTimestamps(0, 1, 0)).toEqual([]);
    });

    it("keeps cumulative centisecond delays faithful to the frame rate", () => {
        for (const fps of [1, 7, 12, 24, 30]) {
            const delays = frameDelays(fps, 10);
            expect(delays).toHaveLength(10);
            expect(delays.every((delay) => delay >= 1)).toBe(true);
            expect(delays.reduce((sum, delay) => sum + delay, 0)).toBe(Math.round((10 * 100) / fps));
        }
    });
});

describe("normalizeVideoToGifOptions", () => {
    const base = { start: 0, end: 2, fps: 10, width: 320, duration: 5 };

    it("accepts a representative selection", () => {
        const options = normalizeVideoToGifOptions(base);
        expect(options.frameCount).toBe(20);
        expect(options.delaysCs).toHaveLength(20);
        expect(options.width).toBe(320);
    });

    it("clamps the end to the video duration", () => {
        expect(normalizeVideoToGifOptions({ ...base, end: 30 }).end).toBe(5);
    });

    it("accepts the documented boundaries", () => {
        expect(normalizeVideoToGifOptions({ ...base, start: 0, end: 60, fps: 1, width: 16, duration: 60 }).frameCount).toBe(60);
        expect(normalizeVideoToGifOptions({ ...base, fps: 30, width: 960, end: 10, duration: 10 }).frameCount).toBe(300);
    });

    it("rejects missing, empty and malformed values", () => {
        expect(() => normalizeVideoToGifOptions({ ...base, duration: 0 })).toThrow(/no playable duration/i);
        expect(() => normalizeVideoToGifOptions({ ...base, duration: Number.NaN })).toThrow(/no playable duration/i);
        expect(() => normalizeVideoToGifOptions({ ...base, start: -1 })).toThrow(/start time/i);
        expect(() => normalizeVideoToGifOptions({ ...base, start: Number.NaN })).toThrow(/start time/i);
        expect(() => normalizeVideoToGifOptions({ ...base, start: 5 })).toThrow(/past the end/i);
        expect(() => normalizeVideoToGifOptions({ ...base, end: Number.NaN })).toThrow(/end time must be a number/i);
        expect(() => normalizeVideoToGifOptions({ ...base, end: 0 })).toThrow(/after the start/i);
        expect(() => normalizeVideoToGifOptions({ ...base, end: 0.02 })).toThrow(/fraction of a second/i);
        expect(() => normalizeVideoToGifOptions({ ...base, fps: 0 })).toThrow(/frame rate/i);
        expect(() => normalizeVideoToGifOptions({ ...base, fps: 31 })).toThrow(/frame rate/i);
        expect(() => normalizeVideoToGifOptions({ ...base, fps: Number.NaN })).toThrow(/frame rate/i);
        expect(() => normalizeVideoToGifOptions({ ...base, width: 15 })).toThrow(/width/i);
        expect(() => normalizeVideoToGifOptions({ ...base, width: 961 })).toThrow(/width/i);
        expect(() => normalizeVideoToGifOptions({ ...base, width: Number.NaN })).toThrow(/width/i);
    });

    it("rejects clips longer than the duration cap and above the frame cap", () => {
        expect(() => normalizeVideoToGifOptions({ ...base, end: 61, duration: 120 })).toThrow(/60 seconds or less/i);
        expect(() => normalizeVideoToGifOptions({ ...base, end: 10.5, fps: 30, duration: 20 })).toThrow(
            new RegExp(`${GIF_MAX_FRAMES} frames`, "i"),
        );
    });
});

describe("file helpers", () => {
    it("accepts video files by MIME type or extension", () => {
        expect(validateVideoFile({ name: "clip.mp4", type: "video/mp4", size: 1024 })).toBeNull();
        expect(validateVideoFile({ name: "clip.webm", type: "", size: 1024 })).toBeNull();
        expect(validateVideoFile({ name: "clip.MOV", type: "application/octet-stream", size: 1024 })).toBeNull();
    });

    it("rejects empty, oversized and non-video files", () => {
        expect(validateVideoFile({ name: "clip.mp4", type: "video/mp4", size: 0 })).toMatch(/empty/i);
        expect(validateVideoFile({ name: "clip.mp4", type: "video/mp4", size: 513 * 1024 * 1024 })).toMatch(/512 MB/);
        expect(validateVideoFile({ name: "notes.txt", type: "text/plain", size: 10 })).toMatch(/video file/i);
        expect(validateVideoFile({ name: "song.mp3", type: "audio/mpeg", size: 10 })).toMatch(/video file/i);
    });

    it("names the output after the source video", () => {
        expect(gifFileName("clip.mp4")).toBe("clip.gif");
        expect(gifFileName("my.trip.mov")).toBe("my.trip.gif");
        expect(gifFileName("")).toBe("video.gif");
        expect(gifFileName(".hidden")).toBe("video.gif");
    });
});
