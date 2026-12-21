import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    MAX_CHECKED_PASSWORD_LENGTH,
    analyzePasswordStrength,
    formatCrackDurationFromLog10Seconds,
    formatPasswordStrengthReport,
} from "@/lib/password-strength";

describe("password strength checker", () => {
    it("flags common passwords and mutated leetspeak dictionary passwords harshly", () => {
        const common = analyzePasswordStrength("password");
        expect(common.rating).toBe("Very Weak");
        expect(common.effectiveEntropyBits).toBeLessThanOrEqual(8);
        expect(common.findings.some((f) => f.code === "common-password")).toBe(true);

        const mutated = analyzePasswordStrength("P@ssw0rd2026!");
        expect(mutated.effectiveEntropyBits).toBeLessThan(mutated.naiveEntropyBits);
        expect(mutated.findings.some((f) => f.code === "leetspeak-dictionary")).toBe(true);
        expect(mutated.findings.some((f) => f.code === "date-or-year")).toBe(true);
    });

    it("detects keyboard walks, sequences, repeated characters, repeated chunks, and context leaks", () => {
        const walk = analyzePasswordStrength("qwerty9876");
        expect(walk.findings.some((f) => f.code === "keyboard-walk")).toBe(true);
        expect(walk.findings.some((f) => f.code === "sequence")).toBe(true);

        const repeats = analyzePasswordStrength("aaaa1111bbbb");
        expect(repeats.findings.some((f) => f.code === "repeated-chars")).toBe(true);

        const chunk = analyzePasswordStrength("Xy9#Xy9#Xy9#");
        expect(chunk.findings.some((f) => f.code === "repeated-chunk")).toBe(true);

        const context = analyzePasswordStrength("WebUtils-Secret-99", {
            contextHints: ["alice@webutils.site"],
        });
        expect(context.findings.some((f) => f.code === "context-match")).toBe(true);
    });

    it("rates genuinely high-entropy random passwords and passphrases accurately", () => {
        const strong = analyzePasswordStrength("K9$mP2vQ!8xR4zL@7wN");
        expect(strong.rating).toBe("Very Strong");
        expect(strong.effectiveEntropyBits).toBeGreaterThanOrEqual(80);
        expect(strong.score).toBeGreaterThanOrEqual(80);
        expect(strong.crackTimes).toHaveLength(4);
        const fastGpu = strong.crackTimes.find((t) => t.profileId === "offline-fast");
        expect(fastGpu?.display).toBe("Centuries+");

        const unicodePwd = analyzePasswordStrength("C0rrect-H0rse-B@ttery-Staple!");
        expect(unicodePwd.rating).toBe("Very Strong");
    });

    it("formats crack durations and readable strength reports without echoing the raw password", () => {
        expect(formatCrackDurationFromLog10Seconds(-1)).toBe("Instant (< 1s)");
        expect(formatCrackDurationFromLog10Seconds(0.5)).toMatch(/sec/);
        expect(formatCrackDurationFromLog10Seconds(3)).toMatch(/min/);
        expect(formatCrackDurationFromLog10Seconds(4.5)).toMatch(/hours/);
        expect(formatCrackDurationFromLog10Seconds(15)).toBe("Centuries+");

        const secret = "MyVerySecretTest#99";
        const analysis = analyzePasswordStrength(secret);
        const report = formatPasswordStrengthReport(analysis);
        expect(report).toContain("Strength:");
        expect(report).toContain("Estimated crack times:");
        expect(report).not.toContain(secret);
    });

    it("validates empty input, max boundary length (512), and invalid attack profiles", () => {
        expect(() => analyzePasswordStrength("")).toThrow(/Enter a password/);
        expect(() => analyzePasswordStrength("A".repeat(MAX_CHECKED_PASSWORD_LENGTH + 1))).toThrow(
            /512-character/,
        );
        expect(() =>
            analyzePasswordStrength("ValidPass#123", { attackProfile: "quantum" as never }),
        ).toThrow(/Unsupported attack profile/);

        const boundary = analyzePasswordStrength("aB3$".repeat(128));
        expect(boundary.length).toBe(MAX_CHECKED_PASSWORD_LENGTH);
    });

    it("runs cleanly through runCatalogTool and registers password-strength-checker", async () => {
        const weakRes = await runCatalogTool("password-strength-checker", {
            files: [],
            text: "123456",
            fields: {},
        });
        expect(weakRes.text).toContain("Very Weak");

        await expect(
            runCatalogTool("password-strength-checker", { files: [], text: "", fields: {} }),
        ).rejects.toThrow(/Enter a password/);

        expect(IMPLEMENTED_CATALOG_SLUGS.has("password-strength-checker")).toBe(true);
        expect(isThinCatalogPath("/password-strength-checker")).toBe(false);
    });
});
