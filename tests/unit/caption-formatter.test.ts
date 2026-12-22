import { describe, expect, it } from "vitest";
import { DEFAULT_CAPTION_OPTIONS, LINE_BREAK_KEEPER, formatCaption, type CaptionOptions } from "@/lib/caption-formatter";

const opts = (over: Partial<CaptionOptions> = {}): CaptionOptions => ({ ...DEFAULT_CAPTION_OPTIONS, ...over });

describe("formatCaption", () => {
    it("trims lines, collapses blank runs and keeps spacing with an invisible character", () => {
        const r = formatCaption("  Hello   world  \r\n\r\n\r\n\nSecond line  \n\n", opts());
        expect(r.caption).toBe(`Hello world\n${LINE_BREAK_KEEPER}\nSecond line`);
        expect(r.stats.lines).toBe(3);
        expect(r.stats.words).toBe(4);
    });

    it("can leave blank lines empty and allow more of them", () => {
        const r = formatCaption("a\n\n\n\nb", opts({ preserveBlankLines: false, maxBlankLines: 2 }));
        expect(r.caption).toBe("a\n\n\nb");
    });

    it("removes all blank lines when the max is 0", () => {
        expect(formatCaption("a\n\n\nb", opts({ maxBlankLines: 0 })).caption).toBe("a\nb");
    });

    it("moves hashtags to the end and dedupes them", () => {
        const r = formatCaption("Sunny day #Beach at the #sea\n#beach #summer", opts({ moveHashtagsToEnd: true, preserveBlankLines: false }));
        expect(r.caption).toBe("Sunny day at the\n\n#Beach #sea #summer");
        expect(r.stats.hashtags).toBe(3);
    });

    it("dedupes hashtags in place without moving them", () => {
        const r = formatCaption("#a hi #A there #b", opts());
        expect(r.caption).toBe("#a hi there #b");
    });

    it("ignores HTML entities and counts mentions", () => {
        const r = formatCaption("Tom &#38; Jerry with @friend.one", opts());
        expect(r.stats.hashtags).toBe(0);
        expect(r.stats.mentions).toBe(1);
    });

    it("warns when over the character and hashtag limits", () => {
        const long = formatCaption("x".repeat(281), opts({ platform: "x" }));
        expect(long.warnings[0]).toMatch(/280 characters; this caption has 281/);
        const tags = formatCaption("#a #b", opts({ platform: "threads" }));
        expect(tags.warnings[0]).toMatch(/at most 1 hashtag;/);
    });

    it("accepts exactly the limit and builds a truncated preview", () => {
        const r = formatCaption("y".repeat(280), opts({ platform: "x" }));
        expect(r.warnings).toEqual([]);
        expect(r.truncated).toBe(false);
        const ig = formatCaption("z".repeat(200), opts());
        expect(ig.truncated).toBe(true);
        expect(ig.preview).toBe(`${"z".repeat(125)}… more`);
    });

    it("rejects empty input and bad options", () => {
        expect(() => formatCaption("  \n ", opts())).toThrow(/Paste or type/);
        expect(() => formatCaption(`${LINE_BREAK_KEEPER}\n`, opts())).toThrow(/Paste or type/);
        expect(() => formatCaption("#only", opts({ moveHashtagsToEnd: false, maxBlankLines: 9 }))).toThrow(/0 to 5/);
        expect(() => formatCaption("a", opts({ platform: "myspace" as CaptionOptions["platform"] }))).toThrow(/platform/);
    });

    it("keeps a hashtag-only caption when moving tags", () => {
        expect(formatCaption("#one #two", opts({ moveHashtagsToEnd: true })).caption).toBe("#one #two");
    });
});
