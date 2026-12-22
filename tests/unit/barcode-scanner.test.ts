import { describe, expect, it, vi } from "vitest";
import { generateBarcode } from "@/lib/barcode";
import {
    SCAN_BARCODE_FORMATS,
    buildBarcodeHit,
    decodeRgbaWithZxing,
    detectNativeBarcodeSupport,
    expandUpcEToUpcAData,
    normalizeBarcodeFormat,
    rgbaToLuminance,
    rotateLuminance90,
    validateDecodedCheckDigit,
    validateScanImageFile,
} from "@/lib/barcode-scanner";

/** Renders a 1D binary bar pattern (from generateBarcode) into a crisp white/black RGBA buffer. */
function renderBinaryBarcodeRgba(
    binaryPattern: string,
    moduleWidth = 3,
    barHeight = 60,
    quietModules = 10,
): { rgba: Uint8ClampedArray; width: number; height: number } {
    const width = (binaryPattern.length + quietModules * 2) * moduleWidth;
    const height = barHeight + 24;
    const rgba = new Uint8ClampedArray(width * height * 4);
    rgba.fill(255); // White background & full opaque alpha

    const yStart = 12;
    const yEnd = yStart + barHeight;
    for (let idx = 0; idx < binaryPattern.length; idx++) {
        if (binaryPattern[idx] !== "1") continue;
        const xStart = (quietModules + idx) * moduleWidth;
        for (let y = yStart; y < yEnd; y++) {
            for (let dx = 0; dx < moduleWidth; dx++) {
                const offset = (y * width + (xStart + dx)) * 4;
                rgba[offset] = 0;
                rgba[offset + 1] = 0;
                rgba[offset + 2] = 0;
                rgba[offset + 3] = 255;
            }
        }
    }

    return { rgba, width, height };
}

function rotateRgba90(
    rgba: Uint8ClampedArray,
    width: number,
    height: number,
): { rgba: Uint8ClampedArray; width: number; height: number } {
    const out = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const src = (y * width + x) * 4;
            const nx = height - 1 - y;
            const ny = x;
            const dst = (ny * height + nx) * 4;
            out[dst] = rgba[src];
            out[dst + 1] = rgba[src + 1];
            out[dst + 2] = rgba[src + 2];
            out[dst + 3] = rgba[src + 3];
        }
    }
    return { rgba: out, width: height, height: width };
}

