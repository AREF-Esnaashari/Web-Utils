import { describe, expect, it } from "vitest";
import { applyAdjustments, type ImageAdjustments } from "@/lib/image/ops";

const IDENTITY: ImageAdjustments = {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    grayscale: false,
    sepia: false,
    invert: true,
};

describe("performance baseline", () => {
    it("records image-filter time for a 256×256 buffer (log only, no duration gate)", () => {
        const pixels = new Uint8ClampedArray(256 * 256 * 4);
        for (let i = 0; i < pixels.length; i++) pixels[i] = i % 256;
        const t0 = performance.now();
        const out = applyAdjustments(256, 256, pixels.buffer, IDENTITY);
        const ms = performance.now() - t0;
        // Trend signal for local/CI logs. Do not assert a millisecond cap:
        // GitHub-hosted runners vary too much for a stable threshold.
        console.log(`perf image-ops 256x256 invert: ${ms.toFixed(2)} ms`);
        expect(out.byteLength).toBe(pixels.byteLength);
        expect(ms).toBeGreaterThanOrEqual(0);
    });
});
