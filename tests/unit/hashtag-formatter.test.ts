import { describe, expect, it } from "vitest";
import { formatHashtags } from "@/lib/hashtag-formatter";
describe("formatHashtags", () => {
    it("formats and deduplicates tags without losing Unicode", () => {
        expect(formatHashtags("design, #Design #caf\u00e9 web_utils")).toBe("#design #caf\u00e9 #web_utils");
        expect(formatHashtags("a a", { separator: "newline", deduplicate: false })).toBe("#a\n#a");
    });
    it("rejects empty or invalid tags", () => {
        expect(() => formatHashtags(" ")).toThrow();
        expect(() => formatHashtags("abc!")).toThrow();
        expect(() => formatHashtags("123")).toThrow();
    });
});