describe("barcode scanner helpers and decoder", () => {
    it("normalizes browser and ZXing format identifiers to all 8 supported 1D formats", () => {
        expect(SCAN_BARCODE_FORMATS).toHaveLength(8);
        expect(normalizeBarcodeFormat("EAN_13")).toBe("ean_13");
        expect(normalizeBarcodeFormat("ean-8")).toBe("ean_8");
        expect(normalizeBarcodeFormat("UPC_A")).toBe("upc_a");
        expect(normalizeBarcodeFormat("upce")).toBe("upc_e");
        expect(normalizeBarcodeFormat("CODE_128")).toBe("code_128");
        expect(normalizeBarcodeFormat("code-39")).toBe("code_39");
        expect(normalizeBarcodeFormat("ITF-14")).toBe("itf");
        expect(normalizeBarcodeFormat("CODABAR")).toBe("codabar");
        expect(normalizeBarcodeFormat("qr_code")).toBeNull();
        expect(normalizeBarcodeFormat(undefined)).toBeNull();
    });

    it("validates GS1 check digits for EAN-13, EAN-8, UPC-A, UPC-E, and ITF-14", () => {
        expect(validateDecodedCheckDigit("ean_13", "4006381333931")).toMatchObject({
            applicable: true,
            valid: true,
            expectedDigit: "1",
            actualDigit: "1",
        });
        expect(validateDecodedCheckDigit("ean_13", "4006381333939")).toMatchObject({
            applicable: true,
            valid: false,
            expectedDigit: "1",
            actualDigit: "9",
        });

        expect(validateDecodedCheckDigit("ean_8", "73513537").valid).toBe(true);
        expect(validateDecodedCheckDigit("ean_8", "73513530").valid).toBe(false);

        expect(validateDecodedCheckDigit("upc_a", "036000291452").valid).toBe(true);
        expect(validateDecodedCheckDigit("upc_a", "036000291450").valid).toBe(false);

        expect(expandUpcEToUpcAData("04210007")).toBe("04200000100");
        expect(validateDecodedCheckDigit("upc_e", "04210007")).toMatchObject({
            applicable: true,
            valid: true,
            expectedDigit: "7",
        });
        expect(validateDecodedCheckDigit("upc_e", "04210005").valid).toBe(false);

        expect(validateDecodedCheckDigit("itf", "10012345678902").valid).toBe(true);
        expect(validateDecodedCheckDigit("itf", "10012345678900").valid).toBe(false);
        expect(validateDecodedCheckDigit("itf", "123456").applicable).toBe(false);
        expect(validateDecodedCheckDigit("code_128", "SKU-42").applicable).toBe(false);
    });

    it("validates image upload MIME types, extensions, empty files, and 20 MB limit", () => {
        expect(validateScanImageFile({ name: "tag.png", type: "image/png", size: 1024 })).toEqual({ valid: true });
        expect(validateScanImageFile({ name: "tag.webp", type: "", size: 2048 })).toEqual({ valid: true });
        expect(validateScanImageFile({ name: "empty.png", type: "image/png", size: 0 }).valid).toBe(false);
        expect(validateScanImageFile({ name: "huge.jpg", type: "image/jpeg", size: 25 * 1024 * 1024 }).valid).toBe(false);
        expect(validateScanImageFile({ name: "doc.pdf", type: "application/pdf", size: 500 }).valid).toBe(false);
    });

    it("decodes real EAN-13, EAN-8, UPC-A, Code 128, Code 39, and ITF-14 barcodes from RGBA buffers", async () => {
        const cases = [
            { format: "ean13" as const, expectedFormat: "ean_13" as const, value: "4006381333931" },
            { format: "ean8" as const, expectedFormat: "ean_8" as const, value: "73513537" },
            { format: "upca" as const, expectedFormat: "upc_a" as const, value: "036000291452" },
            { format: "code128" as const, expectedFormat: "code_128" as const, value: "WU-2026-847290" },
            { format: "code39" as const, expectedFormat: "code_39" as const, value: "ASSET-4092" },
            { format: "itf14" as const, expectedFormat: "itf" as const, value: "10012345678902" },
        ];

        for (const item of cases) {
            const generated = generateBarcode({ format: item.format, value: item.value });
            const { rgba, width, height } = renderBinaryBarcodeRgba(generated.binaryPattern);
            const hit = await decodeRgbaWithZxing(rgba, width, height);
            expect(hit, `failed decoding ${item.format}`).not.toBeNull();
            expect(hit?.rawValue).toBe(item.value);
            expect(hit?.format).toBe(item.expectedFormat);
            expect(hit?.engine).toBe("zxing");
        }
    });

    it("decodes rotated 90-degree barcodes and handles blank/non-barcode RGBA buffers cleanly", async () => {
        const generated = generateBarcode({ format: "code128", value: "ROTATED-90" });
        const rendered = renderBinaryBarcodeRgba(generated.binaryPattern);
        const rotated = rotateRgba90(rendered.rgba, rendered.width, rendered.height);

        const hit = await decodeRgbaWithZxing(rotated.rgba, rotated.width, rotated.height, SCAN_BARCODE_FORMATS, {
            tryRotated: true,
        });
        expect(hit?.rawValue).toBe("ROTATED-90");
        expect(hit?.format).toBe("code_128");

        const blank = new Uint8ClampedArray(200 * 80 * 4).fill(255);
        expect(await decodeRgbaWithZxing(blank, 200, 80)).toBeNull();
    });

    it("handles transparent RGBA pixels and rotates luminance matrices accurately", () => {
        const rgba = new Uint8ClampedArray([
            0, 0, 0, 255,
            0, 0, 0, 0,
        ]);
        expect(Array.from(rgbaToLuminance(rgba, 2, 1))).toEqual([0, 255]);

        const rot = rotateLuminance90(new Uint8ClampedArray([1, 2, 3, 4]), 2, 2);
        expect(rot.width).toBe(2);
        expect(rot.height).toBe(2);
        expect(Array.from(rot.data)).toEqual([3, 1, 4, 2]);
    });

    it("feature-detects BarcodeDetector gracefully when missing or partial", async () => {
        expect(await detectNativeBarcodeSupport(["ean_13"])).toMatchObject({
            available: false,
            supportsAllRequested: false,
        });

        class FakeBarcodeDetector {
            static getSupportedFormats = vi.fn(async () => ["ean_13", "qr_code"]);
        }
        vi.stubGlobal("BarcodeDetector", FakeBarcodeDetector);
        try {
            const support = await detectNativeBarcodeSupport(["ean_13", "codabar"]);
            expect(support.available).toBe(true);
            expect(support.supportedFormats).toEqual(["ean_13"]);
            expect(support.supportsAllRequested).toBe(false);

            const eanOnly = await detectNativeBarcodeSupport(["ean_13"]);
            expect(eanOnly.supportsAllRequested).toBe(true);
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it("constructs complete hit payloads with format labels and check-digit details", () => {
        const hit = buildBarcodeHit("4006381333931", "ean_13", "barcode-detector");
        expect(hit.formatLabel).toBe("EAN-13");
        expect(hit.checkDigit.valid).toBe(true);
    });
});
