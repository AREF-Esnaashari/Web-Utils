import { changeCase } from "@/lib/mcp/server";

export { changeCase };

export const CASE_OPTIONS = [
    "upper",
    "lower",
    "title",
    "sentence",
    "camel",
    "pascal",
    "snake",
    "kebab",
    "constant",
] as const;

export type CaseOption = (typeof CASE_OPTIONS)[number];

export interface TextCounts {
    characters: number;
    charactersNoSpaces: number;
    words: number;
    lines: number;
    sentences: number;
    paragraphs: number;
    readingTimeMinutes: number;
}

export function countText(text: string): TextCounts {
    const wordCount = (text.match(/\S+/g) ?? []).length;
    return {
        characters: [...text].length,
        charactersNoSpaces: [...text.replace(/\s/g, "")].length,
        words: wordCount,
        lines: text === "" ? 0 : text.split(/\r?\n/).length,
        sentences: (text.match(/[^.!?]+[.!?]+/g) ?? []).length,
        paragraphs: text.split(/\n\s*\n/).filter((part) => part.trim()).length,
        readingTimeMinutes: Math.max(wordCount ? 1 : 0, Math.round(wordCount / 238)),
    };
}
