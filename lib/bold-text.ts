export type BoldStyle = "serif" | "sans";

export const BOLD_STYLES: readonly BoldStyle[] = ["serif", "sans"];

/** First code points of the bold A–Z, a–z and 0–9 blocks in Mathematical Alphanumeric Symbols. */
const BASES: Record<BoldStyle, readonly [upper: number, lower: number, digit: number]> = {
    serif: [0x1d400, 0x1d41a, 0x1d7ce],
    sans: [0x1d5d4, 0x1d5ee, 0x1d7ec],
};

/**
 * Convert ASCII letters and digits to mathematical bold Unicode characters.
 * Every other character (punctuation, spaces, emoji, accented letters) is returned unchanged.
 * Throws when the text is blank or the style is unknown.
 */
export function generateBoldText(input: string, style: BoldStyle = "serif"): string {
    if (typeof input !== "string" || !input.trim()) throw new Error("Enter text to convert.");
    if (!BOLD_STYLES.includes(style)) throw new Error("Choose a valid bold style.");
    const [upper, lower, digit] = BASES[style];
    return Array.from(input, (char) => {
        const code = char.codePointAt(0)!;
        if (code >= 65 && code <= 90) return String.fromCodePoint(upper + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(lower + code - 97);
        if (code >= 48 && code <= 57) return String.fromCodePoint(digit + code - 48);
        return char;
    }).join("");
}
