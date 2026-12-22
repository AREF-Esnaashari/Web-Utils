import { describe, expect, it } from "vitest";
import {
    characterStats,
    countWords,
    formatDuration,
    lineStats,
    paragraphStats,
    readingTimeStats,
    sentenceStats,
    splitParagraphs,
    splitSentences,
    statsToText,
    type StatRow,
} from "@/lib/text-stats";

const byLabel = (rows: StatRow[]) => Object.fromEntries(rows.map((row) => [row.label, row.value]));

describe("countWords", () => {
    it("counts words including contractions and hyphenated words", () => {
        expect(countWords("It's a well-known fact, 42 times.")).toBe(6);
        expect(countWords("   ")).toBe(0);
    });
});

describe("characterStats", () => {
    it("counts characters, emoji as one, and bytes", () => {
        const r = byLabel(characterStats("Hi 👋!"));
        expect(r.Characters).toBe("5");
        expect(r["Characters (no spaces)"]).toBe("4");
        expect(r.Letters).toBe("2");
        expect(r.Punctuation).toBe("1");
        expect(r["UTF-8 bytes"]).toBe("8");
    });
    it("reports remaining and over-limit counts", () => {
        expect(byLabel(characterStats("abc", { limit: 5 }))["Characters left"]).toBe("2");
        expect(byLabel(characterStats("abcdef", { limit: 5 }))["Over limit by"]).toBe("1");
        expect(byLabel(characterStats("")).Characters).toBe("0");
    });
});

describe("sentences", () => {
    it("ignores abbreviations and decimals", () => {
        expect(splitSentences("Dr. Smith paid 3.50 dollars. Really? Yes!")).toHaveLength(3);
        expect(splitSentences("No ending punctuation")).toHaveLength(1);
        expect(splitSentences("")).toEqual([]);
        expect(splitSentences("...")).toEqual([]);
    });
    it("reports averages and kinds", () => {
        const r = byLabel(sentenceStats("One two three. Four? Five six!"));
        expect(r.Sentences).toBe("3");
        expect(r["Average words per sentence"]).toBe("2.0");
        expect(r["Longest sentence (words)"]).toBe("3");
        expect(r.Questions).toBe("1");
        expect(r.Exclamations).toBe("1");
        expect(byLabel(sentenceStats("")).Sentences).toBe("0");
    });
});

describe("paragraphs", () => {
    it("splits on blank lines or single line breaks", () => {
        expect(splitParagraphs("a\nb\n\n  \nc")).toEqual(["a\nb", "c"]);
        expect(splitParagraphs("a\nb\n\nc", { singleLineBreaks: true })).toEqual(["a", "b", "c"]);
        expect(byLabel(paragraphStats("one two\n\nthree")).Paragraphs).toBe("2");
        expect(byLabel(paragraphStats("")).Paragraphs).toBe("0");
    });
});

describe("lineStats", () => {
    it("counts total, empty and unique lines", () => {
        const r = byLabel(lineStats("a\r\n\nb\na"));
        expect(r["Total lines"]).toBe("4");
        expect(r["Empty lines"]).toBe("1");
        expect(r["Unique lines"]).toBe("2");
        expect(byLabel(lineStats(""))["Total lines"]).toBe("0");
    });
});

describe("reading time", () => {
    it("formats durations", () => {
        expect(formatDuration(0)).toBe("0 sec");
        expect(formatDuration(1.5)).toBe("1 min 30 sec");
        expect(formatDuration(61)).toBe("1 hr 1 min");
    });
    it("uses the chosen speeds and validates them", () => {
        const words = Array.from({ length: 300 }, () => "word").join(" ");
        const r = byLabel(readingTimeStats(words, { wpm: 300, speakingWpm: 150 }));
        expect(r["Reading time"]).toBe("1 min");
        expect(r["Speaking time"]).toBe("2 min");
        expect(() => readingTimeStats("x", { wpm: 0 })).toThrow(/Reading speed/);
        expect(() => readingTimeStats("x", { speakingWpm: Number.NaN })).toThrow(/Speaking speed/);
    });
    it("serialises rows", () => {
        expect(statsToText([{ label: "A", value: "1" }])).toBe("A: 1");
    });
});
