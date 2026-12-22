/** Unicode text styles for social bios and posts, built on the fancy-text maps. */
import { fancyText } from "@/lib/fancy-text-generator";

type Values = Record<string, string>;

export const italicText = (text: string, v: Values = {}) => (text ? fancyText(text, v.weight === "bold" ? "bold-italic" : v.family === "sans" ? "sans-italic" : "italic") : "");
export const smallCapsText = (text: string) => (text ? fancyText(text, "small-caps") : "");
export const strikethroughText = (text: string, v: Values = {}) => (text ? (v.style === "underline" ? fancyText(text, "underline") : v.style === "slash" ? [...text].map((c) => (/\s/.test(c) ? c : `${c}\u0338`)).join("") : fancyText(text, "strikethrough")) : "");
export const upsideDownText = (text: string, v: Values = {}) => {
    if (!text) return "";
    const flipped = fancyText(text, "upside-down");
    return v.order === "keep" ? [...flipped].reverse().join("") : flipped;
};
