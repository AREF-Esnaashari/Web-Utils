import { describe, expect, it } from "vitest";
import { EMOJIS, EMOJI_CATEGORIES, EMOJI_SEARCH_MAX_LENGTH, applySkinTone, codePoints, htmlEntity, searchEmojis } from "@/lib/emoji-picker";

const find = (emoji: string) => {
    const entry = EMOJIS.find((e) => e.emoji === emoji);
    if (!entry) throw new Error(`missing ${emoji}`);
    return entry;
};

describe("emoji dataset", () => {
    it("has entries in every category with unique emoji and names", () => {
        for (const c of EMOJI_CATEGORIES) expect(EMOJIS.some((e) => e.category === c.id)).toBe(true);
        expect(new Set(EMOJIS.map((e) => e.emoji)).size).toBe(EMOJIS.length);
        expect(EMOJIS.every((e) => e.name && e.keywords.length > 0)).toBe(true);
        expect(EMOJIS.length).toBeGreaterThan(300);
    });
});

describe("searchEmojis", () => {
    it("returns everything for an empty query and filters by category", () => {
        expect(searchEmojis("")).toHaveLength(EMOJIS.length);
        expect(searchEmojis("  ", "flags").every((e) => e.category === "flags")).toBe(true);
    });

    it("matches names and keywords by prefix, all terms required", () => {
        expect(searchEmojis("thumbs up").map((e) => e.emoji)).toEqual(["👍"]);
        expect(searchEmojis("tada").map((e) => e.emoji)).toContain("🎉");
        expect(searchEmojis(":fire:").map((e) => e.emoji)).toContain("🔥");
        expect(searchEmojis("pizza", "animals")).toEqual([]);
    });

    it("puts an exact name match first and finds by character", () => {
        expect(searchEmojis("red heart")[0].emoji).toBe("❤️");
        expect(searchEmojis("🚀").map((e) => e.emoji)).toEqual(["🚀"]);
    });

    it("rejects oversized queries and unknown categories", () => {
        expect(() => searchEmojis("a".repeat(EMOJI_SEARCH_MAX_LENGTH + 1))).toThrow(/under 100/);
        expect(() => searchEmojis("a", "planets" as never)).toThrow(/category/);
    });
});

describe("applySkinTone", () => {
    it("adds the modifier only to supporting emoji", () => {
        expect(applySkinTone(find("👍"), "medium")).toBe("👍🏽");
        expect(applySkinTone(find("✌️"), "dark")).toBe("✌🏿");
        expect(applySkinTone(find("🧑‍💻"), "light")).toBe("🧑🏻‍💻");
        expect(applySkinTone(find("🔥"), "dark")).toBe("🔥");
        expect(applySkinTone(find("👍"), "default")).toBe("👍");
        expect(() => applySkinTone(find("👍"), "blue" as never)).toThrow(/skin tone/);
    });
});

describe("code point helpers", () => {
    it("formats code points and HTML entities", () => {
        expect(codePoints("👍🏽")).toBe("U+1F44D U+1F3FD");
        expect(codePoints("©")).toBe("U+00A9");
        expect(htmlEntity("😀")).toBe("&#x1F600;");
    });
});
