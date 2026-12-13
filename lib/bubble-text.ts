export const BUBBLE_TEXT_STYLES = ["outline", "filled", "squared"] as const;

export type BubbleTextStyle = (typeof BUBBLE_TEXT_STYLES)[number];

export const DEFAULT_BUBBLE_TEXT_STYLE: BubbleTextStyle = "outline";

export const BUBBLE_TEXT_MAX_LENGTH = 10000;

export interface BubbleTextOptions {
    style?: string;
}

function resolveStyle(value?: string): BubbleTextStyle {
    if (!value) return DEFAULT_BUBBLE_TEXT_STYLE;
    const style = value.trim().toLowerCase();
    if ((BUBBLE_TEXT_STYLES as readonly string[]).includes(style)) return style as BubbleTextStyle;
    throw new Error(`Choose a style: ${BUBBLE_TEXT_STYLES.join(", ")}.`);
}

function mapChar(char: string, style: BubbleTextStyle): string {
    const code = char.codePointAt(0) ?? 0;
    const lower = code >= 97 && code <= 122;
    const upper = code >= 65 && code <= 90;
    const digit = code >= 48 && code <= 57;

    if (style === "outline") {
        if (lower) return String.fromCodePoint(0x24d0 + code - 97);
        if (upper) return String.fromCodePoint(0x24b6 + code - 65);
        if (digit) return String.fromCodePoint(code === 48 ? 0x24ea : 0x2460 + code - 49);
    }

    if (style === "filled") {
        if (lower || upper) {
            const capital = lower ? code - 32 : code;
            return String.fromCodePoint(0x1f150 + capital - 65);
        }
        if (digit) return String.fromCodePoint(code === 48 ? 0x24ff : 0x2776 + code - 49);
    }

    if (style === "squared") {
        if (lower || upper) {
            const capital = lower ? code - 32 : code;
            return String.fromCodePoint(0x1f130 + capital - 65);
        }
    }

    return char;
}

/**
 * Turn ASCII letters and digits into circled "bubble" characters.
 * Unsupported characters (spaces, punctuation, newlines, emoji, accents) pass through unchanged.
 */
export function bubbleText(text: string, options: BubbleTextOptions = {}): string {
    const style = resolveStyle(options.style);
    if (!text.trim()) throw new Error("Enter some text to convert.");
    if ([...text].length > BUBBLE_TEXT_MAX_LENGTH) {
        throw new Error(`Keep the text to ${BUBBLE_TEXT_MAX_LENGTH} characters or fewer.`);
    }
    return [...text].map((char) => mapChar(char, style)).join("");
}
