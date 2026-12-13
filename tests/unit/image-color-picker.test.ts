import { afterEach, describe, expect, it, vi } from "vitest";
import { runCatalogTool } from "@/lib/catalog-ops";
import { catalogSpec } from "@/lib/catalog-kind";
import { averageHex, centerPixelHex, dominantHex, pickHex, pixelHex } from "@/lib/image-color-picker";

const RED_1X1 = new Uint8ClampedArray([255, 0, 0, 255]);

function stubCanvasAndBitmap(data: number[], width: number, height: number) {
    const close = vi.fn();
    const bitmap = { width, height, close };
    vi.stubGlobal(
        "createImageBitmap",
        vi.fn(async () => bitmap),
    );
    vi.stubGlobal("document", {
        createElement: () => ({
            width: 0,
            height: 0,
            getContext: () => ({
                drawImage: vi.fn(),
                getImageData: () => ({ data: new Uint8ClampedArray(data) }),
            }),
        }),
    });
    return { close };
}

describe("image color picker", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("has correct catalog spec", () => {
        const spec = catalogSpec("image-color-picker");
        expect(spec.op).toBe("image");
        expect(spec.accept).toBe("image/*");
        expect(spec.ui).toBe("files");
    });

    it("throws error when no file provided", async () => {
        await expect(runCatalogTool("image-color-picker", { files: [], text: "", fields: {} })).rejects.toThrow(
            "Add an image first.",
        );
    });

    it("reads #ff0000 from a 1x1 red pixel without DOM APIs", () => {
        expect(pixelHex(RED_1X1, 1, 1, 0, 0)).toBe("#ff0000");
        expect(centerPixelHex(RED_1X1, 1, 1)).toBe("#ff0000");
        expect(pickHex(RED_1X1, 1, 1)).toBe("#ff0000");
    });

    it("picks a specific pixel by coordinates and keeps alpha when translucent", () => {
        const data = new Uint8ClampedArray([
            255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 255, 0, 0, 128,
        ]);
        expect(pixelHex(data, 2, 2, 1, 0)).toBe("#00ff00");
        expect(pickHex(data, 2, 2, { x: 0, y: 1 })).toBe("#0000ff");
        expect(pixelHex(data, 2, 2, 1, 1)).toBe("#ff000080");
        // Centre defaults to floor(width/2), floor(height/2) = (1, 1).
        expect(centerPixelHex(data, 2, 2)).toBe("#ff000080");
        expect(() => pixelHex(data, 2, 2, 2, 0)).toThrow("Could not read this image.");
    });

    it("summarises the whole image with average and dominant modes", () => {
        const data = new Uint8ClampedArray([
            255, 0, 0, 255, 0, 0, 255, 255,
        ]);
        expect(averageHex(data, 2, 1)).toBe("#800080");
        expect(pickHex(data, 2, 1, { mode: "average" })).toBe("#800080");

        const mostlyRed = new Uint8ClampedArray([
            255, 0, 0, 255, 255, 0, 0, 255, 255, 0, 0, 255, 0, 0, 255, 255,
        ]);
        expect(dominantHex(mostlyRed, 4, 1)).toBe("#ff0000");
        expect(pickHex(mostlyRed, 4, 1, { mode: "dominant" })).toBe("#ff0000");
    });

    it("returns #ff0000 through runCatalogTool with a stubbed 1x1 red image and closes the bitmap", async () => {
        const { close } = stubCanvasAndBitmap([255, 0, 0, 255], 1, 1);
        const file = new File(["not-a-real-png"], "red.png", { type: "image/png" });
        const result = await runCatalogTool("image-color-picker", { files: [file], text: "", fields: {} });
        expect(result.text).toBe("#ff0000");
        expect(close).toHaveBeenCalledTimes(1);
    });

    it("honours x/y fields through runCatalogTool", async () => {
        stubCanvasAndBitmap([255, 0, 0, 255, 0, 255, 0, 255], 2, 1);
        const file = new File(["x"], "two.png", { type: "image/png" });
        const result = await runCatalogTool("image-color-picker", {
            files: [file],
            text: "",
            fields: { x: "1", y: "0" },
        });
        expect(result.text).toBe("#00ff00");
    });

    it("throws an actionable error for truncated/invalid image bytes", async () => {
        const blob = new Blob(["\x89PNG\r\n\x1a\n"], { type: "image/png" });
        const file = new File([blob], "truncated.png", { type: "image/png" });
        await expect(runCatalogTool("image-color-picker", { files: [file], text: "", fields: {} })).rejects.toThrow(
            "Could not read this image.",
        );
    });

    it("wraps decode failures from createImageBitmap as an actionable error", async () => {
        stubCanvasAndBitmap([255, 0, 0, 255], 1, 1);
        vi.stubGlobal(
            "createImageBitmap",
            vi.fn(async () => {
                throw new Error("The source image could not be decoded.");
            }),
        );
        const file = new File(["garbage"], "broken.png", { type: "image/png" });
        await expect(runCatalogTool("image-color-picker", { files: [file], text: "", fields: {} })).rejects.toThrow(
            "Could not read this image. Try a PNG, JPEG or WebP file.",
        );
    });
});
