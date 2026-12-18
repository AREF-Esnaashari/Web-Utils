import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog-ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { socialCharacterCounter } from "@/lib/tools/text";
import {
    MAX_SOCIAL_COUNTER_INPUT_LENGTH,
    SOCIAL_COUNTER_SAMPLES,
    analyzeSocialText,
    countGraphemes,
    countXWeightedChars,
    socialCharacterSummaryToText,
} from "@/lib/social-character-counter";

describe("social-character-counter metrics & platform rules", () => {
    it("counts graphemes accurately including surrogate-pair emoji and ZWJ sequences", () => {
        expect(countGraphemes("")).toBe(0);
        expect(countGraphemes("Hello")).toBe(5);
        expect(countGraphemes("👋🏽")).toBe(1);
        expect(countGraphemes("👨‍👩‍👧‍👦")).toBe(1);
    });

    it("applies X 23-char t.co weighting to long URLs", () => {
        const draft = "Read https://example.com/very/long/path/that/would/otherwise/eat/lots/of/characters now";
        expect(countXWeightedChars(draft)).toBe("Read ".length + 23 + " now".length);
    });

    it("computes metrics, platform remaining budgets, fold alerts, and hashtag warnings", () => {
        const sample = SOCIAL_COUNTER_SAMPLES[1].text;
        const analysis = analyzeSocialText(sample);

        expect(analysis.metrics.words).toBeGreaterThan(40);
        expect(analysis.metrics.hashtags).toEqual(["#softwareengineering", "#typescript", "#frontend"]);
        expect(analysis.metrics.urls).toEqual(["https://example.com/blog/faster-client-builds"]);

        const xStatus = analysis.platforms.find((p) => p.id === "x");
        const linkedInStatus = analysis.platforms.find((p) => p.id === "linkedin");
        const ytTitleStatus = analysis.platforms.find((p) => p.id === "youtube-title");

        expect(xStatus?.exceedsLimit).toBe(true);
        expect(ytTitleStatus?.exceedsLimit).toBe(true);
        expect(linkedInStatus?.exceedsLimit).toBe(false);
        expect(linkedInStatus?.crossesFold).toBe(true);

        const tooManyTags = Array.from({ length: 31 }, (_, i) => `#tag${i + 1}`).join(" ");
        const igWarning = analyzeSocialText(tooManyTags);
        expect(igWarning.warnings.some((w) => w.includes("30 hashtags"))).toBe(true);
    });

    it("rejects empty (unless allowEmpty) or oversized inputs", () => {
        expect(() => analyzeSocialText("")).toThrow(/Enter text/);
        expect(() => analyzeSocialText("   \n")).toThrow(/Enter text/);
        expect(analyzeSocialText("", { allowEmpty: true }).metrics.rawChars).toBe(0);
        expect(() => analyzeSocialText("a".repeat(MAX_SOCIAL_COUNTER_INPUT_LENGTH + 1))).toThrow(/exceeds/);
    });

    it("wires summary text and catalog registration cleanly", async () => {
        const draft = "Shipping #opensource today @team https://example.com/release";
        const direct = socialCharacterCounter(draft);
        expect(direct).toContain("X / Twitter:");
        expect(direct).toContain("Hashtags: 1 | Mentions: 1 | Links: 1");
        expect(socialCharacterSummaryToText(draft)).toBe(direct);

        const res = await runCatalogTool("social-character-counter", {
            files: [],
            text: draft,
            fields: {},
        });
        expect(res.text).toBe(direct);
        expect(IMPLEMENTED_CATALOG_SLUGS.has("social-character-counter")).toBe(true);
        expect(isThinCatalogPath("/social-character-counter")).toBe(false);
    });
});
