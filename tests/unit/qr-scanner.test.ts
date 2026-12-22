import { describe, expect, it, vi } from "vitest";
import { runCatalogTool } from "@/lib/catalog/ops";
import { generateQrMatrix } from "@/lib/qr-code";
import {
    decodeQrRgbaWithZxing,
    detectNativeQrSupport,
    parseQrPayload,
    rgbaToLuminance,
    validateQrImageFile,
} from "@/lib/qr-scanner";

/** Renders a boolean QR matrix from generateQrMatrix into a crisp RGBA buffer. */
function renderQrMatrixRgba(
    matrix: boolean[][],
    moduleSize = 6,
    quietModules = 4,
    inverted = false,
): { rgba: Uint8ClampedArray; width: number; height: number } {
    const count = matrix.length;
    const totalModules = count + quietModules * 2;
    const size = totalModules * moduleSize;
    const rgba = new Uint8ClampedArray(size * size * 4);
    const bg = inverted ? 0 : 255;
    const fg = inverted ? 255 : 0;

    for (let i = 0; i < rgba.length; i += 4) {
        rgba[i] = bg;
        rgba[i + 1] = bg;
        rgba[i + 2] = bg;
        rgba[i + 3] = 255;
    }

    for (let row = 0; row < count; row++) {
        for (let col = 0; col < count; col++) {
            if (!matrix[row][col]) continue;
            const y0 = (row + quietModules) * moduleSize;
            const x0 = (col + quietModules) * moduleSize;
            for (let dy = 0; dy < moduleSize; dy++) {
                for (let dx = 0; dx < moduleSize; dx++) {
                    const offset = ((y0 + dy) * size + (x0 + dx)) * 4;
                    rgba[offset] = fg;
                    rgba[offset + 1] = fg;
                    rgba[offset + 2] = fg;
                    rgba[offset + 3] = 255;
                }
            }
        }
    }

    return { rgba, width: size, height: size };
}

