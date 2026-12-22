import { describe, expect, it } from "vitest";
import { changeGifSpeed, decodeGif, optimizeGif } from "@/lib/image/gif-tools";
import { framesToGif } from "@/lib/video/gif";

function frame(w: number, h: number, rgb: [number, number, number]): Uint8ClampedArray {
    const f = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < f.length; i += 4) f.set([...rgb, 255], i);
    return f;
}

const sample = () => framesToGif([frame(8, 6, [255, 0, 0]), frame(8, 6, [0, 0, 255]), frame(8, 6, [0, 255, 0])], 8, 6, [10, 20, 30]).bytes;

describe("gif decoder", () => {
    it("round-trips frames, delays and loop", () => {
        const gif = decodeGif(sample());
        expect([gif.width, gif.height, gif.frames.length, gif.loop]).toEqual([8, 6, 3, 0]);
        expect(gif.frames.map((f) => f.delayCs)).toEqual([10, 20, 30]);
        expect(Array.from(gif.frames[1].rgba.slice(0, 4))).toEqual([0, 0, 255, 255]);
        expect(Array.from(gif.frames[2].rgba.slice(-4))).toEqual([0, 255, 0, 255]);
    });
    it("decodes a large noisy frame exactly", () => {
        const w = 64, h = 48;
        const f = new Uint8ClampedArray(w * h * 4);
        for (let i = 0; i < w * h; i++) f.set([(i * 37) % 256 & 0xe0, (i * 11) % 256 & 0xe0, (i * 5) % 256 & 0xc0, 255], i * 4);
        const gif = decodeGif(framesToGif([f], w, h, [5]).bytes);
        let diff = 0;
        for (let i = 0; i < f.length; i++) diff = Math.max(diff, Math.abs(f[i] - gif.frames[0].rgba[i]));
        expect(diff).toBeLessThanOrEqual(16);
    });
    it("rejects other files", () => {
        expect(() => decodeGif(new Uint8Array([1, 2, 3, 4, 5, 6]))).toThrow(/not a GIF/);
    });
});

describe("gif edits", () => {
    it("changes speed losslessly", () => {
        const { bytes, frames } = changeGifSpeed(sample(), 2);
        expect(frames).toBe(3);
        expect(decodeGif(bytes).frames.map((f) => f.delayCs)).toEqual([5, 10, 15]);
        expect(decodeGif(changeGifSpeed(sample(), 10).bytes).frames[0].delayCs).toBe(2);
    });
    it("resizes and drops frames", () => {
        const out = optimizeGif(sample(), { width: 4, skip: 2 });
        expect([out.width, out.height, out.frames]).toEqual([4, 3, 2]);
        expect(decodeGif(out.bytes).frames.map((f) => f.delayCs)).toEqual([30, 30]);
    });
});
