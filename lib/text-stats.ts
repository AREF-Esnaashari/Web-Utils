/**
 * Pure text statistics for the counter tools (characters, sentences,
 * paragraphs, lines, reading time). No DOM or React here.
 */

export interface StatRow {
    label: string;
    value: string;
    primary?: boolean;
}

const fmt = (n: number) => n.toLocaleString("en-US");

function graphemes(text: string): number {
    if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
        let count = 0;
        for (const segment of new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)) {
            void segment;
            count++;
        }
        return count;
    }
    return [...text].length;
}

export function countWords(text: string): number {
    return (text.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) ?? []).length;
}

export function characterStats(text: string, options: { limit?: number } = {}): StatRow[] {
    const chars = graphemes(text);
    const rows: StatRow[] = [
        { label: "Characters", value: fmt(chars), primary: true },
        { label: "Characters (no spaces)", value: fmt(graphemes(text.replace(/\s/g, ""))) },
        { label: "Letters", value: fmt((text.match(/\p{L}/gu) ?? []).length) },
        { label: "Digits", value: fmt((text.match(/\p{N}/gu) ?? []).length) },
        { label: "Spaces", value: fmt((text.match(/[ \t\u00a0]/g) ?? []).length) },
        { label: "Punctuation", value: fmt((text.match(/\p{P}/gu) ?? []).length) },
        { label: "Words", value: fmt(countWords(text)) },
        { label: "UTF-8 bytes", value: fmt(new TextEncoder().encode(text).length) },
    ];
    if (options.limit && options.limit > 0) {
        const left = options.limit - chars;
        rows.push({ label: left >= 0 ? "Characters left" : "Over limit by", value: fmt(Math.abs(left)) });
    }
    return rows;
}

export function splitSentences(text: string): string[] {
    const cleaned = text.replace(/\s+/g, " ").trim();
    if (!cleaned) return [];
    // Protect common abbreviations and decimals so they do not end a sentence.
    const protectedText = cleaned
        .replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|Inc|Ltd|No)\./gi, "$1\u0000")
        .replace(/(\d)\.(\d)/g, "$1\u0000$2");
    return (protectedText.match(/[^.!?…]+(?:[.!?…]+["'”’)\]]*|$)/g) ?? [])
        .map((s) => s.replace(/\u0000/g, ".").trim())
        .filter((s) => /[\p{L}\p{N}]/u.test(s));
}

export function sentenceStats(text: string): StatRow[] {
    const sentences = splitSentences(text);
    const words = sentences.map(countWords);
    const total = words.reduce((a, b) => a + b, 0);
    return [
        { label: "Sentences", value: fmt(sentences.length), primary: true },
        { label: "Words", value: fmt(countWords(text)) },
        { label: "Average words per sentence", value: sentences.length ? (total / sentences.length).toFixed(1) : "0" },
        { label: "Longest sentence (words)", value: fmt(words.length ? Math.max(...words) : 0) },
        { label: "Shortest sentence (words)", value: fmt(words.length ? Math.min(...words) : 0) },
        { label: "Questions", value: fmt(sentences.filter((s) => /\?["'”’)\]]*$/.test(s)).length) },
        { label: "Exclamations", value: fmt(sentences.filter((s) => /!["'”’)\]]*$/.test(s)).length) },
    ];
}

export function splitParagraphs(text: string, options: { singleLineBreaks?: boolean } = {}): string[] {
    const separator = options.singleLineBreaks ? /\r?\n/ : /\r?\n[ \t]*\r?\n/;
    return text
        .split(separator)
        .map((p) => p.trim())
        .filter(Boolean);
}

export function paragraphStats(text: string, options: { singleLineBreaks?: boolean } = {}): StatRow[] {
    const paragraphs = splitParagraphs(text, options);
    const words = paragraphs.map(countWords);
    const total = words.reduce((a, b) => a + b, 0);
    return [
        { label: "Paragraphs", value: fmt(paragraphs.length), primary: true },
        { label: "Words", value: fmt(total) },
        { label: "Sentences", value: fmt(splitSentences(text).length) },
        { label: "Average words per paragraph", value: paragraphs.length ? (total / paragraphs.length).toFixed(1) : "0" },
        { label: "Longest paragraph (words)", value: fmt(words.length ? Math.max(...words) : 0) },
        { label: "Shortest paragraph (words)", value: fmt(words.length ? Math.min(...words) : 0) },
    ];
}

export function lineStats(text: string): StatRow[] {
    const lines = text === "" ? [] : text.split(/\r\n|\r|\n/);
    const nonEmpty = lines.filter((l) => l.trim() !== "");
    const lengths = lines.map((l) => [...l].length);
    return [
        { label: "Total lines", value: fmt(lines.length), primary: true },
        { label: "Non-empty lines", value: fmt(nonEmpty.length) },
        { label: "Empty lines", value: fmt(lines.length - nonEmpty.length) },
        { label: "Unique lines", value: fmt(new Set(nonEmpty.map((l) => l.trim())).size) },
        { label: "Longest line (characters)", value: fmt(lengths.length ? Math.max(...lengths) : 0) },
        {
            label: "Average line length",
            value: lines.length ? (lengths.reduce((a, b) => a + b, 0) / lines.length).toFixed(1) : "0",
        },
    ];
}

export function formatDuration(minutes: number): string {
    const totalSeconds = Math.round(minutes * 60);
    if (totalSeconds === 0) return "0 sec";
    const h = Math.floor(totalSeconds / 3600);
    const m = Math.floor((totalSeconds % 3600) / 60);
    const s = totalSeconds % 60;
    const parts: string[] = [];
    if (h) parts.push(`${h} hr`);
    if (m) parts.push(`${m} min`);
    if (s && !h) parts.push(`${s} sec`);
    return parts.join(" ");
}

export function readingTimeStats(
    text: string,
    options: { wpm?: number; speakingWpm?: number } = {},
): StatRow[] {
    const { wpm = 238, speakingWpm = 150 } = options;
    if (!Number.isFinite(wpm) || wpm <= 0) throw new Error("Reading speed must be a positive number of words per minute.");
    if (!Number.isFinite(speakingWpm) || speakingWpm <= 0) throw new Error("Speaking speed must be a positive number of words per minute.");
    const words = countWords(text);
    return [
        { label: "Reading time", value: formatDuration(words / wpm), primary: true },
        { label: "Speaking time", value: formatDuration(words / speakingWpm) },
        { label: "Words", value: fmt(words) },
        { label: "Sentences", value: fmt(splitSentences(text).length) },
        { label: "Paragraphs", value: fmt(splitParagraphs(text).length) },
    ];
}

export function statsToText(rows: StatRow[]): string {
    return rows.map((row) => `${row.label}: ${row.value}`).join("\n");
}
