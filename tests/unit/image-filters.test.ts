import { describe, expect, it } from "vitest";
import { applyFilter, blurPixels, histogram, histogramReport, imageToAscii, parseHex, type RgbaImage } from "@/lib/image/filters";
import { applyImageJob } from "@/lib/image/ops";
import { base64Report, dimensionsReport } from "@/lib/image/reports";

/** w×h image filled with one RGBA colour. */
function solid(w: number, h: number, rgba: [number, number, number, number]): RgbaImage {
    const pixels = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < pixels.length; i += 4) pixels.set(rgba, i);
    return { width: w, height: h, pixels };
}

/** 2×1 image: red then blue. */
const pair = (): RgbaImage => ({ width: 2, height: 1, pixels: new Uint8ClampedArray([255, 0, 0, 255, 0, 0, 255, 255]) });
const px = (img: RgbaImage, i: number) => Array.from(img.pixels.slice(i * 4, i * 4 + 4));

describe("colour filters", () => {
    it("grayscales, sepias and inverts", () => {
        expect(px(applyFilter("grayscale", solid(1, 1, [255, 0, 0, 255])), 0)).toEqual([76, 76, 76, 255]);
        expect(px(applyFilter("grayscale", solid(1, 1, [255, 0, 0, 255]), { amount: 0 }), 0)).toEqual([255, 0, 0, 255]);
        expect(px(applyFilter("sepia", solid(1, 1, [100, 100, 100, 255])), 0)).toEqual([135, 120, 94, 255]);
        expect(px(applyFilter("invert", solid(1, 1, [10, 20, 30, 128])), 0)).toEqual([245, 235, 225, 128]);
    });
    it("solarizes, posterizes and thresholds", () => {
        expect(px(applyFilter("solarize", solid(1, 1, [200, 50, 129, 255]), { threshold: 128 }), 0)).toEqual([55, 50, 126, 255]);
        expect(px(applyFilter("posterize", solid(1, 1, [100, 200, 30, 255]), { levels: 2 }), 0)).toEqual([0, 255, 0, 255]);
        expect(px(applyFilter("threshold", solid(1, 1, [200, 200, 200, 255]), { level: 128 }), 0)).toEqual([255, 255, 255, 255]);
    });
    it("applies gamma, hue shift, duotone and colorize", () => {
        expect(px(applyFilter("gamma", solid(1, 1, [0, 64, 255, 255]), { gamma: 2 }), 0)).toEqual([0, 128, 255, 255]);
        const shifted = px(applyFilter("hue-shift", solid(1, 1, [255, 0, 0, 255]), { degrees: 120 }), 0);
        expect(shifted.map((v) => Math.round(v))).toEqual([0, 255, 0, 255]);
        expect(px(applyFilter("duotone", solid(1, 1, [0, 0, 0, 255]), { dark: "#102030", light: "#ffffff" }), 0)).toEqual([16, 32, 48, 255]);
        expect(px(applyFilter("colorize", solid(1, 1, [0, 0, 0, 255]), { color: "#ff0000", amount: 100 }), 0)).toEqual([0, 0, 0, 255]);
        expect(() => applyFilter("colorize", solid(1, 1, [0, 0, 0, 255]), { color: "red" })).toThrow(/hex colour/);
        expect(parseHex("#abc")).toEqual([170, 187, 204]);
    });
});

describe("spatial filters", () => {
    it("blurs a sharp edge but keeps flat areas", () => {
        const edge: RgbaImage = { width: 4, height: 1, pixels: new Uint8ClampedArray([0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255, 255, 255, 255, 255, 255]) };
        const blurred = blurPixels(edge, 1);
        expect(blurred.pixels[4]).toBeGreaterThan(0);
        expect(blurred.pixels[8]).toBeLessThan(255);
        expect(px(blurPixels(solid(3, 3, [50, 60, 70, 255]), 2), 4)).toEqual([50, 60, 70, 255]);
    });
    it("finds no edges in flat images and keeps emboss flat at mid-grey", () => {
        expect(px(applyFilter("edge-detection", solid(3, 3, [90, 90, 90, 255])), 4)).toEqual([0, 0, 0, 255]);
        expect(px(applyFilter("emboss", solid(3, 3, [90, 90, 90, 255])), 4)).toEqual([128, 128, 128, 255]);
        expect(px(applyFilter("sharpen", solid(3, 3, [90, 90, 90, 255])), 4)).toEqual([90, 90, 90, 255]);
    });
    it("pixelates blocks to their average and dithers to pure black and white", () => {
        const out = applyFilter("pixelate", pair(), { size: 2 });
        expect(px(out, 0)).toEqual(px(out, 1));
        expect(px(out, 0)).toEqual([128, 0, 128, 255]);
        const d = applyFilter("dither", solid(4, 4, [128, 128, 128, 255]), { levels: 2 });
        expect(new Set(Array.from(d.pixels).filter((_, i) => i % 4 === 0))).toEqual(new Set([0, 255]));
    });
});

