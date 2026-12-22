import { describe, expect, it } from "vitest";
import {
    DEFAULT_HASHTAG_SUGGEST_OPTIONS,
    HASHTAG_SUGGEST_MAX_LENGTH,
    joinHashtags,
    suggestHashtags,
    type HashtagSuggestOptions,
} from "@/lib/hashtag-suggester";

const opts = (over: Partial<HashtagSuggestOptions> = {}): HashtagSuggestOptions => ({ ...DEFAULT_HASHTAG_SUGGEST_OPTIONS, ...over });

describe("suggestHashtags", () => {
    it("ranks frequent keywords and keeps existing hashtags first", () => {
        const tags = suggestHashtags("Coffee shop vibes. The coffee was great and the coffee shop staff were great. #MorningRoutine", opts());
        expect(tags[0]).toMatchObject({ tag: "#MorningRoutine", source: "existing" });
        expect(tags[1].tag).toBe("#Coffee");
        expect(tags.map((t) => t.tag)).toContain("#CoffeeShop");
        expect(tags.map((t) => t.tag)).not.toContain("#The");
    });

    it("supports lower case and no phrases", () => {
        const tags = suggestHashtags("Travel photography in Lisbon", opts({ caseStyle: "lower", includePhrases: false }));
        expect(tags.map((t) => t.tag)).toEqual(["#photography", "#travel", "#lisbon"]);
    });

    it("dedupes case-insensitively and ignores URLs, emails and mentions", () => {
        const tags = suggestHashtags("Yoga yoga YOGA https://example.com/yogaclass @studio hi@mail.com", opts({ includePhrases: false }));
        expect(tags).toEqual([{ tag: "#Yoga", score: 4, source: "keyword" }]);
    });

    it("does not build phrases across punctuation or stop words", () => {
        const tags = suggestHashtags("Pizza, pasta and wine", opts());
        expect(tags.map((t) => t.tag)).not.toContain("#PizzaPasta");
        expect(tags.map((t) => t.tag)).not.toContain("#PastaWine");
    });

    it("respects count and minimum length at the boundaries", () => {
        const text = "alpha bravo charlie delta echo foxtrot golf hotel india juliet";
        expect(suggestHashtags(text, opts({ count: 1, includePhrases: false }))).toHaveLength(1);
        expect(suggestHashtags("ox yak", opts({ minLength: 2 })).map((t) => t.tag)).toContain("#Ox");
        expect(() => suggestHashtags("ox yak", opts({ minLength: 4 }))).toThrow(/No keywords/);
    });

    it("rejects empty, oversized input and bad options", () => {
        expect(() => suggestHashtags("   ", opts())).toThrow(/Paste a post/);
        expect(() => suggestHashtags("a ".repeat(HASHTAG_SUGGEST_MAX_LENGTH), opts())).toThrow(/characters or fewer/);
        expect(() => suggestHashtags("words", opts({ count: 0 }))).toThrow(/1 to 30/);
        expect(() => suggestHashtags("words", opts({ count: 31 }))).toThrow(/1 to 30/);
        expect(() => suggestHashtags("words", opts({ minLength: 1 }))).toThrow(/2 to 10/);
        expect(() => suggestHashtags("the and of", opts())).toThrow(/No keywords/);
    });

    it("joins tags with spaces or new lines", () => {
        const tags = suggestHashtags("Garden flowers", opts({ includePhrases: false }));
        expect(joinHashtags(tags)).toBe("#Flowers #Garden");
        expect(joinHashtags(tags, "newline")).toBe("#Flowers\n#Garden");
    });
});
