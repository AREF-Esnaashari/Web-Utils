import { describe, expect, it } from "vitest";
import { combineOptionsFromFields, combinedFileName, MAX_COMBINE_SIDE, planCombine } from "@/lib/image-combine";

describe("Image Combiner layout", () => {
    it("defaults to side by side with no gap, centring the shorter image", () => {
        const layout = planCombine({ width: 100, height: 50 }, { width: 40, height: 80 }, combineOptionsFromFields({}));
        expect(layout.width).toBe(140);
        expect(layout.height).toBe(80);
        expect(layout.placements[0]).toEqual({ x: 0, y: 15, width: 100, height: 50, alpha: 1 });
        expect(layout.placements[1]).toEqual({ x: 100, y: 0, width: 40, height: 80, alpha: 1 });
    });

    it("adds the gap between side-by-side images", () => {
        const layout = planCombine({ width: 10, height: 10 }, { width: 10, height: 10 }, combineOptionsFromFields({ gap: "5" }));
        expect(layout.width).toBe(25);
        expect(layout.placements[1].x).toBe(15);
    });

    it("stacks images top to bottom and centres the narrower one", () => {
        const layout = planCombine({ width: 30, height: 10 }, { width: 10, height: 20 }, combineOptionsFromFields({ mode: "stacked", gap: "2" }));
        expect([layout.width, layout.height]).toEqual([30, 32]);
        expect(layout.placements[0]).toMatchObject({ x: 0, y: 0 });
        expect(layout.placements[1]).toMatchObject({ x: 10, y: 12 });
    });

    it("overlays the second image centred at the chosen opacity and ignores the gap", () => {
        const layout = planCombine({ width: 100, height: 100 }, { width: 50, height: 20 }, combineOptionsFromFields({ mode: "overlay", opacity: "25", gap: "40" }));
        expect([layout.width, layout.height]).toEqual([100, 100]);
        expect(layout.placements[0]).toMatchObject({ x: 0, y: 0, alpha: 1 });
        expect(layout.placements[1]).toMatchObject({ x: 25, y: 40, alpha: 0.25 });
    });

    it("accepts the opacity boundaries 0 and 100", () => {
        expect(combineOptionsFromFields({ opacity: "0" }).opacity).toBe(0);
        expect(combineOptionsFromFields({ opacity: "100" }).opacity).toBe(100);
    });

    it("rejects an unknown mode", () => {
        expect(() => combineOptionsFromFields({ mode: "diagonal" })).toThrow("Mode must be");
    });

    it("rejects invalid gap and opacity values", () => {
        expect(() => combineOptionsFromFields({ gap: "-1" })).toThrow("Gap");
        expect(() => combineOptionsFromFields({ gap: "2.5" })).toThrow("Gap");
        expect(() => combineOptionsFromFields({ gap: "1001" })).toThrow("Gap");
        expect(() => combineOptionsFromFields({ opacity: "101" })).toThrow("opacity");
        expect(() => combineOptionsFromFields({ opacity: "abc" })).toThrow("opacity");
    });

    it("rejects unreadable image sizes", () => {
        expect(() => planCombine({ width: 0, height: 10 }, { width: 10, height: 10 })).toThrow("first image");
        expect(() => planCombine({ width: 10, height: 10 }, { width: 10, height: Number.NaN })).toThrow("second image");
    });

    it("refuses outputs larger than a browser canvas", () => {
        expect(() => planCombine({ width: MAX_COMBINE_SIDE, height: 10 }, { width: 10, height: 10 })).toThrow("too large");
    });

    it("reads sizes exposed as getters, like ImageBitmap", () => {
        class Bitmap {
            constructor(private readonly w: number, private readonly h: number) {}
            get width() {
                return this.w;
            }
            get height() {
                return this.h;
            }
        }
        const layout = planCombine(new Bitmap(10, 20), new Bitmap(30, 40));
        expect(layout.placements[0]).toMatchObject({ width: 10, height: 20 });
        expect(layout.placements[1]).toMatchObject({ x: 10, width: 30, height: 40 });
    });

    it("names the PNG after both inputs", () => {
        expect(combinedFileName("before.jpg", "after.webp")).toBe("before-after-combined.png");
        expect(combinedFileName(".png", "")).toBe("image-1-image-2-combined.png");
    });
});
