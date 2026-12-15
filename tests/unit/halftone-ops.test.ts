import { describe, expect, it } from "vitest";
import { halftonePixels } from "@/lib/image/ops";

function rgba(width: number, height: number, fill: [number, number, number, number]): ArrayBuffer {
    const data = new Uint8ClampedArray(width * height * 4);
    for (let i = 0; i < width * height; i++) {
        data.set(fill, i * 4);
    }
    return data.buffer;
}

function values(buffer: ArrayBuffer): number[] {
    return Array.from(new Uint8ClampedArray(buffer));
}

describe("halftone effect", () => {
    it("leaves white pixels white and keeps alpha", () => {
        const out = values(halftonePixels(8, 8, rgba(8, 8, [255, 255, 255, 128]), 4, 45));
        for (let i = 0; i < out.length; i += 4) {
            expect([out[i], out[i + 1], out[i + 2], out[i + 3]]).toEqual([255, 255, 255, 128]);
        }
    });

    it("turns dark pixels into a black dot pattern on white", () => {
        const out = values(halftonePixels(8, 8, rgba(8, 8, [0, 0, 0, 255]), 4, 0));
        const inks = out.filter((_, index) => index % 4 === 0);
        expect(inks).toContain(0);
        expect(inks).toContain(255);
        expect(inks.every((value) => value === 0 || value === 255)).toBe(true);
        expect(out.filter((_, index) => index % 4 === 3).every((alpha) => alpha === 255)).toBe(true);
    });

    it("changes the screen when the angle changes", () => {
        const source = rgba(8, 8, [90, 90, 90, 255]);
        expect(values(halftonePixels(8, 8, source, 4, 0))).not.toEqual(values(halftonePixels(8, 8, source, 4, 45)));
    });

    it("clamps a non-positive dot size instead of dividing by zero", () => {
        const out = halftonePixels(4, 4, rgba(4, 4, [0, 0, 0, 255]), 0, 45);
        expect(out.byteLength).toBe(4 * 4 * 4);
        expect(values(out).some((value) => value === 0)).toBe(true);
    });

    it("does not mutate the source pixels", () => {
        const source = rgba(2, 2, [10, 20, 30, 255]);
        halftonePixels(2, 2, source, 2, 45);
        expect(values(source)).toEqual(Array.from({ length: 4 }, () => [10, 20, 30, 255]).flat());
    });
});
