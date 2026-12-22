import { describe, expect, it } from "vitest";
import { formatJson, formatLineBreaks, formatXmlTool, formatYaml, lineCol, qrPayload } from "@/lib/dev-formatters";
import { lookupMime } from "@/lib/file-formats";
import { calculateIdealWeight, idealWeights } from "@/lib/ideal-weight";
import { argon2Tool, bcryptTool } from "@/lib/password-hashing";
import { italicText, smallCapsText, strikethroughText, upsideDownText } from "@/lib/text-styles";

describe("ideal weight", () => {
    it("matches the published formulas", () => {
        const w = idealWeights(177.8, "male");
        expect(w.Devine).toBeCloseTo(50 + 2.3 * 10, 5);
        expect(w.Hamwi).toBeCloseTo(48 + 2.7 * 10, 5);
        expect(idealWeights(152.4, "female").Robinson).toBeCloseTo(49, 5);
        const r = calculateIdealWeight({ units: "metric", sex: "male", cm: "177.8" });
        expect(r.ok && r.rows[1].value).toBe("73 kg");
        expect(calculateIdealWeight({ units: "metric", cm: "90" }).ok).toBe(false);
        expect(calculateIdealWeight({ units: "metric", cm: "abc" }).ok).toBe(false);
    });
});

describe("text styles", () => {
    it("maps letters to Unicode styles", () => {
        expect(italicText("ab")).toBe("𝑎𝑏");
        expect(italicText("a", { weight: "bold" })).toBe("𝒂");
        expect(smallCapsText("abc")).toBe("ᴀʙᴄ");
        expect(strikethroughText("ab")).toBe("a̶b̶");
        expect(strikethroughText("a b", { style: "slash" })).toBe("a\u0338 b\u0338");
        expect(upsideDownText("ab")).toBe("qɐ");
        expect(italicText("")).toBe("");
    });
    it("keeps paragraph gaps for social apps", () => {
        expect(formatLineBreaks("one\n\n\ntwo\nthree")).toBe("one\n\u2800\ntwo\nthree");
        expect(formatLineBreaks("a\n\nb", { mode: "join" })).toBe("a b");
        expect(formatLineBreaks("a\nb", { mode: "double" })).toBe("a\n\nb");
    });
});

describe("formatters", () => {
    it("formats JSON and reports positions", () => {
        expect(formatJson({ json: '{"b":1,"a":[1,2]}', sort: "yes" })).toBe('{\n  "a": [\n    1,\n    2\n  ],\n  "b": 1\n}');
        expect(formatJson({ json: '{ "a": 1 }', mode: "minify" })).toBe('{"a":1}');
        expect(() => formatJson({ json: '{\n  "a": 1,\n}' })).toThrow(/line 3, column 1/);
        expect(lineCol("ab\ncd", 4)).toEqual({ line: 2, col: 2 });
    });
    it("formats XML and YAML", async () => {
        expect(formatXmlTool({ xml: "<a><b>1</b></a>" })).toContain("\n  <b>1</b>\n");
        expect(() => formatXmlTool({ xml: "<a><b></a>" })).toThrow(/Invalid XML/);
        expect(await formatYaml({ yaml: "a: 1\nb: [x, y]" })).toBe("a: 1\nb:\n  - x\n  - 'y'\n");
        expect(await formatYaml({ yaml: "a: 1", output: "json" })).toBe('{\n  "a": 1\n}');
        await expect(formatYaml({ yaml: "a: [1" })).rejects.toThrow(/line \d+, column \d+/);
    });
    it("builds QR payloads and MIME lookups", () => {
        expect(qrPayload({ type: "wifi", ssid: "Home;Net", password: "p:w", security: "WPA" })).toBe("WIFI:T:WPA;S:Home\\;Net;P:p\\:w;;");
        expect(qrPayload({ type: "url", text: "example.com" })).toBe("https://example.com");
        expect(() => qrPayload({ type: "wifi" })).toThrow();
        expect(lookupMime(".webp svg")).toBe(".webp  →  image/webp\n.svg  →  image/svg+xml");
        expect(lookupMime("image/png")).toContain(".png");
    });
});

describe("password hashing tools", () => {
    it("validate inputs before loading WASM", async () => {
        await expect(bcryptTool({ password: "" })).rejects.toThrow(/Enter a password/);
        await expect(argon2Tool({ password: "x", mode: "verify", hash: "nope" })).rejects.toThrow(/\$argon2/);
    });
});

describe("halftone-effect", () => {
    it("draws halftone dots", async () => {
        const { halftonePixels } = await import("@/lib/image/ops");
        const src = new Uint8ClampedArray(8 * 8 * 4).fill(128);
        const out = halftonePixels(8, 8, src.buffer, 4, 45);
        expect(out).toBeTruthy();
    });
});
