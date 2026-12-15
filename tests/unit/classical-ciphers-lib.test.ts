import { describe, expect, it } from "vitest";
import { atbash, caesar, caesarBruteForce, cipherFromFields, parseShift, rot13, vigenere } from "@/lib/classical-ciphers";
import { classicalCiphers } from "@/lib/tools/text";

describe("classical ciphers library", () => {
    it("encrypts and decrypts Caesar with any whole shift", () => {
        expect(caesar("Hello, World!", 3)).toBe("Khoor, Zruog!");
        expect(caesar("Khoor, Zruog!", 3, "decrypt")).toBe("Hello, World!");
        expect(caesar("abc", -1)).toBe("zab");
        expect(caesar("abc", -27)).toBe("zab");
        expect(caesar("xyz", 29)).toBe("abc");
    });

    it("round-trips every shift", () => {
        const text = "The quick brown fox jumps over 13 lazy dogs.";
        for (let shift = -30; shift <= 30; shift += 1) {
            expect(caesar(caesar(text, shift), shift, "decrypt")).toBe(text);
        }
    });

    it("applies self-inverse ROT13 and Atbash", () => {
        expect(rot13("Hello")).toBe("Uryyb");
        expect(rot13(rot13("Hello"))).toBe("Hello");
        expect(atbash("Abc xyz!")).toBe("Zyx cba!");
        expect(atbash(atbash("Wizard"))).toBe("Wizard");
    });

    it("encrypts and decrypts Vigenère, skipping non-letters in the key stream", () => {
        expect(vigenere("ATTACK AT DAWN", "LEMON")).toBe("LXFOPV EF RNHR");
        expect(vigenere("LXFOPV EF RNHR", "lemon", "decrypt")).toBe("ATTACK AT DAWN");
        expect(vigenere("attack", "L-E M")).toBe(vigenere("attack", "LEM"));
        expect(() => vigenere("text", "123")).toThrow("keyword");
    });

    it("validates the shift", () => {
        expect(parseShift("", 3)).toBe(3);
        expect(parseShift("-5")).toBe(-5);
        expect(() => parseShift("1.5")).toThrow("whole number");
        expect(() => parseShift("abc")).toThrow("whole number");
    });

    it("lists all 25 Caesar decryptions", () => {
        const options = caesarBruteForce("Khoor");
        expect(options).toHaveLength(25);
        expect(options.find((option) => option.shift === 3)?.text).toBe("Hello");
    });

    it("handles field-based calls used by the catalog and text API", () => {
        expect(cipherFromFields("Hello", {})).toBe("Uryyb");
        expect(cipherFromFields("Khoor", { cipher: "caesar", mode: "decrypt", a: "3" })).toBe("Hello");
        expect(cipherFromFields("abc", { cipher: "atbash" })).toBe("zyx");
        expect(() => cipherFromFields("abc", { cipher: "enigma" })).toThrow("Cipher must be");
        expect(() => cipherFromFields("abc", { mode: "scramble" })).toThrow("Mode must be");
        expect(() => classicalCiphers("abc", { a: "x" })).toThrow("whole number");
        expect(classicalCiphers("abc", { a: "-1" })).toBe("zab");
    });
});
