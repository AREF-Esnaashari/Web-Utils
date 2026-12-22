import { describe, expect, it } from "vitest";
import { extractHashtagsFromText, findHashtags } from "@/lib/extract-hashtags";
import { extractMentionsFromText, findMentions } from "@/lib/extract-mentions";
import { extractNumbersFromText, findNumbers, numberStats } from "@/lib/extract-numbers";
import { findPhoneNumbers, phoneDigits } from "@/lib/extract-phone-numbers";
import { extractUrlsFromText, findUrls, trimUrlEnd } from "@/lib/extract-urls";

describe("extract urls", () => {
    it("finds links and trims trailing punctuation", () => {
        const urls = findUrls("See https://example.com/a?b=1, and (http://x.org/p).");
        expect(urls).toContain("https://example.com/a?b=1");
        expect(urls).toContain("http://x.org/p");
        expect(trimUrlEnd("https://a.com/x).")).toBe("https://a.com/x");
    });
    it("dedupes and handles empty input", () => {
        expect(extractUrlsFromText("https://a.com https://a.com").items).toEqual(["https://a.com"]);
        expect(findUrls("no links here")).toEqual([]);
    });
});

describe("extract phone numbers", () => {
    it("finds numbers and skips dates", () => {
        const found = findPhoneNumbers("Call +1 (555) 123-4567 on 2026-12-22.");
        expect(found.map(phoneDigits)).toContain("+15551234567");
        expect(found.some((p) => phoneDigits(p) === "20261222")).toBe(false);
    });
});

describe("extract numbers", () => {
    it("finds decimals, negatives and separators and computes stats", () => {
        const found = findNumbers("Paid -3.5, then 1,200 and 2e3.");
        expect(found.length).toBe(3);
        const stats = numberStats(["1", "2", "3"]);
        expect(stats?.sum).toBe(6);
        expect(numberStats([])).toBeNull();
        expect(extractNumbersFromText("a 5 b 5").items).toEqual(["5"]);
    });
});

describe("extract mentions and hashtags", () => {
    it("skips emails and urls", () => {
        expect(findMentions("hi @alice, mail bob@example.com")).toEqual(["alice"]);
        expect(extractMentionsFromText("@a @a @b").items.length).toBe(2);
    });
    it("finds hashtags in any script and skips fragments", () => {
        const tags = findHashtags("#launch #日本 https://a.com/#top #123");
        expect(tags).toContain("launch");
        expect(tags).toContain("日本");
        expect(tags).not.toContain("top");
        expect(tags).not.toContain("123");
        expect(extractHashtagsFromText("#a #a").items.length).toBe(1);
    });
});
