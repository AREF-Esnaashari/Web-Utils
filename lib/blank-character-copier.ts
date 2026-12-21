export interface BlankCharacterSpec {
    id: string;
    name: string;
    codePoint: string;
    char: string;
    useCases: string;
}

export const BLANK_CHARACTERS: BlankCharacterSpec[] = [
    {
        id: "hangul-filler",
        name: "Hangul Filler",
        codePoint: "U+3164",
        char: "\u3164",
        useCases: "Blank names/bios in games, Discord, TikTok, and Instagram",
    },
    {
        id: "braille-blank",
        name: "Braille Pattern Blank",
        codePoint: "U+2800",
        char: "\u2800",
        useCases: "Line breaks and spacing in Instagram captions and social posts",
    },
    {
        id: "zero-width-space",
        name: "Zero Width Space",
        codePoint: "U+200B",
        char: "\u200B",
        useCases: "Invisible separator or zero-width blank messages in WhatsApp/chat",
    },
    {
        id: "zero-width-non-joiner",
        name: "Zero Width Non-Joiner",
        codePoint: "U+200C",
        char: "\u200C",
        useCases: "Preventing ligatures or breaking auto-formatting",
    },
    {
        id: "non-breaking-space",
        name: "Non-Breaking Space",
        codePoint: "U+00A0",
        char: "\u00A0",
        useCases: "Keeping words together and preserving leading spaces",
    },
    {
        id: "hair-space",
        name: "Hair Space",
        codePoint: "U+200A",
        char: "\u200A",
        useCases: "Subtle spacing around punctuation or typography",
    },
];

export function generateBlankText(id: string, count = 1): string {
    const spec = BLANK_CHARACTERS.find((item) => item.id === id) ?? BLANK_CHARACTERS[0];
    const safeCount = Number.isFinite(count) ? Math.max(1, Math.min(500, Math.floor(count))) : 1;
    return spec.char.repeat(safeCount);
}
