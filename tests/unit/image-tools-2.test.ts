import { describe, expect, it } from "vitest";
import { applyFilter, dominantColors, paletteReport, type RgbaImage } from "@/lib/image/filters";
import { metadataReport, readImageMetadata } from "@/lib/image/exif";

function solid(w: number, h: number, rgba: [number, number, number, number]): RgbaImage {
    const pixels = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < pixels.length; i += 4) pixels.set(rgba, i);
    return { width: w, height: h, pixels };
}
const px = (img: RgbaImage, i: number) => Array.from(img.pixels.slice(i * 4, i * 4 + 4));

describe("tone and colour", () => {
    it("neutralises a colour cast", () => {
        const out = applyFilter("white-balance", solid(2, 2, [160, 120, 100, 255]));
        const [r, g, b] = px(out, 0);
        expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeLessThanOrEqual(1);
    });
    it("applies levels", () => {
        expect(px(applyFilter("levels", solid(1, 1, [100, 50, 200, 255]), { black: 50, white: 150 }), 0)).toEqual([128, 0, 255, 255]);
        expect(px(applyFilter("levels", solid(1, 1, [255, 0, 0, 255]), { outBlack: 20, outWhite: 200 }), 0)).toEqual([200, 20, 20, 255]);
    });
    it("grades and rejects unknown grades", () => {
        const src = solid(1, 1, [120, 120, 120, 255]);
        expect(px(applyFilter("grade", src, { grade: "matte", amount: 0 }), 0)).toEqual([120, 120, 120, 255]);
        expect(px(applyFilter("grade", src, { grade: "matte" }), 0)[0]).toBeGreaterThan(120);
        expect(() => applyFilter("grade", src, { grade: "nope" })).toThrow(/Unknown grade/);
    });
    it("removes salt noise with the median", () => {
        const img = solid(3, 3, [10, 10, 10, 255]);
        img.pixels.set([255, 255, 255, 255], 4 * 4);
        expect(px(applyFilter("denoise", img), 4)).toEqual([10, 10, 10, 255]);
    });
    it("keys out green and keeps other colours", () => {
        const img: RgbaImage = { width: 2, height: 1, pixels: new Uint8ClampedArray([0, 255, 0, 255, 200, 50, 50, 255]) };
        const out = applyFilter("chroma-key", img, { color: "#00ff00" });
        expect(out.pixels[3]).toBe(0);
        expect(px(out, 1)).toEqual([200, 50, 50, 255]);
    });
    it("runs named effects", () => {
        expect(applyFilter("effect", solid(4, 4, [90, 120, 200, 255]), { effect: "noir" }).width).toBe(4);
        expect(() => applyFilter("effect", solid(1, 1, [0, 0, 0, 255]), { effect: "x" })).toThrow();
    });
});

describe("shape and size", () => {
    it("crops a circle with transparent corners", () => {
        const out = applyFilter("circle", solid(10, 6, [255, 0, 0, 255]));
        expect([out.width, out.height]).toEqual([6, 6]);
        expect(out.pixels[3]).toBe(0);
        expect(px(out, 3 * 6 + 3)[3]).toBe(255);
    });
    it("adds borders and polaroid frames", () => {
        const b = applyFilter("border", solid(100, 50, [0, 0, 0, 255]), { size: 10, color: "#ff0000" });
        expect([b.width, b.height]).toEqual([110, 60]);
        expect(px(b, 0)).toEqual([255, 0, 0, 255]);
        const p = applyFilter("polaroid", solid(100, 80, [0, 0, 0, 255]));
        expect(p.width).toBe(80 + 2 * 5);
        expect(p.height).toBeGreaterThan(p.width);
    });
    it("resizes by percent, max side and exact size", () => {
        const src = solid(400, 200, [30, 60, 90, 255]);
        expect(applyFilter("resize", src, { percent: 25 })).toMatchObject({ width: 100, height: 50 });
        expect(applyFilter("resize", src, { mode: "max", maxSide: 100 })).toMatchObject({ width: 100, height: 50 });
        expect(applyFilter("resize", src, { mode: "exact", width: 40 })).toMatchObject({ width: 40, height: 20 });
        expect(applyFilter("resize", src, { mode: "exact", width: 40, height: 40, keepAspect: false })).toMatchObject({ width: 40, height: 40 });
        expect(px(applyFilter("resize", src, { percent: 10 }), 0)).toEqual([30, 60, 90, 255]);
        expect(() => applyFilter("resize", src, { mode: "exact" })).toThrow();
    });
});

describe("palettes", () => {
    it("finds the dominant colours by share", () => {
        const img = solid(4, 1, [255, 0, 0, 255]);
        img.pixels.set([0, 0, 255, 255], 12);
        const colors = dominantColors(img, 2);
        expect(colors.map((c) => c.hex)).toEqual(["#ff0000", "#0000ff"]);
        expect(colors[0].share).toBeCloseTo(0.75);
        expect(paletteReport(img, 2, "css")).toContain("--color-1: #ff0000;");
        expect(JSON.parse(paletteReport(img, 2, "json"))).toEqual(["#ff0000", "#0000ff"]);
        expect(() => dominantColors(solid(1, 1, [0, 0, 0, 0]), 3)).toThrow();
    });
});

/** JPEG with an APP1 EXIF block holding Make = "Cam" and an ISO in the Exif sub-IFD. */
function jpegWithExif(): Uint8Array {
    const tiff = [
        0x49, 0x49, 0x2a, 0x00, 0x08, 0x00, 0x00, 0x00,
        0x02, 0x00,
        0x0f, 0x01, 0x02, 0x00, 0x04, 0x00, 0x00, 0x00, 0x43, 0x61, 0x6d, 0x00,
        0x69, 0x87, 0x04, 0x00, 0x01, 0x00, 0x00, 0x00, 0x26, 0x00, 0x00, 0x00,
        0x00, 0x00, 0x00, 0x00,
        0x01, 0x00,
        0x27, 0x88, 0x03, 0x00, 0x01, 0x00, 0x00, 0x00, 0x90, 0x01, 0x00, 0x00,
        0x00, 0x00, 0x00, 0x00,
    ];
    const payload = [0x45, 0x78, 0x69, 0x66, 0, 0, ...tiff];
    const len = payload.length + 2;
    return new Uint8Array([0xff, 0xd8, 0xff, 0xe1, len >> 8, len & 255, ...payload, 0xff, 0xd9]);
}

describe("metadata", () => {
    it("reads JPEG EXIF including sub-IFDs", () => {
        expect(readImageMetadata(jpegWithExif())).toEqual({ Make: "Cam", ISO: 400 });
        const report = metadataReport(jpegWithExif(), { name: "a.jpg", size: 10, type: "image/jpeg", width: 1, height: 1 });
        expect(report).toContain("Make: Cam");
        expect(report).toContain("ISO: 400");
    });
    it("reads PNG text chunks and reports files without metadata", () => {
        const enc = new TextEncoder();
        const data = [...enc.encode("Author"), 0, ...enc.encode("Ann")];
        const chunk = [0, 0, 0, data.length, ...enc.encode("tEXt"), ...data, 0, 0, 0, 0];
        const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, ...chunk]);
        expect(readImageMetadata(png)).toEqual({ Author: "Ann" });
        expect(metadataReport(new Uint8Array([1, 2, 3]), { name: "x", size: 3, type: "", width: 1, height: 1 })).toContain("No EXIF");
    });
});
