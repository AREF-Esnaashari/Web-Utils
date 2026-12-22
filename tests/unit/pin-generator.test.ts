import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog/ops";
import {
    MAX_PIN_COUNT,
    MAX_PIN_LENGTH,
    MIN_PIN_COUNT,
    MIN_PIN_LENGTH,
    formatPinWithGrouping,
    formatPinsCsv,
    formatPinsJson,
    formatPinsReport,
    generatePins,
    hasWeakPinPattern,
    parsePinOptionsFromFields,
} from "@/lib/pin-generator";

function deterministicBytesFrom(seedBytes: number[]) {
    let offset = 0;
    return (len: number) => {
        const out = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
            out[i] = seedBytes[(offset + i) % seedBytes.length];
        }
        offset += len;
        return out;
    };
}

describe("pin generator", () => {
    it("generates numeric PINs of requested length and batch count", () => {
        const result = generatePins({ mode: "numeric", length: 6, count: 5 });
        expect(result.pins).toHaveLength(5);
        expect(result.poolSize).toBe(10);
        expect(result.combinations).toBe(1_000_000);
        expect(result.entropyBits).toBeCloseTo(19.9, 1);

        for (const pin of result.pins) {
            expect(pin.raw).toMatch(/^\d{6}$/);
            expect(pin.formatted).toBe(pin.raw);
        }
    });

    it("supports boundary lengths (3 and 32) and batch counts (1 and 100)", () => {
        const minPin = generatePins({ length: MIN_PIN_LENGTH, count: MIN_PIN_COUNT });
        expect(minPin.pins).toHaveLength(1);
        expect(minPin.pins[0].raw).toHaveLength(MIN_PIN_LENGTH);

        const maxPin = generatePins({
            mode: "alphanumeric",
            length: MAX_PIN_LENGTH,
            count: MAX_PIN_COUNT,
        });
        expect(maxPin.pins).toHaveLength(MAX_PIN_COUNT);
        expect(maxPin.pins[0].raw).toHaveLength(MAX_PIN_LENGTH);
        expect(maxPin.strength.level).toBe("very-strong");
    });

    it("supports non-zero, hex, and ambiguous-free alphanumeric modes", () => {
        const noZero = generatePins({ mode: "numeric-no-zero", length: 12, count: 10 });
        for (const pin of noZero.pins) {
            expect(pin.raw).toMatch(/^[1-9]{12}$/);
        }

        const hex = generatePins({ mode: "hex", length: 8, count: 10 });
        for (const pin of hex.pins) {
            expect(pin.raw).toMatch(/^[0-9A-F]{8}$/);
        }

        const alphaClean = generatePins({
            mode: "alphanumeric",
            length: 20,
            count: 10,
            excludeAmbiguous: true,
        });
        expect(alphaClean.poolSize).toBe(32);
        for (const pin of alphaClean.pins) {
            expect(pin.raw).not.toMatch(/[01IO]/);
            expect(pin.raw).toMatch(/^[2-9A-HJ-NP-Z]{20}$/);
        }
    });

    it("enforces unique characters and rejects impossible unique lengths", () => {
        const uniqueNumeric = generatePins({
            mode: "numeric",
            length: 10,
            uniqueCharacters: true,
            count: 4,
        });
        expect(uniqueNumeric.combinations).toBe(3_628_800);
        for (const pin of uniqueNumeric.pins) {
            expect(new Set(pin.raw).size).toBe(10);
        }

        expect(() =>
            generatePins({ mode: "numeric", length: 11, uniqueCharacters: true }),
        ).toThrow(/without repeating characters/i);

        expect(() =>
            generatePins({ mode: "numeric-no-zero", length: 10, uniqueCharacters: true }),
        ).toThrow(/9 unique characters/i);
    });

    it("detects weak sequential/all-equal patterns and avoids them when enabled", () => {
        expect(hasWeakPinPattern("1111")).toBe(true);
        expect(hasWeakPinPattern("1234")).toBe(true);
        expect(hasWeakPinPattern("9876")).toBe(true);
        expect(hasWeakPinPattern("0129")).toBe(true);
        expect(hasWeakPinPattern("ABCD")).toBe(true);
        expect(hasWeakPinPattern("4829")).toBe(false);
        expect(hasWeakPinPattern("1245")).toBe(false);

        // Deterministic generator where candidate 1 produces "0000" or "0123",
        // verifying that avoidSequential skips weak draws cleanly.
        const result = generatePins(
            { mode: "numeric", length: 4, count: 10, avoidSequential: true },
            deterministicBytesFrom([0, 0, 0, 0, 1, 2, 3, 4, 9, 4, 1, 7]),
        );
        for (const pin of result.pins) {
            expect(hasWeakPinPattern(pin.raw)).toBe(false);
        }

        // Constant all-zero bytes forever must abort cleanly rather than spin infinitely.
        expect(() =>
            generatePins(
                { mode: "numeric", length: 4, avoidSequential: true },
                () => new Uint8Array([0]),
            ),
        ).toThrow(/constraints/i);
    });

    it("formats grouping separators and TXT/CSV/JSON exports accurately", () => {
        expect(formatPinWithGrouping("482910", 3, "space")).toBe("482 910");
        expect(formatPinWithGrouping("48291034", 4, "dash")).toBe("4829-1034");
        expect(formatPinWithGrouping("4829", 4, "dash")).toBe("4829");

        const res = generatePins(
            { mode: "numeric", length: 6, groupSize: 3, separator: "dash", count: 2 },
            deterministicBytesFrom([4, 8, 2, 9, 1, 0, 3, 5, 7, 2, 6, 8]),
        );
        expect(formatPinsReport(res).split("\n")).toEqual(res.pins.map((p) => p.formatted));
        const csvLines = formatPinsCsv(res).split("\n");
        expect(csvLines[0]).toBe("index,pin,raw_pin,length,mode,entropy_bits");
        expect(csvLines).toHaveLength(3);

        const parsed = JSON.parse(formatPinsJson(res));
        expect(parsed).toMatchObject({
            mode: "numeric",
            length: 6,
            groupSize: 3,
            separator: "dash",
            combinations: "1000000",
            count: 2,
        });
        expect(parsed.pins[0].formatted).toMatch(/^\d{3}-\d{3}$/);
    });

    it("rejects out-of-range lengths, quantities, invalid modes, and bad field inputs", () => {
        expect(() => generatePins({ length: 2 })).toThrow(/between 3 and 32/i);
        expect(() => generatePins({ length: 33 })).toThrow(/between 3 and 32/i);
        expect(() => generatePins({ length: 4.5 })).toThrow(/between 3 and 32/i);
        expect(() => generatePins({ count: 0 })).toThrow(/between 1 and 100/i);
        expect(() => generatePins({ count: 101 })).toThrow(/between 1 and 100/i);
        expect(() => generatePins({ mode: "octal" as never })).toThrow(/Unsupported PIN mode/i);
        expect(() => generatePins({ separator: "slash" as never })).toThrow(/Unsupported separator/i);
        expect(() => generatePins({ groupSize: 5 as never })).toThrow(/Group size/i);

        expect(() => parsePinOptionsFromFields({ length: "abc" })).toThrow(/whole number/i);
        expect(() => parsePinOptionsFromFields({ uniqueCharacters: "maybe" })).toThrow(/Invalid boolean/i);
    });

    it("integrates with runCatalogTool('pin-generator') using real options", async () => {
        const res = await runCatalogTool("pin-generator", {
            files: [],
            text: "",
            fields: {
                mode: "numeric",
                length: "6",
                count: "3",
                groupSize: "3",
                separator: "dash",
                avoidSequential: "true",
            },
        });
        const lines = (res.text ?? "").split("\n");
        expect(lines).toHaveLength(3);
        for (const line of lines) {
            expect(line).toMatch(/^\d{3}-\d{3}$/);
            expect(hasWeakPinPattern(line.replace(/-/g, ""))).toBe(false);
        }
    });
});
