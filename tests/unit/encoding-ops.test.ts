import { describe, expect, it } from "vitest";
import { base64ToUtf8, decodeUrl, encodeUrl, hashText, utf8ToBase64 } from "@/lib/encoding-ops";

describe("encoding ops", () => {
    it("round-trips base64 including unicode", () => {
        const text = "café ☕";
        expect(base64ToUtf8(utf8ToBase64(text))).toBe(text);
    });

    it("encodes and decodes URL components", () => {
        expect(encodeUrl("a b", true)).toBe("a%20b");
        expect(decodeUrl("a%20b")).toBe("a b");
    });

    it("hashes with SHA-256", async () => {
        const digest = await hashText("abc", "SHA-256");
        expect(digest).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    });
});
