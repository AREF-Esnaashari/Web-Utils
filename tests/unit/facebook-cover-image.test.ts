import { afterEach, describe, expect, it, vi } from "vitest";
import { catalogSpec } from "@/lib/catalog-kind";
import { runCatalogTool } from "@/lib/catalog-ops";
import { isThinCatalogPath } from "@/lib/catalog";
import {
    DEFAULT_FACEBOOK_COVER_OPTIONS,
    FACEBOOK_COVER_PRESETS,
    MAX_SUBTITLE_LENGTH,
    MAX_TITLE_LENGTH,
    buildCoverFilename,
    computeCoverLayout,
    computeGradientLine,
    computeSafeZone,
    parseFacebookCoverOptionsFromFields,
    resolveCoverDimensions,
    validateFacebookCoverImageFile,
    validateFacebookCoverOptions,
    wrapCoverTextLines,
} from "@/lib/facebook-cover-image";

function stubCanvasAndBitmap(srcWidth: number, srcHeight: number, outputBytes = [137, 80, 78, 71]) {
    const close = vi.fn();
    const bitmap = { width: srcWidth, height: srcHeight, close };
    const createdCanvases: { width: number; height: number }[] = [];
    const fillRect = vi.fn();
    const drawImage = vi.fn();
    const fillText = vi.fn();

    vi.stubGlobal(
        "createImageBitmap",
        vi.fn(async () => bitmap),
    );

    vi.stubGlobal("document", {
        createElement: () => {
            const canvasObj = {
                width: 0,
                height: 0,
                getContext: () => ({
                    clearRect: vi.fn(),
                    fillRect,
                    drawImage,
                    fillText,
                    save: vi.fn(),
                    restore: vi.fn(),
                    createLinearGradient: () => ({ addColorStop: vi.fn() }),
                    measureText: (value: string) => ({ width: value.length * 10 }),
                    imageSmoothingEnabled: true,
                    imageSmoothingQuality: "high",
                    filter: "none",
                    fillStyle: "#000000",
                    font: "",
                    textAlign: "center",
                    textBaseline: "top",
                    shadowColor: "",
                    shadowBlur: 0,
                    shadowOffsetY: 0,
                    globalAlpha: 1,
                }),
                toBlob: (cb: (blob: Blob | null) => void, mime?: string) => {
                    cb(new Blob([new Uint8Array(outputBytes)], { type: mime ?? "image/png" }));
                },
            };
            createdCanvases.push(canvasObj);
            return canvasObj;
        },
    });

    return { close, createdCanvases, drawImage, fillRect, fillText };
}

