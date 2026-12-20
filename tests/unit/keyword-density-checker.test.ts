import { describe, expect, it } from "vitest";
import { analyzeKeywordDensity } from "@/lib/keyword-density-checker";

describe("analyzeKeywordDensity", () => {
    it("computes total words, unique words, top words, and target phrase density", () => {
        const report = analyzeKeywordDensity(
            "Static sites are fast. Static sites run in the browser cleanly.",
            { ignoreStopwords: true, targetKeyword: "static sites" },
        );
        expect(report.totalWords).toBe(11);
        expect(report.uniqueWords).toBe(9);
        expect(report.topWords[0]).toEqual({ term: "sites", count: 2, density: 18.18 });
        expect(report.target).toEqual({ query: "static sites", count: 2, density: 36.36 });
    });

    it("handles empty input", () => {
        const report = analyzeKeywordDensity("", { targetKeyword: "test" });
        expect(report.totalWords).toBe(0);
        expect(report.topWords).toEqual([]);
        expect(report.target).toEqual({ query: "test", count: 0, density: 0 });
    });
});
