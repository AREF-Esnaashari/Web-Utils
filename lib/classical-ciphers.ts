/**
 * DOM-free classical ciphers: Caesar (any shift), ROT13, Atbash and Vigenère.
 * Only A–Z / a–z are changed; case, digits, spaces and punctuation stay as they are.
 */

export type CipherId = "caesar" | "rot13" | "atbash" | "vigenere";
export type CipherMode = "encrypt" | "decrypt";

export const CIPHERS: { id: CipherId; label: string; note: string }[] = [
    { id: "caesar", label: "Caesar shift", note: "Each letter moves a fixed number of places." },
    { id: "rot13", label: "ROT13", note: "Caesar with shift 13; encrypting and decrypting are the same." },
    { id: "atbash", label: "Atbash", note: "A↔Z, B↔Y … ; encrypting and decrypting are the same." },
    { id: "vigenere", label: "Vigenère", note: "Shifts follow the letters of a keyword." },
];

const mod26 = (value: number) => ((value % 26) + 26) % 26;

function mapLetters(text: string, map: (index: number, letterNumber: number) => number): string {
    let letterNumber = 0;
    return text.replace(/[a-z]/gi, (char) => {
        const base = char <= "Z" ? 65 : 97;
        return String.fromCharCode(base + mod26(map(char.charCodeAt(0) - base, letterNumber++)));
    });
}

/** Parses a whole-number shift; negative and large shifts are allowed (they wrap). */
export function parseShift(raw: string | undefined, fallback = 3): number {
    const text = (raw ?? "").trim();
    if (!text) return fallback;
    if (!/^[+-]?\d+$/.test(text)) throw new Error(`Shift must be a whole number, not "${text}".`);
    return Number(text);
}

export function caesar(text: string, shift: number, mode: CipherMode = "encrypt"): string {
    if (!Number.isInteger(shift)) throw new Error("Shift must be a whole number.");
    const amount = mode === "decrypt" ? -shift : shift;
    return mapLetters(text, (index) => index + amount);
}

export function rot13(text: string): string {
    return caesar(text, 13);
}

export function atbash(text: string): string {
    return mapLetters(text, (index) => 25 - index);
}

export function vigenere(text: string, key: string, mode: CipherMode = "encrypt"): string {
    const shifts = [...key.toLowerCase()].filter((char) => /[a-z]/.test(char)).map((char) => char.charCodeAt(0) - 97);
    if (!shifts.length) throw new Error("Enter a keyword with at least one letter (A–Z).");
    const sign = mode === "decrypt" ? -1 : 1;
    return mapLetters(text, (index, letterNumber) => index + sign * shifts[letterNumber % shifts.length]);
}

export interface CipherOptions {
    cipher: CipherId;
    mode: CipherMode;
    shift?: number;
    key?: string;
}

export function runCipher(text: string, options: CipherOptions): string {
    switch (options.cipher) {
        case "caesar":
            return caesar(text, options.shift ?? 3, options.mode);
        case "rot13":
            return rot13(text);
        case "atbash":
            return atbash(text);
        case "vigenere":
            return vigenere(text, options.key ?? "", options.mode);
        default:
            throw new Error("Choose Caesar, ROT13, Atbash or Vigenère.");
    }
}

/** All 25 non-trivial Caesar decryptions, for text whose shift is unknown. */
export function caesarBruteForce(text: string): { shift: number; text: string }[] {
    return Array.from({ length: 25 }, (_, index) => ({ shift: index + 1, text: caesar(text, index + 1, "decrypt") }));
}

/**
 * Field entry point for the catalog/MCP. fields.cipher (default: caesar),
 * fields.mode (encrypt|decrypt), fields.a or fields.shift (default 13 for
 * backwards compatibility), fields.key for Vigenère.
 */
export function cipherFromFields(text: string, fields: Record<string, string | undefined>): string {
    const cipher = ((fields.cipher || "caesar").trim().toLowerCase() as CipherId);
    if (!CIPHERS.some((item) => item.id === cipher)) throw new Error("Cipher must be caesar, rot13, atbash or vigenere.");
    const rawMode = (fields.mode || "encrypt").trim().toLowerCase();
    if (rawMode !== "encrypt" && rawMode !== "decrypt") throw new Error("Mode must be encrypt or decrypt.");
    return runCipher(text, { cipher, mode: rawMode, shift: parseShift(fields.shift ?? fields.a, 13), key: fields.key });
}
