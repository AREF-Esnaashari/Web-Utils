/**
 * Fancy Text Generator: map plain ASCII text to Unicode "font" styles
 * (Mathematical Alphanumeric Symbols, small caps, fullwidth, combining marks).
 * Characters a style cannot represent pass through unchanged.
 */

export const FANCY_TEXT_MAX_LENGTH = 2000;

export interface FancyStyle {
    id: string;
    name: string;
}

interface AlphaStyle {
    upper: number;
    lower: number;
    digit?: number;
    exceptions?: Record<string, string>;
}

const ALPHA_STYLES: Record<string, AlphaStyle> = {
    bold: { upper: 0x1d400, lower: 0x1d41a, digit: 0x1d7ce },
    italic: { upper: 0x1d434, lower: 0x1d44e, exceptions: { h: "\u210e" } },
    "bold-italic": { upper: 0x1d468, lower: 0x1d482 },
    script: {
        upper: 0x1d49c,
        lower: 0x1d4b6,
        exceptions: {
            B: "\u212c", E: "\u2130", F: "\u2131", H: "\u210b", I: "\u2110", L: "\u2112",
            M: "\u2133", R: "\u211b", e: "\u212f", g: "\u210a", o: "\u2134",
        },
    },
    "bold-script": { upper: 0x1d4d0, lower: 0x1d4ea },
    fraktur: {
        upper: 0x1d504,
        lower: 0x1d51e,
        exceptions: { C: "\u212d", H: "\u210c", I: "\u2111", R: "\u211c", Z: "\u2128" },
    },
    "bold-fraktur": { upper: 0x1d56c, lower: 0x1d586 },
    "double-struck": {
        upper: 0x1d538,
        lower: 0x1d552,
        digit: 0x1d7d8,
        exceptions: { C: "\u2102", H: "\u210d", N: "\u2115", P: "\u2119", Q: "\u211a", R: "\u211d", Z: "\u2124" },
    },
    sans: { upper: 0x1d5a0, lower: 0x1d5ba, digit: 0x1d7e2 },
    "sans-bold": { upper: 0x1d5d4, lower: 0x1d5ee, digit: 0x1d7ec },
    "sans-italic": { upper: 0x1d608, lower: 0x1d622 },
    "sans-bold-italic": { upper: 0x1d63c, lower: 0x1d656 },
    monospace: { upper: 0x1d670, lower: 0x1d68a, digit: 0x1d7f6 },
};

const SMALL_CAPS = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘꞯʀꜱᴛᴜᴠᴡxʏᴢ";

const UPSIDE_DOWN: Record<string, string> = {
    a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l", m: "ɯ",
    n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
    A: "∀", B: "ᗺ", C: "Ɔ", D: "ᗡ", E: "Ǝ", F: "Ⅎ", G: "⅁", H: "H", I: "I", J: "ſ", K: "ʞ", L: "˥", M: "W",
    N: "N", O: "O", P: "Ԁ", Q: "Ό", R: "ᴚ", S: "S", T: "⊥", U: "∩", V: "Λ", W: "M", X: "X", Y: "⅄", Z: "Z",
    "1": "Ɩ", "2": "ᄅ", "3": "Ɛ", "4": "ㄣ", "5": "ϛ", "6": "9", "7": "ㄥ", "8": "8", "9": "6", "0": "0",
    ".": "˙", ",": "'", "'": ",", "\"": "„", "!": "¡", "?": "¿", "(": ")", ")": "(", "[": "]", "]": "[",
    "{": "}", "}": "{", "<": ">", ">": "<", "&": "⅋", _: "‾", ";": "؛",
};

export const FANCY_STYLES: readonly FancyStyle[] = [
    { id: "bold", name: "Bold" },
    { id: "italic", name: "Italic" },
    { id: "bold-italic", name: "Bold Italic" },
    { id: "script", name: "Script" },
    { id: "bold-script", name: "Bold Script" },
    { id: "fraktur", name: "Fraktur" },
    { id: "bold-fraktur", name: "Bold Fraktur" },
    { id: "double-struck", name: "Double-struck" },
    { id: "sans", name: "Sans" },
    { id: "sans-bold", name: "Sans Bold" },
    { id: "sans-italic", name: "Sans Italic" },
    { id: "sans-bold-italic", name: "Sans Bold Italic" },
    { id: "monospace", name: "Monospace" },
    { id: "small-caps", name: "Small Caps" },
    { id: "fullwidth", name: "Fullwidth" },
    { id: "strikethrough", name: "Strikethrough" },
    { id: "underline", name: "Underline" },
    { id: "upside-down", name: "Upside Down" },
];

function mapAlpha(char: string, style: AlphaStyle): string {
    const exception = style.exceptions?.[char];
    if (exception) return exception;
    const code = char.charCodeAt(0);
    if (char.length === 1 && code >= 65 && code <= 90) return String.fromCodePoint(style.upper + code - 65);
    if (char.length === 1 && code >= 97 && code <= 122) return String.fromCodePoint(style.lower + code - 97);
    if (char.length === 1 && code >= 48 && code <= 57 && style.digit !== undefined) {
        return String.fromCodePoint(style.digit + code - 48);
    }
    return char;
}

function withMark(chars: string[], mark: string): string {
    return chars.map((c) => (/\s/u.test(c) ? c : c + mark)).join("");
}

function validate(text: string): string[] {
    if (typeof text !== "string" || !text.trim()) throw new Error("Enter some text to style.");
    const chars = [...text];
    if (chars.length > FANCY_TEXT_MAX_LENGTH) {
        throw new Error(`Keep the text to ${FANCY_TEXT_MAX_LENGTH} characters or fewer.`);
    }
    return chars;
}

/** Convert text to one fancy style. Throws on empty/oversized input or unknown style. */
export function fancyText(text: string, styleId: string): string {
    if (!FANCY_STYLES.some((s) => s.id === styleId)) {
        throw new Error(`Unknown style "${styleId}". Choose one of: ${FANCY_STYLES.map((s) => s.id).join(", ")}.`);
    }
    const chars = validate(text);
    const alpha = ALPHA_STYLES[styleId];
    if (alpha) return chars.map((c) => mapAlpha(c, alpha)).join("");
    switch (styleId) {
        case "small-caps":
            return chars
                .map((c) => {
                    const code = c.toLowerCase().charCodeAt(0);
                    return c.length === 1 && code >= 97 && code <= 122 ? SMALL_CAPS[code - 97] : c;
                })
                .join("");
        case "fullwidth":
            return chars
                .map((c) => {
                    const code = c.charCodeAt(0);
                    if (c === " ") return "\u3000";
                    return c.length === 1 && code >= 0x21 && code <= 0x7e ? String.fromCharCode(code + 0xfee0) : c;
                })
                .join("");
        case "strikethrough":
            return withMark(chars, "\u0336");
        case "underline":
            return withMark(chars, "\u0332");
        default:
            // upside-down: map then reverse each line so it reads correctly when rotated
            return text
                .split("\n")
                .map((line) => [...line].map((c) => UPSIDE_DOWN[c] ?? c).reverse().join(""))
                .reverse()
                .join("\n");
    }
}

export interface FancyVariant extends FancyStyle {
    output: string;
}

/** Every style applied to the same text, in display order. */
export function generateFancyVariants(text: string): FancyVariant[] {
    validate(text);
    return FANCY_STYLES.map((style) => ({ ...style, output: fancyText(text, style.id) }));
}
