import { describe, expect, it } from "vitest";
import { analyzeHeadline } from "@/lib/headline-analyzer";

describe("analyzeHeadline", () => {
    it("scores a balanced headline with number and power word highly", () => {
        const res = analyzeHeadline("7 Simple Ways to Build a Fast Static Site Guide");
        expect(res.score).toBeGreaterThanOrEqual(80);
        expect(res.grade).toBe("Strong");
        expect(res.hasNumber).toBe(true);
        expect(res.powerWords).toContain("simple");
    });

    it("handles empty input gracefully", () => {
        const res = analyzeHeadline("   ");
        expect(res.score).toBe(0);
        expect(res.grade).toBe("Weak");
        expect(res.wordCount).toBe(0);
    });

    it("counts Unicode code points consistently for non-BMP emoji", () => {
        const res = analyzeHeadline("🚀 Fast Guide");
        expect(res.charCount).toBe(12);
    });
});
