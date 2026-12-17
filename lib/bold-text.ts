export type BoldStyle = "serif" | "sans";

/** Convert ASCII letters and digits to mathematical bold Unicode characters. */
export function generateBoldText(input: string, style: BoldStyle = "serif"): string {
    if (typeof input !== "string" || !input.trim()) throw new Error("Enter text to convert.");
    if (style !== "serif" && style !== "sans") throw new Error("Choose a valid bold style.");
    const bases = style === "serif" ? [0x1d400, 0x1d41a, 0x1d7ce] : [0x1d5d4, 0x1d5ee, 0x1d7ec];
    return Array.from(input, (char) => {
        const code = char.codePointAt(0)!;
        if (code >= 65 && code <= 90) return String.fromCodePoint(bases[0] + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(bases[1] + code - 97);
        if (code >= 48 && code <= 57) return String.fromCodePoint(bases[2] + code - 48);
        return char;
    }).join("");
}
