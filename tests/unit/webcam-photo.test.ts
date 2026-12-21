import { describe, expect, it } from "vitest";
import {
    clampPhotoQuality,
    computePhotoCropRect,
    getPhotoFilterCss,
    photoFilename,
} from "@/lib/webcam-photo";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { isThinCatalogPath } from "@/lib/catalog";

describe("webcam-photo helpers", () => {
    it("computes centered crop rectangles for native, wide, square, and portrait ratios", () => {
        expect(computePhotoCropRect(1280, 720, "native")).toEqual({ sx: 0, sy: 0, sw: 1280, sh: 720 });
        expect(computePhotoCropRect(1280, 720, "16:9")).toEqual({ sx: 0, sy: 0, sw: 1280, sh: 720 });
        expect(computePhotoCropRect(1280, 720, "1:1")).toEqual({ sx: 280, sy: 0, sw: 720, sh: 720 });
        expect(computePhotoCropRect(1280, 720, "4:3")).toEqual({ sx: 160, sy: 0, sw: 960, sh: 720 });
        expect(computePhotoCropRect(1280, 720, "3:4")).toEqual({ sx: 370, sy: 0, sw: 540, sh: 720 });
        expect(computePhotoCropRect(720, 1280, "16:9")).toEqual({ sx: 0, sy: 437, sw: 720, sh: 405 });
    });

    it("rejects non-positive frame dimensions", () => {
        expect(() => computePhotoCropRect(0, 720, "1:1")).toThrow(/positive/);
        expect(() => computePhotoCropRect(1280, -10, "native")).toThrow(/positive/);
    });

    it("returns filter CSS strings, clamps quality, and builds filenames", () => {
        expect(getPhotoFilterCss("none")).toBe("none");
        expect(getPhotoFilterCss("bw")).toContain("grayscale");
        expect(clampPhotoQuality(0.1)).toBe(0.5);
        expect(clampPhotoQuality(1.5)).toBe(1);
        expect(clampPhotoQuality(Number.NaN)).toBe(0.92);
        expect(photoFilename("image/jpeg", new Date("2026-12-21T09:15:00Z"))).toBe(
            "webcam-photo-20261221-091500.jpg",
        );
        expect(photoFilename("image/png")).toBe("webcam-photo.png");

        expect(IMPLEMENTED_CATALOG_SLUGS.has("webcam-photo")).toBe(true);
        expect(isThinCatalogPath("/webcam-photo")).toBe(false);
    });
});
