import { describe, expect, it } from "vitest";
import { SUBJECT_MAX_INPUT, analyzeSubject } from "@/lib/email-subject-tester";

const check = (subject: string, id: string, preheader = "") => analyzeSubject(subject, preheader).checks.find((c) => c.id === id);

describe("analyzeSubject", () => {
    it("scores a clean, well-sized subject highly", () => {
        const r = analyzeSubject("5 ways to plan your week faster", "A free printable planner is inside, plus our favourite habit tips.");
        expect(r.characters).toBe(31);
        expect(r.words).toBe(7);
        expect(r.grade).toBe("Excellent");
        expect(r.checks.every((c) => c.level === "good")).toBe(true);
        expect(r.mobilePreview).toBe(r.subject);
    });

    it("flags spam phrases without double counting overlaps", () => {
        const r = analyzeSubject("Congratulations, you have been selected for cash bonus");
        expect(r.spamWords).toEqual(["cash bonus", "congratulations", "you have been selected"]);
        expect(check("Get a free upgrade", "spam")?.detail).toMatch(/free/);
        expect(check("Freedom in planning", "spam")?.level).toBe("good");
    });

    it("flags shouting, repeated punctuation and too many emoji", () => {
        expect(check("BUY THIS AMAZING THING", "caps")?.level).toBe("bad");
        expect(check("Our NEW collection is here", "caps")?.level).toBe("warn");
        expect(check("Sale ends tonight!!!", "punctuation")?.level).toBe("bad");
        expect(check("Party time 🎉🎉🎉 tonight", "emoji")?.level).toBe("bad");
    });

    it("detects personalization, questions and urgency", () => {
        expect(check("{{first_name}}, your order shipped", "engagement")?.detail).toMatch(/personalization/);
        expect(check("Ready for the weekend?", "engagement")?.detail).toMatch(/question/);
        expect(check("Last chance to register", "engagement")?.detail).toMatch(/urgency/);
        expect(check("Our newsletter", "engagement")?.level).toBe("warn");
    });

    it("handles length boundaries and truncation previews", () => {
        expect(check("x".repeat(19) + " a", "length")?.level).toBe("good");
        expect(check("short one", "length")?.level).toBe("warn");
        expect(check("word ".repeat(12).trim(), "length")?.level).toBe("warn");
        const long = analyzeSubject("This subject line is intentionally much too long for any inbox to show");
        expect(long.checks.find((c) => c.id === "length")?.level).toBe("bad");
        expect([...long.mobilePreview]).toHaveLength(40);
        expect(long.mobilePreview.endsWith("…")).toBe(true);
    });

    it("checks the preheader", () => {
        expect(check("Weekly design digest", "preheader")?.level).toBe("warn");
        expect(check("Weekly design digest", "preheader", "weekly design digest")?.level).toBe("bad");
        expect(check("Weekly design digest", "preheader", "short")?.level).toBe("warn");
    });

    it("normalizes whitespace and rejects empty or oversized input", () => {
        expect(analyzeSubject("  hello   there  ").subject).toBe("hello there");
        expect(() => analyzeSubject("   ")).toThrow(/Enter a subject/);
        expect(() => analyzeSubject("a".repeat(SUBJECT_MAX_INPUT + 1))).toThrow(/500/);
        expect(analyzeSubject("a".repeat(SUBJECT_MAX_INPUT)).score).toBeGreaterThanOrEqual(0);
    });
});
