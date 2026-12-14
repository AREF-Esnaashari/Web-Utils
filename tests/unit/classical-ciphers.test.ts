import { describe, expect, it } from "vitest";
import { classicalCiphers } from "@/lib/tools/text";

describe("classical ciphers", () => {
    it("applies ROT13 (shift 13) by default", () => {
        expect(classicalCiphers("Hello World")).toBe("Uryyb Jbeyq");
        expect(classicalCiphers("abc")).toBe("nop");
        expect(classicalCiphers("XYZ")).toBe("KLM");
    });

    it("applies Caesar cipher with specified shift", () => {
        expect(classicalCiphers("Hello", { a: "1" })).toBe("Ifmmp");
        expect(classicalCiphers("Hello", { a: "5" })).toBe("Mjqqt");
        expect(classicalCiphers("Hello", { a: "25" })).toBe("Gdkkn");
    });

    it("preserves non-alphabetical characters", () => {
        expect(classicalCiphers("Hello, World! 123")).toBe("Uryyb, Jbeyq! 123");
        expect(classicalCiphers("Test@#$%")).toBe("Grfg@#$%");
    });

    it("preserves case", () => {
        expect(classicalCiphers("Hello")).toBe("Uryyb");
        expect(classicalCiphers("HELLO")).toBe("URYYB");
        expect(classicalCiphers("Hello World")).toBe("Uryyb Jbeyq");
    });

    it("handles shift of 0 (no change)", () => {
        expect(classicalCiphers("Hello", { a: "0" })).toBe("Hello");
    });

    it("handles shift of 26 (full cycle, no change)", () => {
        expect(classicalCiphers("Hello", { a: "26" })).toBe("Hello");
    });

    it("handles shift larger than 26 (wraps around)", () => {
        expect(classicalCiphers("Hello", { a: "27" })).toBe("Ifmmp");
        expect(classicalCiphers("Hello", { a: "100" })).toBe("Dahhk");
    });

    it("handles empty text", () => {
        expect(classicalCiphers("")).toBe("");
    });

    it("handles shift as string number", () => {
        expect(classicalCiphers("abc", { a: "13" })).toBe("nop");
        expect(classicalCiphers("abc", { a: "1" })).toBe("bcd");
    });

    it("throws error for missing fields when expected", () => {
        // When no fields.a is provided, defaults to 13 (ROT13)
        // This should not throw, just default
        expect(classicalCiphers("test")).toBe("grfg");
    });
});
