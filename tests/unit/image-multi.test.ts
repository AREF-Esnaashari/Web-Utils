import { describe, expect, it } from "vitest";
import { applyFilter, type RgbaImage } from "@/lib/image/filters";
import { APP_ICON_SIZES, embedMessage, extractMessage, fitSize, gridCells, placeBox, readDpi, setDpi, traceToSvg } from "@/lib/image/multi";

function solid(w: number, h: number, rgba: [number, number, number, number]): RgbaImage {
    const pixels = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < pixels.length; i += 4) pixels.set(rgba, i);
    return { width: w, height: h, pixels };
}

describe("layout maths", () => {
    it("lays out grids and boxes", () => {
        expect(gridCells(4, 210, 210, 10)).toEqual([
            { x: 10, y: 10, w: 90, h: 90 },
            { x: 110, y: 10, w: 90, h: 90 },
            { x: 10, y: 110, w: 90, h: 90 },
            { x: 110, y: 110, w: 90, h: 90 },
        ]);
        expect(gridCells(3, 300, 100, 0, 3).map((c) => c.x)).toEqual([0, 100, 200]);
        expect(() => gridCells(4, 10, 10, 20)).toThrow();
        expect(placeBox(100, 100, 20, 10, "bottom-right", 5)).toEqual([75, 85]);
        expect(placeBox(100, 100, 20, 10, "center", 0)).toEqual([40, 45]);
    });
    it("fits sizes", () => {
        expect(fitSize(4000, 3000, { mode: "max", maxSide: "1000" })).toEqual([1000, 750]);
        expect(fitSize(400, 300, { mode: "max", maxSide: "1000" })).toEqual([400, 300]);
        expect(fitSize(400, 300, { mode: "percent", percent: "50" })).toEqual([200, 150]);
        expect(fitSize(400, 300, { mode: "exact", width: "100" })).toEqual([100, 75]);
        expect(() => fitSize(1, 1, { mode: "exact" })).toThrow();
    });
    it("lists every app icon size", () => {
        expect(APP_ICON_SIZES.find((i) => i.name === "ios/icon-1024.png")?.size).toBe(1024);
        expect(new Set(APP_ICON_SIZES.map((i) => i.name)).size).toBe(APP_ICON_SIZES.length);
    });
});

describe("dpi", () => {
    it("writes PNG pHYs and JPEG JFIF density", () => {
        const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 0, 0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0, 0, 0, 0]);
        const out = setDpi(png, 300);
        expect(readDpi(out)).toBe(300);
        expect(readDpi(setDpi(out, 72))).toBe(72);
        expect(new TextDecoder("latin1").decode(setDpi(out, 72)).match(/pHYs/g)).toHaveLength(1);
        const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xdb, 0, 2]);
        const j = setDpi(jpg, 600);
        expect(readDpi(j)).toBe(600);
        expect(readDpi(setDpi(j, 150))).toBe(150);
        expect(() => setDpi(new Uint8Array([1, 2]), 300)).toThrow();
    });
});

describe("steganography", () => {
    it("hides and reveals text", () => {
        const img = solid(40, 40, [120, 130, 140, 255]);
        const hidden = embedMessage(img, "meet at 6 ✓");
        expect(extractMessage(hidden)).toBe("meet at 6 ✓");
        expect(extractMessage(img)).toBeNull();
        let maxDiff = 0;
        for (let i = 0; i < img.pixels.length; i++) maxDiff = Math.max(maxDiff, Math.abs(img.pixels[i] - hidden.pixels[i]));
        expect(maxDiff).toBeLessThanOrEqual(1);
        expect(() => embedMessage(solid(2, 2, [0, 0, 0, 255]), "too long")).toThrow();
    });
});

describe("tracing and filters", () => {
    it("traces flat colours to SVG rectangles", () => {
        const img = solid(4, 2, [255, 0, 0, 255]);
        img.pixels.set([0, 0, 255, 255], 12);
        const svg = traceToSvg(img, 8);
        expect(svg).toContain('viewBox="0 0 4 2"');
        expect(svg).toContain('<path fill="#ff0000" d="M0 0h3v1h-3zM0 1h4v1h-4z"/>');
        expect(svg).toContain('fill="#0000ff" d="M3 0h1v1h-1z"');
    });
    it("extracts signatures and builds studio frames", () => {
        const img = solid(20, 10, [255, 255, 255, 255]);
        for (let x = 5; x < 15; x++) img.pixels.set([10, 10, 10, 255], (5 * 20 + x) * 4);
        const sig = applyFilter("signature", img, {});
        expect(sig.height).toBeLessThan(5);
        expect(sig.width).toBeLessThan(14);
        expect(applyFilter("signature", img, { crop: false }).pixels[3]).toBe(0);
        expect(() => applyFilter("signature", solid(4, 4, [255, 255, 255, 255]), {})).toThrow(/No ink/);
        const st = applyFilter("studio", solid(100, 50, [0, 0, 0, 255]), { padding: 10 });
        expect([st.width, st.height]).toEqual([120, 70]);
    });
});
