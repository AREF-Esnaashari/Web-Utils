import { describe, expect, it } from "vitest";
import { isThinCatalogPath } from "@/lib/catalog";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import { youtubeChaptersFormatter } from "@/lib/tools/text";
import {
    MAX_YOUTUBE_CHAPTERS_INPUT_LENGTH,
    YOUTUBE_CHAPTER_SAMPLES,
    formatTimestamp,
    formatYoutubeChapters,
    parseChaptersOptionsFromFields,
    parseDurationInput,
    parseTimestampToSeconds,
} from "@/lib/youtube-chapters-formatter";

describe("youtube-chapters-formatter parsing & formatting", () => {
    it("parses M:SS, MM:SS, H:MM:SS, and subsecond timestamps", () => {
        expect(parseTimestampToSeconds("0:00")).toBe(0);
        expect(parseTimestampToSeconds("[02:15]")).toBe(135);
        expect(parseTimestampToSeconds("(1:05:30)")).toBe(3930);
        expect(parseTimestampToSeconds("04:12.500")).toBe(252);
        expect(() => parseTimestampToSeconds("01:75")).toThrow(/00–59/);
        expect(() => parseTimestampToSeconds("not-a-time")).toThrow(/Invalid timestamp/);
    });

    it("formats durations with auto, zero-padded mmss, and hhmmss modes", () => {
        expect(formatTimestamp(65, "auto", false)).toBe("1:05");
        expect(formatTimestamp(65, "mmss", false)).toBe("01:05");
        expect(formatTimestamp(65, "hhmmss", false)).toBe("0:01:05");
        expect(formatTimestamp(3665, "auto", false)).toBe("1:01:05");
    });

    it("normalizes mixed delimiters, sorts chronologically, strips list numbers, and computes durations", () => {
        const input = [
            "[00:00] - 1. Intro",
            "03:40 | Setup & install",
            "Demo walkthrough - 01:15",
        ].join("\n");

        const result = formatYoutubeChapters(input, {
            separator: "space",
            videoDurationSeconds: parseDurationInput("05:00"),
        });

        expect(result.isYoutubeValid).toBe(true);
        expect(result.issues).toEqual([]);
        expect(result.formatted).toBe(["0:00 Intro", "1:15 Demo walkthrough", "3:40 Setup & install"].join("\n"));
        expect(result.chapters.map((c) => c.durationSeconds)).toEqual([75, 145, 80]);
        expect(result.stats.shortestChapterSeconds).toBe(75);
    });

    it("aligns hours across all timestamps when any chapter reaches 1 hour+", () => {
        const result = formatYoutubeChapters(YOUTUBE_CHAPTER_SAMPLES[1].text);
        expect(result.isYoutubeValid).toBe(true);
        expect(result.stats.spansHours).toBe(true);
        expect(result.formatted.split("\n")[0]).toBe("0:00:00 Stream starts & announcements");
        expect(result.formatted.split("\n")[3]).toBe("1:02:10 Debugging edge cases");
    });

    it("supports positive/negative timestamp offsets, deduplication, and auto 0:00 insertion", () => {
        const shifted = formatYoutubeChapters("0:15 Intro\n0:45 Topic A\n0:45 Duplicate\n1:30 Wrap up", {
            offsetSeconds: -15,
            deduplicateTimestamps: true,
            separator: "dash",
        });
        expect(shifted.formatted).toBe(["0:00 - Intro", "0:30 - Topic A", "1:15 - Wrap up"].join("\n"));
        expect(shifted.isYoutubeValid).toBe(true);
        expect(shifted.issues.some((i) => i.level === "warning")).toBe(true);

        const padded = formatYoutubeChapters("0:30 Part one\n1:00 Part two", {
            autoAddZeroChapter: true,
            zeroChapterTitle: "Opening",
        });
        expect(padded.formatted.split("\n")[0]).toBe("0:00 Opening");
        expect(padded.isYoutubeValid).toBe(true);
    });

    it("flags official YouTube rule violations clearly", () => {
        const missingZeroAndTooShort = formatYoutubeChapters("0:10 Start\n0:15 Quick clip");
        expect(missingZeroAndTooShort.isYoutubeValid).toBe(false);
        const messages = missingZeroAndTooShort.issues.map((i) => i.message).join("\n");
        expect(messages).toContain("start at 0:00");
        expect(messages).toContain("at least 3 chapters");
        expect(messages).toContain("at least 10 seconds");

        const badOffset = formatYoutubeChapters("0:05 Intro\n0:30 Next\n1:00 End", { offsetSeconds: -10 });
        expect(badOffset.isYoutubeValid).toBe(false);
        expect(badOffset.issues[0].message).toContain("before 0:00");
    });

    it("rejects empty or oversized input cleanly", () => {
        expect(() => formatYoutubeChapters("")).toThrow(/Paste timestamps/);
        expect(() => formatYoutubeChapters("a".repeat(MAX_YOUTUBE_CHAPTERS_INPUT_LENGTH + 1))).toThrow(/exceeds/);
    });

    it("wires fields and options cleanly through text tool and catalog runner", async () => {
        const sample = "0:00 Intro\n0:30 Setup\n1:15 Finish";
        expect(youtubeChaptersFormatter(sample, { separator: "pipe", timestampFormat: "mmss" })).toBe(
            "00:00 | Intro\n00:30 | Setup\n01:15 | Finish",
        );

        expect(parseChaptersOptionsFromFields({ separator: "dash", offset: "5" })).toMatchObject({
            separator: "dash",
            offsetSeconds: 5,
        });

        const res = await runCatalogTool("youtube-chapters-formatter", {
            files: [],
            text: sample,
            fields: { separator: "emdash" },
        });
        expect(res.text).toBe("0:00 — Intro\n0:30 — Setup\n1:15 — Finish");
        await expect(
            runCatalogTool("youtube-chapters-formatter", { files: [], text: "no timestamps here", fields: {} }),
        ).rejects.toThrow(/timestamp/i);
    });

    it("registers youtube-chapters-formatter as a shipped non-thin catalog route", () => {
        expect(IMPLEMENTED_CATALOG_SLUGS.has("youtube-chapters-formatter")).toBe(true);
        expect(isThinCatalogPath("/youtube-chapters-formatter")).toBe(false);
    });
});