describe("transparency and geometry", () => {
    it("removes white and solid backgrounds", () => {
        expect(px(applyFilter("remove-white", solid(1, 1, [250, 250, 250, 255]), { threshold: 235 }), 0)[3]).toBe(0);
        expect(px(applyFilter("remove-white", solid(1, 1, [20, 20, 20, 255])), 0)[3]).toBe(255);
        expect(px(applyFilter("remove-color", pair(), { color: "#ff0000", tolerance: 10 }), 0)[3]).toBe(0);
        expect(px(applyFilter("remove-color", pair(), { color: "#ff0000", tolerance: 10 }), 1)[3]).toBe(255);
        const replaced = px(applyFilter("replace-color", pair(), { from: "#ff0000", to: "#00ff00", tolerance: 10 }), 0);
        expect(replaced[1]).toBeGreaterThan(200);
    });
    it("squares, rounds, rotates and flips", () => {
        expect(applyFilter("square", { width: 4, height: 2, pixels: new Uint8ClampedArray(32) }, { mode: "pad" })).toMatchObject({ width: 4, height: 4 });
        expect(applyFilter("square", { width: 4, height: 2, pixels: new Uint8ClampedArray(32) }, { mode: "crop" })).toMatchObject({ width: 2, height: 2 });
        const rounded = applyFilter("rounded-corners", solid(10, 10, [0, 0, 0, 255]), { radius: 100 });
        expect(px(rounded, 0)[3]).toBe(0);
        expect(px(rounded, 55)[3]).toBe(255);
        const rotated = applyFilter("rotate", pair(), { degrees: 90 });
        expect(rotated).toMatchObject({ width: 1, height: 2 });
        expect(px(rotated, 0)).toEqual([255, 0, 0, 255]);
        expect(px(applyFilter("flip", pair()), 0)).toEqual([0, 0, 255, 255]);
        expect(() => applyFilter("none", { width: 2, height: 2, pixels: new Uint8ClampedArray(4) })).toThrow(/does not match/);
    });
    it("runs through the image worker job", async () => {
        const ctx = { reportProgress: () => {} } as unknown as Parameters<typeof applyImageJob>[1];
        const res = await applyImageJob({ op: "filter", width: 2, height: 1, pixels: pair().pixels.slice().buffer, filter: "invert", params: {} }, ctx);
        expect(Array.from(new Uint8ClampedArray(res.pixels))).toEqual([0, 255, 255, 255, 255, 255, 0, 255]);
    });
});

describe("image reports", () => {
    it("builds histograms, ASCII art, dimensions and Base64", () => {
        expect(histogram(solid(2, 2, [10, 20, 30, 255])).r[10]).toBe(4);
        expect(histogramReport(solid(2, 2, [0, 0, 0, 255]))).toMatch(/dark \(under-exposed\)/);
        expect(imageToAscii(solid(20, 20, [0, 0, 0, 255]), 20, "standard", false).split("\n")[0]).toBe("@".repeat(20));
        expect(dimensionsReport(solid(1920, 1080, [0, 0, 0, 255]), { name: "a.png", size: 2048, type: "image/png" })).toMatch(/Aspect ratio: 16:9/);
        expect(base64Report(new Uint8Array([1, 2, 3]), "image/png", "dataurl")).toBe("data:image/png;base64,AQID");
        expect(base64Report(new Uint8Array([1, 2, 3]), "image/png", "css")).toBe('background-image: url("data:image/png;base64,AQID");');
    });
});
