import { describe, expect, it } from "vitest";
import {
    MAX_DIMENSION,
    SOCIAL_IMAGE_SIZES,
    SOCIAL_PLATFORMS,
    aspectRatioLabel,
    checkImageFit,
    filterSizes,
    formatSizeGuide,
    parseDimensions,
    sortFits,
    validateDimensions,
} from "@/lib/social-image-size-guide";

const fitFor = (id: string, width: number, height: number) => {
    const fit = checkImageFit({ width, height }).find((f) => f.size.id === id);
    if (!fit) throw new Error(`no size ${id}`);
    return fit;
};

describe("social image size data", () => {
    it("has unique ids, known platforms and positive whole-pixel sizes", () => {
        const ids = SOCIAL_IMAGE_SIZES.map((s) => s.id);
        expect(new Set(ids).size).toBe(ids.length);
        for (const size of SOCIAL_IMAGE_SIZES) {
            expect(SOCIAL_PLATFORMS).toContain(size.platform);
            expect(Number.isInteger(size.width) && size.width > 0).toBe(true);
            expect(Number.isInteger(size.height) && size.height > 0).toBe(true);
        }
        for (const platform of SOCIAL_PLATFORMS) expect(filterSizes({ platform }).length).toBeGreaterThan(0);
    });
});

describe("aspectRatioLabel", () => {
    it("reduces simple ratios and falls back to decimals", () => {
        expect(aspectRatioLabel(1080, 1350)).toBe("4:5");
        expect(aspectRatioLabel(1280, 720)).toBe("16:9");
        expect(aspectRatioLabel(1500, 500)).toBe("3:1");
        expect(aspectRatioLabel(1200, 630)).toBe("1.9:1");
        expect(aspectRatioLabel(1000, 1500)).toBe("2:3");
    });
});

describe("filterSizes", () => {
    it("filters by platform and by search text", () => {
        expect(filterSizes({ platform: "YouTube" }).every((s) => s.platform === "YouTube")).toBe(true);
        expect(filterSizes({ query: "banner" }).map((s) => s.id)).toEqual(expect.arrayContaining(["linkedin-banner", "youtube-banner"]));
        expect(filterSizes({ query: "1080x1920" }).length).toBeGreaterThanOrEqual(3);
        expect(filterSizes({ platform: "all" }).length).toBe(SOCIAL_IMAGE_SIZES.length);
        expect(filterSizes({ query: "no such placement" })).toEqual([]);
    });
});

describe("parseDimensions", () => {
    it("accepts common ways of writing a size", () => {
        for (const input of ["1080x1350", "1080 x 1350", "1080×1350", "1080X1350", "1080*1350", "1080, 1350", "1080 1350", " 1080x1350px "]) {
            expect(parseDimensions(input)).toEqual({ ok: true, value: { width: 1080, height: 1350 } });
        }
    });

    it("rejects empty, malformed, fractional, zero and oversized input", () => {
        expect(parseDimensions("").ok).toBe(false);
        expect(parseDimensions("big").ok).toBe(false);
        expect(parseDimensions("1080").ok).toBe(false);
        expect(parseDimensions("1080x").ok).toBe(false);
        expect(parseDimensions("-10x20").ok).toBe(false);
        const fractional = parseDimensions("10.5x20");
        expect(fractional.ok === false && fractional.error).toMatch(/whole pixels/);
        const zero = parseDimensions("0x100");
        expect(zero.ok === false && zero.error).toMatch(/at least 1/);
        const huge = parseDimensions(`${MAX_DIMENSION + 1}x10`);
        expect(huge.ok === false && huge.error).toMatch(/at most/);
    });

    it("accepts the boundaries", () => {
        expect(validateDimensions(1, 1).ok).toBe(true);
        expect(validateDimensions(MAX_DIMENSION, MAX_DIMENSION).ok).toBe(true);
        expect(validateDimensions(Number.NaN, 10).ok).toBe(false);
    });
});

describe("checkImageFit", () => {
    it("marks an exact recommended size as ready", () => {
        const fit = fitFor("instagram-portrait", 1080, 1350);
        expect(fit.status).toBe("ready");
        expect(fit.crop).toEqual({ width: 1080, height: 1350 });
    });

    it("treats a larger image with the same ratio as ready", () => {
        expect(fitFor("youtube-thumbnail", 3840, 2160).status).toBe("ready");
    });

    it("allows the small ratio tolerance (1200×630 fits a 1200×627 placement)", () => {
        expect(fitFor("linkedin-post", 1200, 630).status).toBe("ready");
    });

    it("flags the same ratio with too few pixels as needing upscaling", () => {
        const fit = fitFor("youtube-thumbnail", 640, 360);
        expect(fit.status).toBe("upscale");
        expect(fit.enoughPixels).toBe(false);
    });

    it("gives the largest centred crop for a different ratio", () => {
        // A wide 16:9 image cropped to a 4:5 portrait keeps the full height.
        const portrait = fitFor("instagram-portrait", 1920, 1080);
        expect(portrait.status).toBe("crop");
        expect(portrait.crop).toEqual({ width: 864, height: 1080 });
        expect(portrait.enoughPixels).toBe(false);
        // A tall 9:16 image cropped to 16:9 keeps the full width.
        const thumb = fitFor("youtube-thumbnail", 2160, 3840);
        expect(thumb.crop).toEqual({ width: 2160, height: 1215 });
        expect(thumb.enoughPixels).toBe(true);
    });

    it("sorts ready first, then upscale, then crops", () => {
        const order = sortFits(checkImageFit({ width: 1080, height: 1920 })).map((f) => f.status);
        expect(order[0]).toBe("ready");
        expect(order.indexOf("crop")).toBeGreaterThan(order.lastIndexOf("ready"));
    });
});

describe("formatSizeGuide", () => {
    it("lists every size, or one platform's", () => {
        expect(formatSizeGuide("").split("\n")).toHaveLength(SOCIAL_IMAGE_SIZES.length);
        const youtube = formatSizeGuide("", "youtube");
        expect(youtube).toContain("YouTube — Video thumbnail: 1280 × 720 px (16:9)");
        expect(youtube).not.toContain("Instagram");
    });

    it("checks a size against each placement", () => {
        const out = formatSizeGuide("1080x1920", "Instagram");
        expect(out.split("\n")[0]).toBe("Your image: 1080 × 1920 px (9:16)");
        expect(out).toContain("Instagram — Story / Reel (1080 × 1920): ready, same aspect ratio");
        expect(out).toContain("Instagram — Feed post (square) (1080 × 1080): crop to 1080 × 1080");
    });

    it("explains invalid sizes and platforms", () => {
        expect(() => formatSizeGuide("hello")).toThrow(/not a size/);
        expect(() => formatSizeGuide("", "Myspace")).toThrow(/Unknown platform/);
    });
});