describe("qr code scanner helpers and decoder", () => {
    it("decodes real URL, Wi-Fi, and plain-text QR matrices via ZXing fallback", async () => {
        const samples = [
            "https://webutils.site/qr-code-scanner?ref=unit",
            "WIFI:T:WPA;S:Studio\\:Guest;P:secret\\;pass;H:true;;",
            "INVENTORY-2026-0094",
        ];

        for (const text of samples) {
            const matrix = generateQrMatrix(text);
            const { rgba, width, height } = renderQrMatrixRgba(matrix);
            const hit = await decodeQrRgbaWithZxing(rgba, width, height);
            expect(hit, `failed decoding QR for ${text}`).not.toBeNull();
            expect(hit?.rawValue).toBe(text);
            expect(hit?.engine).toBe("zxing");
        }
    });

    it("decodes inverted (light-on-dark) QR codes when tryInverted is enabled and returns null on blank frames", async () => {
        const matrix = generateQrMatrix("https://example.org/dark-theme");
        const { rgba, width, height } = renderQrMatrixRgba(matrix, 6, 4, true);

        const hit = await decodeQrRgbaWithZxing(rgba, width, height, { tryInverted: true });
        expect(hit?.rawValue).toBe("https://example.org/dark-theme");

        const blank = new Uint8ClampedArray(160 * 160 * 4).fill(255);
        expect(await decodeQrRgbaWithZxing(blank, 160, 160)).toBeNull();
    });

    it("classifies URL, Wi-Fi, OTPAuth, vCard, Email, Phone, SMS, Geo, JSON, and safe vs unsafe URIs", () => {
        const url = parseQrPayload("https://webutils.site/docs?v=1");
        expect(url.kind).toBe("url");
        expect(url.safeUrl).toBe("https://webutils.site/docs?v=1");

        // Unsafe URI schemes must never produce a clickable safeUrl.
        const unsafe = parseQrPayload("javascript:alert(1)");
        expect(unsafe.kind).toBe("text");
        expect(unsafe.safeUrl).toBeNull();

        const wifi = parseQrPayload("WIFI:T:WPA;S:My\\;Net;P:pa\\:ss\\\\word;H:true;;");
        expect(wifi.kind).toBe("wifi");
        expect(wifi.fields).toEqual([
            { label: "Network (SSID)", value: "My;Net" },
            { label: "Security", value: "WPA" },
            { label: "Password", value: "pa:ss\\word" },
            { label: "Hidden SSID", value: "Yes" },
        ]);

        const otp = parseQrPayload("otpauth://totp/WebUtils:user@example.com?issuer=WebUtils&digits=6&period=30");
        expect(otp.kind).toBe("otpauth");
        expect(otp.fields.some((f) => f.label === "Issuer" && f.value === "WebUtils")).toBe(true);

        const vcard = parseQrPayload("BEGIN:VCARD\nFN:Ada Lovelace\nORG:Analytical Engine\nTEL:+15550199\nEMAIL:ada@example.org\nEND:VCARD");
        expect(vcard.kind).toBe("vcard");
        expect(vcard.fields.some((f) => f.label === "Email" && f.value === "ada@example.org")).toBe(true);

        expect(parseQrPayload("mailto:hi@example.com?subject=Hello").kind).toBe("email");
        expect(parseQrPayload("tel:+15551234567").kind).toBe("phone");
        expect(parseQrPayload("smsto:+15551234567:Check in").kind).toBe("sms");
        expect(parseQrPayload("geo:37.7749,-122.4194").kind).toBe("geo");
        expect(parseQrPayload('{"sku":"A-10","qty":3}').kind).toBe("json");
    });

    it("validates image files (PNG, JPEG, WebP, SVG), empty files, unsupported types, and 20 MB limit", () => {
        expect(validateQrImageFile({ name: "qr.png", type: "image/png", size: 1024 }).valid).toBe(true);
        expect(validateQrImageFile({ name: "qr.svg", type: "image/svg+xml", size: 512 }).valid).toBe(true);
        expect(validateQrImageFile({ name: "qr.webp", type: "", size: 2048 }).valid).toBe(true);
        expect(validateQrImageFile({ name: "empty.png", type: "image/png", size: 0 }).valid).toBe(false);
        expect(validateQrImageFile({ name: "large.jpg", type: "image/jpeg", size: 22 * 1024 * 1024 }).valid).toBe(false);
        expect(validateQrImageFile({ name: "archive.zip", type: "application/zip", size: 512 }).valid).toBe(false);
    });

    it("converts transparent and opaque RGBA pixels into grayscale luminance", () => {
        const rgba = new Uint8ClampedArray([
            0, 0, 0, 255,
            0, 0, 0, 0,
        ]);
        expect(Array.from(rgbaToLuminance(rgba, 2, 1))).toEqual([0, 255]);
        expect(() => rgbaToLuminance(new Uint8ClampedArray(2), 2, 2)).toThrow(/shorter/i);
    });

    it("feature-detects native BarcodeDetector qr_code support safely", async () => {
        expect(await detectNativeQrSupport()).toEqual({ available: false });

        class FakeBarcodeDetector {
            static getSupportedFormats = vi.fn(async () => ["ean_13", "qr_code"]);
        }
        vi.stubGlobal("BarcodeDetector", FakeBarcodeDetector);
        try {
            expect(await detectNativeQrSupport()).toEqual({ available: true });
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it("inspects QR payloads when called through runCatalogTool('qr-code-scanner')", async () => {
        const res = await runCatalogTool("qr-code-scanner", {
            files: [],
            text: "WIFI:T:WPA;S:Guest;P:pass1234;;",
            fields: {},
        });
        expect(res.text).toContain("Type: Wi-Fi Network");
        expect(res.text).toContain("Network (SSID): Guest");
        await expect(
            runCatalogTool("qr-code-scanner", { files: [], text: "", fields: {} }),
        ).rejects.toThrow(/QR code image|payload/i);
    });
});
