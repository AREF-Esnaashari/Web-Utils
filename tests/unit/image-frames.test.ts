import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { applyFilter, type RgbaImage } from "@/lib/image/filters";
import { buildIco, SOCIAL_SIZES } from "@/lib/image/frames";
import { argon2Hash, argon2Verify, bcryptHash, bcryptVerify, initSync } from "@/wasm/pkg/kdf/kdf.js";

function solid(w: number, h: number, rgba: [number, number, number, number]): RgbaImage {
    const pixels = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < pixels.length; i += 4) pixels.set(rgba, i);
    return { width: w, height: h, pixels };
}
const px = (img: RgbaImage, i: number) => Array.from(img.pixels.slice(i * 4, i * 4 + 4));

describe("frames", () => {
    it("crops to a ratio", () => {
        expect(applyFilter("crop-ratio", solid(400, 300, [0, 0, 0, 255]), { ratio: "16:9" })).toMatchObject({ width: 400, height: 225 });
        expect(applyFilter("crop-ratio", solid(400, 300, [0, 0, 0, 255]), { ratio: "1:1" })).toMatchObject({ width: 300, height: 300 });
        expect(() => applyFilter("crop-ratio", solid(4, 4, [0, 0, 0, 255]), { ratio: "x" })).toThrow();
    });
    it("fills transparency with a background", () => {
        expect(px(applyFilter("background", solid(1, 1, [0, 0, 0, 0]), { color: "#ff0000" }), 0)).toEqual([255, 0, 0, 255]);
        expect(px(applyFilter("background", solid(1, 1, [0, 0, 255, 255]), { color: "#ff0000" }), 0)).toEqual([0, 0, 255, 255]);
    });
    it("draws window chrome above the screenshot", () => {
        const out = applyFilter("window", solid(200, 100, [10, 20, 30, 255]), { style: "mac", margin: 0 });
        expect(out.width).toBe(200);
        expect(out.height).toBeGreaterThan(100);
        expect(px(out, (out.height - 1) * out.width + 100)).toEqual([10, 20, 30, 255]);
        const browser = applyFilter("window", solid(200, 100, [0, 0, 0, 255]), { style: "browser", margin: 0 });
        expect(browser.height).toBeGreaterThan(out.height);
    });
    it("builds device mockups and halves", () => {
        const phone = applyFilter("device", solid(100, 200, [9, 9, 9, 255]), { device: "phone" });
        expect(phone.width).toBe(108);
        expect(phone.pixels[3]).toBe(0);
        expect(applyFilter("device", solid(100, 60, [9, 9, 9, 255]), { device: "laptop" }).width).toBeGreaterThan(100);
        expect(applyFilter("split", solid(5, 4, [0, 0, 0, 255]), { part: "left" })).toMatchObject({ width: 3, height: 4 });
        expect(applyFilter("split", solid(5, 4, [0, 0, 0, 255]), { part: "bottom" })).toMatchObject({ width: 5, height: 2 });
    });
    it("resizes to social presets and profile pictures", () => {
        const [w, h] = SOCIAL_SIZES["youtube-thumbnail"];
        expect(applyFilter("social", solid(2000, 2000, [1, 2, 3, 255]), { preset: "youtube-thumbnail" })).toMatchObject({ width: w, height: h });
        const padded = applyFilter("social", solid(100, 100, [0, 0, 0, 255]), { preset: "x-header", fit: "pad", background: "#ffffff" });
        expect(px(padded, 0)).toEqual([255, 255, 255, 255]);
        const avatar = applyFilter("profile", solid(300, 200, [50, 60, 70, 255]), { size: 100, ring: 0 });
        expect([avatar.width, avatar.height]).toEqual([100, 100]);
        expect(avatar.pixels[3]).toBe(0);
        expect(px(avatar, 50 * 100 + 50)).toEqual([50, 60, 70, 255]);
    });
    it("simulates colour vision deficiency", () => {
        const red = solid(1, 1, [255, 0, 0, 255]);
        expect(px(applyFilter("cvd", red, { type: "achromatopsia" }), 0).slice(0, 3).every((v, _, a) => v === a[0])).toBe(true);
        expect(px(applyFilter("cvd", red, { severity: 0 }), 0)).toEqual([255, 0, 0, 255]);
        expect(() => applyFilter("cvd", red, { type: "x" })).toThrow();
    });
});

describe("ico", () => {
    it("packs PNG entries with a directory", () => {
        const ico = buildIco([{ size: 16, png: new Uint8Array([1, 2, 3]) }, { size: 256, png: new Uint8Array([4]) }]);
        const view = new DataView(ico.buffer);
        expect([view.getUint16(0, true), view.getUint16(2, true), view.getUint16(4, true)]).toEqual([0, 1, 2]);
        expect([ico[6], ico[22]]).toEqual([16, 0]);
        expect(view.getUint32(6 + 12, true)).toBe(38);
        expect(Array.from(ico.slice(38))).toEqual([1, 2, 3, 4]);
        expect(() => buildIco([])).toThrow();
    });
});

describe("kdf wasm crate", () => {
    initSync({ module: readFileSync(join(process.cwd(), "wasm/pkg/kdf/kdf_bg.wasm")) });
    it("hashes and verifies bcrypt", () => {
        const hash = bcryptHash("hunter2", 4, new Uint8Array(16).fill(1));
        expect(hash).toMatch(/^\$2b\$04\$.{53}$/);
        expect(bcryptVerify("hunter2", hash)).toBe(true);
        expect(bcryptVerify("hunter3", hash)).toBe(false);
        expect(() => bcryptHash("x", 4, new Uint8Array(3))).toThrow();
    });
    it("matches the Argon2id reference encoding", () => {
        const hash = argon2Hash("password", new TextEncoder().encode("somesalt"), "argon2id", 64, 2, 1, 32);
        expect(hash.startsWith("$argon2id$v=19$m=64,t=2,p=1$c29tZXNhbHQ$")).toBe(true);
        expect(argon2Verify("password", hash)).toBe(true);
        expect(argon2Verify("nope", hash)).toBe(false);
    });
});
