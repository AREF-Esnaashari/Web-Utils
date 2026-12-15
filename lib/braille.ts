/**
 * DOM-free uncontracted (Grade 1) Unified English Braille.
 *
 * Text -> braille: letters, capital indicator (⠠, ⠠⠠ for an all-caps word),
 * numbers (numeric indicator ⠼ + a–j, with ⠰ before a letter a–j that follows
 * a number), and common punctuation. Braille -> text reverses the same table.
 */

const LETTERS: Record<string, string> = {
    a: "⠁", b: "⠃", c: "⠉", d: "⠙", e: "⠑", f: "⠋", g: "⠛", h: "⠓", i: "⠊", j: "⠚",
    k: "⠅", l: "⠇", m: "⠍", n: "⠝", o: "⠕", p: "⠏", q: "⠟", r: "⠗", s: "⠎", t: "⠞",
    u: "⠥", v: "⠧", w: "⠺", x: "⠭", y: "⠽", z: "⠵",
};

const DIGITS: Record<string, string> = { "1": "⠁", "2": "⠃", "3": "⠉", "4": "⠙", "5": "⠑", "6": "⠋", "7": "⠛", "8": "⠓", "9": "⠊", "0": "⠚" };

const PUNCTUATION: Record<string, string> = {
    ",": "⠂", ";": "⠆", ":": "⠒", ".": "⠲", "!": "⠖", "?": "⠦", "'": "⠄", "’": "⠄", "-": "⠤",
    "“": "⠘⠦", "”": "⠘⠴", '"': "⠠⠶", "(": "⠐⠣", ")": "⠐⠜", "[": "⠨⠣", "]": "⠨⠜", "/": "⠸⠌",
    "@": "⠈⠁", "#": "⠸⠹", "&": "⠈⠯", "*": "⠐⠔", "+": "⠐⠖", "=": "⠐⠶", "$": "⠈⠎", "%": "⠨⠴",
    "–": "⠠⠤", "—": "⠐⠠⠤",
};

const CAPITAL = "⠠";
const CAPS_WORD = "⠠⠠";
const NUMBER = "⠼";
const GRADE1 = "⠰";

export interface BrailleResult {
    text: string;
    /** Characters that have no braille equivalent here (kept unchanged in the output). */
    unsupported: string[];
}

function isUpper(char: string) {
    return char !== char.toLowerCase() && char === char.toUpperCase();
}

/** Converts print text to uncontracted UEB braille. */
export function textToBraille(input: string): BrailleResult {
    const text = String(input ?? "");
    const unsupported = new Set<string>();
    let out = "";
    let inNumber = false;
    // Split into words so an all-caps word can use the caps-word indicator.
    const parts = text.match(/\s+|[^\s]+/g) ?? [];
    for (const part of parts) {
        if (/^\s+$/.test(part)) {
            out += part;
            inNumber = false;
            continue;
        }
        const letters = [...part].filter((char) => /[a-z]/i.test(char));
        const capsWord = letters.length >= 2 && letters.every(isUpper);
        if (capsWord) out += CAPS_WORD;
        for (const [index, char] of [...part].entries()) {
            const lower = char.toLowerCase();
            if (DIGITS[char]) {
                if (!inNumber) out += NUMBER;
                out += DIGITS[char];
                inNumber = true;
                continue;
            }
            // A decimal point or comma between digits stays in numeric mode.
            if ((char === "." || char === ",") && inNumber && /\d/.test(part[index + 1] ?? "")) {
                out += char === "." ? "⠲" : "⠂";
                continue;
            }
            if (LETTERS[lower]) {
                if (inNumber && /[a-j]/.test(lower)) out += GRADE1;
                if (!capsWord && isUpper(char)) out += CAPITAL;
                out += LETTERS[lower];
                inNumber = false;
                continue;
            }
            inNumber = false;
            if (PUNCTUATION[char]) {
                out += PUNCTUATION[char];
                continue;
            }
            unsupported.add(char);
            out += char;
        }
    }
    return { text: out, unsupported: [...unsupported] };
}

const REVERSE: [string, string][] = Object.entries(PUNCTUATION)
    .filter(([char]) => !["’", "–", "—"].includes(char))
    .map(([char, cells]) => [cells, char] as [string, string])
    .sort((a, b) => b[0].length - a[0].length);
const LETTER_FROM_CELL = Object.fromEntries(Object.entries(LETTERS).map(([letter, cell]) => [cell, letter]));
const DIGIT_FROM_CELL = Object.fromEntries(Object.entries(DIGITS).map(([digit, cell]) => [cell, digit]));

/** Converts uncontracted UEB braille back to print. */
export function brailleToText(input: string): BrailleResult {
    const text = String(input ?? "");
    const unsupported = new Set<string>();
    let out = "";
    let numberMode = false;
    let capsWord = false;
    let capNext = false;
    let i = 0;
    while (i < text.length) {
        const rest = text.slice(i);
        const char = text[i];
        if (/\s/.test(char)) {
            out += char;
            numberMode = capsWord = capNext = false;
            i += 1;
            continue;
        }
        if (rest.startsWith(CAPS_WORD) && !rest.startsWith("⠠⠶") && !rest.startsWith("⠠⠤")) {
            capsWord = true;
            i += 2;
            continue;
        }
        if (char === NUMBER) {
            numberMode = true;
            i += 1;
            continue;
        }
        if (char === GRADE1) {
            numberMode = false;
            i += 1;
            continue;
        }
        if (numberMode && DIGIT_FROM_CELL[char]) {
            out += DIGIT_FROM_CELL[char];
            i += 1;
            continue;
        }
        if (numberMode && (char === "⠲" || char === "⠂") && DIGIT_FROM_CELL[text[i + 1] ?? ""]) {
            out += char === "⠲" ? "." : ",";
            i += 1;
            continue;
        }
        const punctuation = REVERSE.find(([cells]) => rest.startsWith(cells));
        if (punctuation) {
            out += punctuation[1];
            numberMode = false;
            i += punctuation[0].length;
            continue;
        }
        if (char === CAPITAL) {
            capNext = true;
            i += 1;
            continue;
        }
        if (LETTER_FROM_CELL[char]) {
            const letter = LETTER_FROM_CELL[char];
            out += capsWord || capNext ? letter.toUpperCase() : letter;
            capNext = false;
            numberMode = false;
            i += 1;
            continue;
        }
        unsupported.add(char);
        out += char;
        i += 1;
    }
    return { text: out, unsupported: [...unsupported] };
}

/** Text API: fields.direction is "to-braille" (default) or "to-text". */
export function brailleFromFields(text: string, fields: Record<string, string | undefined> = {}): string {
    return (fields.direction === "to-text" ? brailleToText(text) : textToBraille(text)).text;
}
