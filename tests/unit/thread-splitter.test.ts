import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog-ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { threadSplitter } from "@/lib/tools/text";
import {
    MAX_POST_LIMIT,
    MAX_THREAD_INPUT_LENGTH,
    MIN_POST_LIMIT,
    THREAD_SPLITTER_SAMPLES,
    measurePostLength,
    parseThreadSplitterOptionsFromFields,
    splitIntoThread,
} from "@/lib/thread-splitter";

describe("thread-splitter logic & edge cases", () => {
    it("measures X URLs as 23 characters when enabled", () => {
        const post = "Check this out https://example.com/some/very/long/path/that/exceeds/twenty/three/chars today";
        expect(measurePostLength(post, false)).toBe(post.length);
        expect(measurePostLength(post, true)).toBe("Check this out ".length + 23 + " today".length);
    });

    it("splits long text cleanly within X 280-char limit including 1/N markers", () => {
        const draft = Array.from(
            { length: 12 },
            (_, idx) => `Sentence number ${idx + 1} explains an important detail about reliable software releases.`,
        ).join(" ");

        const res = splitIntoThread(draft, { platform: "x", numbering: "end", strategy: "smart" });
        expect(res.posts.length).toBeGreaterThanOrEqual(4);
        expect(res.overLimitCount).toBe(0);
        for (let i = 0; i < res.posts.length; i++) {
            expect(res.posts[i].index).toBe(i + 1);
            expect(res.posts[i].total).toBe(res.posts.length);
            expect(res.posts[i].text.endsWith(`${i + 1}/${res.posts.length}`)).toBe(true);
            expect(res.posts[i].length).toBeLessThanOrEqual(280);
            expect(res.posts[i].exceedsLimit).toBe(false);
        }
    });

    it("handles start numbering, none numbering, and double-digit post counts without overflow", () => {
        const longDraft = Array.from(
            { length: 45 },
            (_, i) => `Point ${i + 1} describes another testable requirement for this rollout.`,
        ).join(" ");

        const res = splitIntoThread(longDraft, { platform: "custom", maxChars: 120, numbering: "start" });
        expect(res.posts.length).toBeGreaterThanOrEqual(10);
        expect(res.overLimitCount).toBe(0);
        expect(res.posts[0].text.startsWith(`1/${res.posts.length} `)).toBe(true);
        expect(res.posts[res.posts.length - 1].length).toBeLessThanOrEqual(120);

        const unnumbered = splitIntoThread(THREAD_SPLITTER_SAMPLES[0].text, {
            platform: "bluesky",
            numbering: "none",
        });
        expect(unnumbered.limit).toBe(300);
        expect(unnumbered.posts[0].text).not.toMatch(/1\/\d+/);
        expect(unnumbered.overLimitCount).toBe(0);
    });

    it("supports paragraph mode, hard-wrapping overlong tokens, and manual --- breakpoints", () => {
        const para = splitIntoThread("Short intro paragraph.\n\nSecond paragraph.", {
            platform: "x",
            strategy: "paragraph",
            numbering: "end",
        });
        expect(para.posts).toHaveLength(2);

        const manual = splitIntoThread(`First chunk\n---\n${"x".repeat(310)}`, {
            platform: "x",
            strategy: "manual",
            numbering: "none",
        });
        expect(manual.posts).toHaveLength(2);
        expect(manual.overLimitCount).toBe(1);
        expect(manual.posts[1].exceedsLimit).toBe(true);

        const tokenSplit = splitIntoThread("A".repeat(130), {
            platform: "custom",
            maxChars: 50,
            numbering: "none",
        });
        expect(tokenSplit.posts.length).toBeGreaterThan(2);
        expect(tokenSplit.overLimitCount).toBe(0);
    });

    it("rejects empty, oversized, and out-of-range inputs", () => {
        expect(() => splitIntoThread("")).toThrow(/Enter text/);
        expect(() => splitIntoThread("   \n ")).toThrow(/Enter text/);
        expect(() => splitIntoThread("a".repeat(MAX_THREAD_INPUT_LENGTH + 1))).toThrow(/exceeds/);
        expect(() => splitIntoThread("hello", { platform: "custom", maxChars: MIN_POST_LIMIT - 1 })).toThrow(
            /Custom character limit/,
        );
        expect(() => splitIntoThread("hello", { platform: "custom", maxChars: MAX_POST_LIMIT + 1 })).toThrow(
            /Custom character limit/,
        );
    });

    it("wires cleanly through tool helpers and catalog registration", async () => {
        const textOut = threadSplitter("First paragraph.\n\n---\n\nSecond paragraph.", {
            platform: "threads",
            numbering: "start",
        });
        expect(textOut).toContain("1/2 First paragraph.");
        expect(textOut).toContain("2/2 Second paragraph.");

        expect(parseThreadSplitterOptionsFromFields({ maxChars: "180", numbering: "none", strategy: "paragraph" })).toEqual(
            {
                platform: "custom",
                maxChars: 180,
                numbering: "none",
                strategy: "paragraph",
            },
        );

        const res = await runCatalogTool("thread-splitter", {
            files: [],
            text: "Alpha sentence. Beta sentence.",
            fields: { limit: "100", numbering: "end" },
        });
        expect(res.text).toContain("1/1");

        expect(IMPLEMENTED_CATALOG_SLUGS.has("thread-splitter")).toBe(true);
        expect(isThinCatalogPath("/thread-splitter")).toBe(false);
    });
});
