import { describe, expect, it } from "vitest";
import {
    DEFAULT_EXTRACT_EMAILS_OPTIONS,
    extractEmailsFromText,
} from "@/lib/extract-emails";

describe("extract emails", () => {
    it("extracts addresses from prose and ignores surrounding punctuation", () => {
        const result = extractEmailsFromText(
            "Ping alice@example.com, then bob.smith+tag@mail.example.co.uk. Also <carol@sub.example.io>!",
        );
        expect(result.emails).toEqual([
            "alice@example.com",
            "bob.smith+tag@mail.example.co.uk",
            "carol@sub.example.io",
        ]);
        expect(result.text).toBe(
            "alice@example.com\nbob.smith+tag@mail.example.co.uk\ncarol@sub.example.io",
        );
        expect(result.matches).toBe(3);
        expect(result.duplicates).toBe(0);
    });

    it("removes duplicates case-insensitively by default", () => {
        const result = extractEmailsFromText("a@b.com A@B.com a@b.com");
        expect(result.emails).toEqual(["a@b.com"]);
        expect(result.matches).toBe(3);
        expect(result.duplicates).toBe(2);
    });

    it("keeps duplicates when unique is off and can lowercase", () => {
        const result = extractEmailsFromText("A@B.com a@b.com", { unique: false, lowercase: true });
        expect(result.emails).toEqual(["a@b.com", "a@b.com"]);
        expect(result.duplicates).toBe(0);
    });

    it("sorts alphabetically or by domain", () => {
        const text = "zed@b.com amy@a.com bob@b.com";
        expect(extractEmailsFromText(text, { sort: "alphabetical" }).emails).toEqual([
            "amy@a.com",
            "bob@b.com",
            "zed@b.com",
        ]);
        const mixed = "zoe@a.com amy@z.com bob@a.com";
        expect(extractEmailsFromText(mixed, { sort: "domain" }).emails).toEqual([
            "bob@a.com",
            "zoe@a.com",
            "amy@z.com",
        ]);
    });

    it("joins with the chosen separator", () => {
        expect(extractEmailsFromText("a@b.com c@d.com", { separator: "comma" }).text).toBe("a@b.com, c@d.com");
        expect(extractEmailsFromText("a@b.com c@d.com", { separator: "semicolon" }).text).toBe("a@b.com; c@d.com");
        expect(extractEmailsFromText("a@b.com c@d.com", { separator: "space" }).text).toBe("a@b.com c@d.com");
    });

    it("returns an empty list when there is nothing to extract", () => {
        const result = extractEmailsFromText("No addresses here, just version 1.2.3.");
        expect(result).toEqual({ emails: [], matches: 0, duplicates: 0, text: "" });
    });

    it("ignores lookalikes that are not complete addresses", () => {
        const result = extractEmailsFromText(
            "user@localhost user@host.c user@@example.com @example.com a@.com a@b..com",
        );
        expect(result.emails).toEqual([]);
    });

    it("rejects empty input", () => {
        expect(() => extractEmailsFromText("")).toThrow("Paste some text");
        expect(() => extractEmailsFromText("   \n\t ")).toThrow("Paste some text");
    });

    it("rejects unknown options", () => {
        expect(() => extractEmailsFromText("a@b.com", { sort: "random" as never })).toThrow('"sort"');
        expect(() => extractEmailsFromText("a@b.com", { separator: "pipe" as never })).toThrow('"separator"');
        expect(() => extractEmailsFromText("a@b.com", { unique: "yes" as never })).toThrow('"unique"');
        expect(() => extractEmailsFromText("a@b.com", { lowercase: 1 as never })).toThrow('"lowercase"');
    });

    it("handles a large input without dropping addresses", () => {
        const text = Array.from({ length: 500 }, (_, index) => `user${index}@example.com`).join("; ");
        const result = extractEmailsFromText(text);
        expect(result.emails).toHaveLength(500);
        expect(result.matches).toBe(500);
    });

    it("exposes stable defaults", () => {
        expect(DEFAULT_EXTRACT_EMAILS_OPTIONS).toEqual({
            unique: true,
            lowercase: false,
            sort: "original",
            separator: "newline",
        });
    });
});
