import { describe, expect, it } from "vitest";
import {
    applyAdjustments,
    cropPixels,
    flipPixels,
    resizePixels,
    rotate90,
    type ImageAdjustments,
} from "@/lib/image/ops";

const IDENTITY: ImageAdjustments = {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    grayscale: false,
    sepia: false,
    invert: false,
};

function rgba(width: number, height: number, fill: [number, number, number, number]): ArrayBuffer {
    const data = new Uint8ClampedArray(width * height * 4);
    for (let i = 0; i < width * height; i++) {
        data.set(fill, i * 4);
    }
    return data.buffer;
}

function pixel(buffer: ArrayBuffer, width: number, x: number, y: number): number[] {
    const data = new Uint8ClampedArray(buffer);
    const i = (y * width + x) * 4;
    return [data[i], data[i + 1], data[i + 2], data[i + 3]];
}

describe("image ops", () => {
    it("identity adjustments leave opaque pixels unchanged", () => {
        const source = rgba(2, 2, [40, 80, 120, 255]);
        const out = applyAdjustments(2, 2, source, IDENTITY);
        expect(pixel(out, 2, 0, 0)).toEqual([40, 80, 120, 255]);
    });

    it("invert twice returns the original colour", () => {
        const source = rgba(1, 1, [10, 20, 30, 255]);
        const once = applyAdjustments(1, 1, source, { ...IDENTITY, invert: true });
        const twice = applyAdjustments(1, 1, once, { ...IDENTITY, invert: true });
        expect(pixel(twice, 1, 0, 0)).toEqual([10, 20, 30, 255]);
    });

    it("rotates 90° clockwise and returns after four turns", () => {
        const data = new Uint8ClampedArray(2 * 2 * 4);
        data.set([255, 0, 0, 255], 0);
        let width = 2;
        let height = 2;
        let pixels: ArrayBuffer = data.buffer.slice(0);
        for (let i = 0; i < 4; i++) {
            const rotated = rotate90(width, height, pixels, true);
            width = rotated.width;
            height = rotated.height;
            pixels = rotated.pixels;
        }
        expect(pixel(pixels, 2, 0, 0)).toEqual([255, 0, 0, 255]);
    });

    it("flips horizontally twice", () => {
        const data = new Uint8ClampedArray(2 * 1 * 4);
        data.set([1, 2, 3, 255], 0);
        data.set([9, 8, 7, 255], 4);
        const once = flipPixels(2, 1, data.buffer, true);
        expect(pixel(once, 2, 0, 0)).toEqual([9, 8, 7, 255]);
        const twice = flipPixels(2, 1, once, true);
        expect(pixel(twice, 2, 0, 0)).toEqual([1, 2, 3, 255]);
    });

    it("crops to the requested fraction", () => {
        const data = new Uint8ClampedArray(4 * 4 * 4);
        data.set([5, 6, 7, 255], (1 * 4 + 1) * 4);
        const cropped = cropPixels(4, 4, data.buffer, { x: 0.25, y: 0.25, width: 0.25, height: 0.25 });
        expect(cropped.width).toBe(1);
        expect(cropped.height).toBe(1);
        expect(pixel(cropped.pixels, 1, 0, 0)).toEqual([5, 6, 7, 255]);
    });

    it("resizes a 2×2 solid colour to 4×4", () => {
        const source = rgba(2, 2, [12, 34, 56, 255]);
        const out = resizePixels(2, 2, source, 4, 4);
        expect(out.width).toBe(4);
        expect(out.height).toBe(4);
        expect(pixel(out.pixels, 4, 3, 3)).toEqual([12, 34, 56, 255]);
    });
});
