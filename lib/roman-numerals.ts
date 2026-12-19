/**
 * Roman numeral conversion for the standard form (1 to 3999), in both
 * directions. Only canonical numerals are accepted: subtractive pairs IV, IX,
 * XL, XC, CD and CM, no more than three repeats of I, X, C or M, and V, L and
 * D at most once. "IIII", "VV" and "IC" are rejected rather than guessed at.
 */

export const ROMAN_MIN = 1;
export const ROMAN_MAX = 3999;

const VALUES: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

const LETTER_VALUES: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };

/** Matches exactly the canonical numerals from I to MMMCMXCIX. */
const CANONICAL = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/;

/** An integer from 1 to 3999 as a Roman numeral, e.g. 2024 → "MMXXIV". */
export function toRoman(value: number): string {
    if (!Number.isInteger(value)) throw new Error("Enter a whole number, such as 2024.");
    if (value < ROMAN_MIN || value > ROMAN_MAX) {
        throw new Error(`Roman numerals go from ${ROMAN_MIN} to ${ROMAN_MAX}. ${value} is outside that range.`);
    }
    let rest = value;
    let out = "";
    for (const [amount, glyph] of VALUES) {
        while (rest >= amount) {
            out += glyph;
            rest -= amount;
        }
    }
    return out;
}

/** A Roman numeral as a number, e.g. "mmxxiv" → 2024. Case and surrounding spaces are ignored. */
export function fromRoman(numeral: string): number {
    const text = numeral.trim().toUpperCase();
    if (!text) throw new Error("Enter a Roman numeral, such as MMXXIV.");
    const bad = [...text].find((char) => !(char in LETTER_VALUES));
    if (bad !== undefined) {
        throw new Error(`"${bad}" is not a Roman numeral letter. Use only I, V, X, L, C, D and M.`);
    }
    if (!CANONICAL.test(text)) {
        const loose = looseValue(text);
        const hint = loose >= ROMAN_MIN && loose <= ROMAN_MAX ? ` For ${loose}, write ${toRoman(loose)}.` : "";
        throw new Error(`"${text}" is not a valid Roman numeral.${hint}`);
    }
    return looseValue(text);
}

/** Adds letters the usual way (subtracting a smaller letter before a larger one), without checking the form. */
function looseValue(text: string): number {
    let total = 0;
    for (let index = 0; index < text.length; index += 1) {
        const current = LETTER_VALUES[text[index]];
        const next = LETTER_VALUES[text[index + 1]] ?? 0;
        total += current < next ? -current : current;
    }
    return total;
}

export type RomanConversion =
    | { direction: "to-roman"; input: number; output: string }
    | { direction: "from-roman"; input: string; output: number };

/**
 * Converts in whichever direction the input calls for: digits become a Roman
 * numeral, Roman letters become a number.
 */
export function convertRoman(input: string): RomanConversion {
    const text = input.trim();
    if (!text) throw new Error("Enter a number from 1 to 3999 or a Roman numeral.");
    if (/^[+-]?\d+(\.\d+)?$/.test(text)) {
        const value = Number(text);
        return { direction: "to-roman", input: value, output: toRoman(value) };
    }
    const numeral = text.toUpperCase();
    return { direction: "from-roman", input: numeral, output: fromRoman(numeral) };
}