describe("facebook cover image", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("has expected catalog spec and is not treated as thin content", () => {
        const spec = catalogSpec("facebook-cover-image");
        expect(spec.op).toBe("image");
        expect(spec.accept).toBe("image/*");
        expect(spec.ui).toBe("files");
        expect(isThinCatalogPath("/facebook-cover-image")).toBe(false);
    });

    it("resolves exact preset dimensions at 1x and 2x scale", () => {
        expect(resolveCoverDimensions("profile", 1)).toMatchObject({ width: 851, height: 315 });
        expect(resolveCoverDimensions("profile", 2)).toMatchObject({ width: 1702, height: 630 });
        expect(resolveCoverDimensions("page-hd", 1)).toMatchObject({ width: 1640, height: 624 });
        expect(resolveCoverDimensions("group", 1)).toMatchObject({ width: 1640, height: 856 });
        expect(resolveCoverDimensions("event", 1)).toMatchObject({ width: 1920, height: 1005 });

        expect(() => resolveCoverDimensions("unknown" as keyof typeof FACEBOOK_COVER_PRESETS, 1)).toThrow(
            "Unknown cover preset",
        );
        expect(() => resolveCoverDimensions("profile", 3 as 1)).toThrow("Scale must be 1 or 2.");
    });

    it("validates options, normalizes hex colors, and rejects invalid boundary inputs", () => {
        const valid = validateFacebookCoverOptions({
            backgroundColor: "  #AABBCC ",
            gradientEndColor: "#112233",
            zoom: 2.5,
            offsetX: -100,
            offsetY: 100,
            format: "jpeg",
            quality: 0.85,
        });
        expect(valid.backgroundColor).toBe("#aabbcc");
        expect(valid.zoom).toBe(2.5);

        expect(() => validateFacebookCoverOptions({ backgroundColor: "blue" })).toThrow("6-digit hex color");
        expect(() => validateFacebookCoverOptions({ textColor: "#fff" })).toThrow("6-digit hex color");
        expect(() => validateFacebookCoverOptions({ zoom: 0.5 })).toThrow("Zoom must be between 1 and 4.");
        expect(() => validateFacebookCoverOptions({ zoom: Number.NaN })).toThrow("Zoom must be between 1 and 4.");
        expect(() => validateFacebookCoverOptions({ offsetX: -101 })).toThrow(
            "Horizontal position must be between -100 and 100.",
        );
        expect(() => validateFacebookCoverOptions({ offsetY: 101 })).toThrow(
            "Vertical position must be between -100 and 100.",
        );
        expect(() => validateFacebookCoverOptions({ overlayOpacity: 0.9 })).toThrow(
            "Overlay opacity must be between 0 and 0.85.",
        );
        expect(() => validateFacebookCoverOptions({ quality: 0.05 })).toThrow(
            "Export quality must be between 0.1 and 1.",
        );
        expect(() => validateFacebookCoverOptions({ format: "bmp" as "png" })).toThrow("Output format must be");
        expect(() => validateFacebookCoverOptions({ fit: "stretch" as "cover" })).toThrow("Fit mode must be");
        expect(() => validateFacebookCoverOptions({ title: "a".repeat(MAX_TITLE_LENGTH + 1) })).toThrow(
            `Headline must be ${MAX_TITLE_LENGTH} characters or fewer.`,
        );
        expect(() => validateFacebookCoverOptions({ subtitle: "b".repeat(MAX_SUBTITLE_LENGTH + 1) })).toThrow(
            `Subtitle must be ${MAX_SUBTITLE_LENGTH} characters or fewer.`,
        );
    });

    it("computes cover, contain, and contain-blur layouts with bounded pan", () => {
        // Square 1000x1000 photo into 851x315 cover frame -> cover scales to 851x851
        const centered = computeCoverLayout(1000, 1000, 851, 315, {
            fit: "cover",
            zoom: 1,
            offsetX: 0,
            offsetY: 0,
        });
        expect(centered.backdrop).toBeNull();
        expect(centered.foreground.width).toBeCloseTo(851, 5);
        expect(centered.foreground.height).toBeCloseTo(851, 5);
        expect(centered.foreground.x).toBeCloseTo(0, 5);
        expect(centered.foreground.y).toBeCloseTo((315 - 851) / 2, 5);

        // Panning offsetY to -100 aligns top edge (y = 0); +100 aligns bottom edge (y = 315 - 851)
        const panTop = computeCoverLayout(1000, 1000, 851, 315, {
            fit: "cover",
            zoom: 1,
            offsetX: 0,
            offsetY: -100,
        });
        expect(panTop.foreground.y).toBeCloseTo(0, 5);

        const panBottom = computeCoverLayout(1000, 1000, 851, 315, {
            fit: "cover",
            zoom: 1,
            offsetX: 0,
            offsetY: 100,
        });
        expect(panBottom.foreground.y).toBeCloseTo(315 - 851, 5);

        // Contain-blur keeps foreground fitted inside 851x315 and provides a full-bleed backdrop
        const containBlur = computeCoverLayout(1000, 1000, 851, 315, {
            fit: "contain-blur",
            zoom: 1,
            offsetX: 0,
            offsetY: 0,
        });
        expect(containBlur.foreground.height).toBeCloseTo(315, 5);
        expect(containBlur.foreground.width).toBeCloseTo(315, 5);
        expect(containBlur.backdrop).not.toBeNull();
        expect(containBlur.backdrop!.width).toBeGreaterThan(851);

        expect(() =>
            computeCoverLayout(0, 100, 851, 315, DEFAULT_FACEBOOK_COVER_OPTIONS),
        ).toThrow("Dimensions must be positive.");
    });

    it("computes mobile safe-zone and avatar guide coordinates", () => {
        const profile1x = computeSafeZone("profile", 1);
        expect(profile1x.mobileRect).toEqual({
            x: (851 - 640) / 2,
            y: 0,
            width: 640,
            height: 315,
        });
        expect(profile1x.avatarCircle).toEqual({ cx: 108, cy: 295, radius: 84 });

        const profile2x = computeSafeZone("profile", 2);
        expect(profile2x.mobileRect.width).toBe(1280);
        expect(profile2x.avatarCircle?.radius).toBe(168);

        expect(computeSafeZone("group", 1).avatarCircle).toBeNull();
        expect(computeSafeZone("event", 1).avatarCircle).toBeNull();
    });

    it("computes gradient endpoints, wraps text lines, and formats filenames", () => {
        const right = computeGradientLine(851, 315, 90);
        expect(right.x0).toBeCloseTo(0, 5);
        expect(right.x1).toBeCloseTo(851, 5);
        expect(right.y0).toBeCloseTo(157.5, 5);
        expect(right.y1).toBeCloseTo(157.5, 5);

        expect(wrapCoverTextLines("Hello world from Web Utils", 12)).toEqual(["Hello world", "from Web", "Utils"]);
        expect(wrapCoverTextLines("   ", 20)).toEqual([]);

        expect(buildCoverFilename("Summer Photo.JPG", "profile", 851, 315, "jpeg")).toBe(
            "summer-photo-profile-851x315.jpg",
        );
        expect(buildCoverFilename("   ", "event", 1920, 1005, "png")).toBe("facebook-cover-event-1920x1005.png");
    });

    it("validates image files and field parsing", () => {
        expect(() => validateFacebookCoverImageFile(undefined)).toThrow("Add an image first.");
        const emptyFile = new File([], "empty.png", { type: "image/png" });
        expect(() => validateFacebookCoverImageFile(emptyFile)).toThrow("empty");

        const textFile = new File(["hello"], "notes.txt", { type: "text/plain" });
        expect(() => validateFacebookCoverImageFile(textFile)).toThrow("Unsupported file");

        const validFile = new File(["img"], "banner.webp", { type: "image/webp" });
        expect(validateFacebookCoverImageFile(validFile)).toBe(validFile);

        const parsed = parseFacebookCoverOptionsFromFields(
            { preset: "group", scale: "2", format: "webp", quality: "0.8" },
            "Community Launch",
        );
        expect(parsed.preset).toBe("group");
        expect(parsed.scale).toBe(2);
        expect(parsed.format).toBe("webp");
        expect(parsed.title).toBe("Community Launch");
    });

    it("runs facebook-cover-image through runCatalogTool with exact dimensions and cleanup", async () => {
        const { close, createdCanvases, drawImage } = stubCanvasAndBitmap(1600, 1200);
        const file = new File(["fake-image"], "team-photo.png", { type: "image/png" });

        const result = await runCatalogTool("facebook-cover-image", {
            files: [file],
            text: "Launch Week",
            fields: { preset: "profile", format: "png" },
        });

        expect(close).toHaveBeenCalledTimes(1);
        expect(createdCanvases[0].width).toBe(851);
        expect(createdCanvases[0].height).toBe(315);
        expect(drawImage).toHaveBeenCalledTimes(1);
        expect(result.files).toHaveLength(1);
        expect(result.files![0].name).toBe("team-photo-profile-851x315.png");
        expect(result.files![0].mime).toBe("image/png");
        expect(result.files![0].bytes.byteLength).toBe(4);
    });

    it("generates text-based covers and rejects completely empty runs or corrupt images", async () => {
        await expect(runCatalogTool("facebook-cover-image", { files: [], text: "", fields: {} })).rejects.toThrow(
            "Add an image or enter cover text first.",
        );

        const { createdCanvases, fillText } = stubCanvasAndBitmap(800, 600);
        const textCover = await runCatalogTool("facebook-cover-image", {
            files: [],
            text: "Open Source Summit",
            fields: { preset: "event", format: "jpeg" },
        });
        expect(createdCanvases[0].width).toBe(1920);
        expect(createdCanvases[0].height).toBe(1005);
        expect(fillText).toHaveBeenCalled();
        expect(textCover.files![0].name).toBe("facebook-cover-event-1920x1005.jpg");
        expect(textCover.files![0].mime).toBe("image/jpeg");

        vi.stubGlobal(
            "createImageBitmap",
            vi.fn(async () => {
                throw new Error("Decode failed");
            }),
        );
        const broken = new File(["bad"], "broken.png", { type: "image/png" });
        await expect(
            runCatalogTool("facebook-cover-image", { files: [broken], text: "", fields: {} }),
        ).rejects.toThrow("Could not read this image. Try a PNG, JPEG or WebP file.");
    });
});
