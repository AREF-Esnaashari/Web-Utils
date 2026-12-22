import { describe, expect, it } from "vitest";
import { isPrime, linearEquation, primeCheck, proportionCalc, ratioCalc } from "@/lib/math-solvers";
import { ndaDocument, privacyPolicy, shortVideoSafeZones, swotAnalysis } from "@/lib/business-docs";
import type { CalcResult } from "@/lib/finance-calc";

const row = (r: CalcResult, label: string) => {
    if (!r.ok) throw new Error(r.error);
    return r.rows.find((x) => x.label === label)?.value;
};
const err = (r: CalcResult) => (r.ok ? "" : r.error);

describe("math solvers", () => {
    it("simplifies, splits and scales ratios", () => {
        expect(row(ratioCalc({ ratio: "1.5:2" }), "Simplified")).toBe("3 : 4");
        expect(row(ratioCalc({ ratio: "2:3", amount: "100" }), "Split 100 in this ratio")).toBe("40 · 60");
        expect(row(ratioCalc({ ratio: "16:9", scaleTo: "1920" }), "Scaled so the first part is 1920")).toBe("1920 : 1080");
        expect(err(ratioCalc({ ratio: "5" }))).toMatch(/at least two parts/);
    });
    it("solves proportions", () => {
        expect(row(proportionCalc({ a: "3", b: "4", c: "9", d: "" }), "D =")).toBe("12");
        expect(row(proportionCalc({ a: "", b: "4", c: "9", d: "12" }), "A =")).toBe("3");
        expect(err(proportionCalc({ a: "1", b: "2", c: "", d: "" }))).toMatch(/exactly one/);
    });
    it("checks primes and factors", () => {
        expect(isPrime(BigInt(97))).toBe(true);
        expect(isPrime(BigInt("170141183460469231731687303715884105727"))).toBe(true);
        expect(row(primeCheck({ n: "360" }), "Prime factorization")).toBe("2^3 × 3^2 × 5");
        expect(row(primeCheck({ n: "13" }), "Next prime")).toBe("17");
        expect(row(primeCheck({ n: "1" }), "Result")).toMatch(/neither/);
        expect(err(primeCheck({ n: "-4" }))).toMatch(/whole number/);
    });
    it("solves linear equations", () => {
        expect(row(linearEquation({ equation: "3x + 5 = 20" }), "x =")).toBe("5");
        expect(row(linearEquation({ equation: "3x + 5 = 2x - 7" }), "x =")).toBe("-12");
        expect(row(linearEquation({ equation: "y/4 = 2" }), "y =")).toBe("8");
        expect(row(linearEquation({ equation: "x + 1 = x + 1" }), "Result")).toMatch(/Every value/);
        expect(err(linearEquation({ equation: "x^2 = 4" }))).toMatch(/not a linear term/);
    });
});

describe("business documents", () => {
    it("builds SWOT and legal drafts", () => {
        const swot = swotAnalysis({ title: "Cafe", strengths: "Great coffee; Location", threats: "Chains" });
        expect(swot).toContain("## Strengths\n- Great coffee\n- Location");
        expect(swot).toContain("Use great coffee → chains");
        expect(() => swotAnalysis({})).toThrow(/at least one item/);
        const policy = privacyPolicy({ company: "Acme", website: "https://acme.test", email: "p@acme.test", region: "eu" });
        expect(policy).toContain("# Privacy Policy for Acme");
        expect(policy).toContain("GDPR");
        expect(policy).not.toContain("CCPA");
        expect(() => privacyPolicy({ company: "A", website: "x", email: "bad" })).toThrow(/email/);
        const nda = ndaDocument({ partyA: "A Co", partyB: "B Co", years: "3" });
        expect(nda).toContain("# Mutual Non-Disclosure Agreement");
        expect(nda).toContain("lasts for 3 years");
        expect(() => ndaDocument({ partyA: "A", partyB: "B", years: "50" })).toThrow(/1 to 20/);
    });
    it("scales short-video safe zones", () => {
        expect(row(shortVideoSafeZones({ platform: "tiktok", width: "1080", height: "1920" }), "Safe area")).toBe("880 × 1370 px");
        expect(row(shortVideoSafeZones({ platform: "tiktok", width: "540", height: "960" }), "Safe area")).toBe("440 × 685 px");
    });
});
