import { describe, expect, it } from "vitest";
import {
    alignSubtitlesToFirstCue,
    detectSubtitleFormat,
    formatAssTime,
    formatClock,
    formatOffset,
    formatSrtTime,
    formatVttTime,
    parseClockInput,
    parseSubtitles,
    shiftSubtitles,
    SubtitleSyncError,
} from "@/lib/subtitle-sync";

const SRT = [
    "1",
    "00:00:01,000 --> 00:00:03,000",
    "Hello",
    "",
    "2",
    "00:00:04,500 --> 00:00:06,000",
    "Second line",
    "with two rows",
    "",
].join("\n");

const VTT = [
    "WEBVTT",
    "Kind: captions",
    "",
    "00:00:01.000 --> 00:00:02.500 align:start position:10%",
    "Hello",
    "",
    "cue-2",
    "00:00:03.000 --> 00:00:04.000",
    "World",
    "",
].join("\n");

const ASS = [
    "[Script Info]",
    "Title: Demo",
    "",
    "[Events]",
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    "Dialogue: 0,0:00:01.00,0:00:03.50,Default,,0,0,0,,Hello, world",
    "Comment: 0,0:00:01.00,0:00:03.50,Default,,0,0,0,,keep me",
    "Dialogue: 0,0:00:04.00,0:00:05.00,Default,,0,0,0,,Second",
    "",
].join("\n");

describe("subtitle sync shifter", () => {
    it("shifts every SRT cue by a positive offset and preserves the text", () => {
        const result = shiftSubtitles(SRT, { offsetMs: 1500 });
        expect(result.format).toBe("srt");
        expect(result.cueCount).toBe(2);
        expect(result.offsetMs).toBe(1500);
        expect(result.clamped).toBe(0);
        expect(result.dropped).toBe(0);
        expect(result.firstStart).toBe(2500);
        expect(result.lastEnd).toBe(7500);
        expect(result.text).toContain("00:00:02,500 --> 00:00:04,500");
        expect(result.text).toContain("00:00:06,000 --> 00:00:07,500");
        expect(result.text).toContain("Second line\nwith two rows");
        expect(result.text).not.toContain("00:00:01,000");
    });

    it("clamps cues that cross zero and drops cues entirely before zero", () => {
        const partial = shiftSubtitles(SRT, { offsetMs: -2000 });
        expect(partial.clamped).toBe(1);
        expect(partial.dropped).toBe(0);
        expect(partial.text).toContain("00:00:00,000 --> 00:00:01,000");
        expect(partial.text).toContain("00:00:02,500 --> 00:00:04,000");

        const mixed = shiftSubtitles(SRT, { offsetMs: -5000 });
        expect(mixed.clamped).toBe(1);
        expect(mixed.dropped).toBe(1);
        expect(mixed.cueCount).toBe(1);
        expect(mixed.text).toContain("00:00:00,000 --> 00:00:01,000");
        expect(mixed.text).not.toContain("Hello");
    });

    it("refuses a negative offset that crosses zero when clamping is off", () => {
        expect(() => shiftSubtitles(SRT, { offsetMs: -2000, clamp: false })).toThrow(SubtitleSyncError);
        expect(() => shiftSubtitles(SRT, { offsetMs: -2000, clamp: false })).toThrow(/before 0:00/);
    });

    it("errors instead of returning an empty file when every cue is removed", () => {
        expect(() => shiftSubtitles(SRT, { offsetMs: -10_000 })).toThrow(/every cue before 0:00/);
    });

    it("keeps the VTT header, cue ids and cue settings", () => {
        const result = shiftSubtitles(VTT, { offsetMs: 500 });
        expect(result.format).toBe("vtt");
        expect(result.text.startsWith("WEBVTT\nKind: captions")).toBe(true);
        expect(result.text).toContain("00:00:01.500 --> 00:00:03.000 align:start position:10%");
        expect(result.text).toContain("cue-2\n00:00:03.500 --> 00:00:04.500");
        expect(result.clamped).toBe(0);
    });

    it("shifts ASS dialogue lines while leaving comments and headers alone", () => {
        const result = shiftSubtitles(ASS, { offsetMs: 1000 });
        expect(result.format).toBe("ass");
        expect(result.text).toContain("[Script Info]\nTitle: Demo");
        expect(result.text).toContain("Dialogue: 0,0:00:02.00,0:00:04.50,Default,,0,0,0,,Hello, world");
        expect(result.text).toContain("Comment: 0,0:00:01.00,0:00:03.50,Default,,0,0,0,,keep me");
        expect(result.text).toContain("Dialogue: 0,0:00:05.00,0:00:06.00,Default,,0,0,0,,Second");
    });

    it("rounds ASS timestamps to the centisecond precision of the format", () => {
        expect(formatAssTime(1005)).toBe("0:00:01.01");
        const result = shiftSubtitles(ASS, { offsetMs: 5 });
        expect(result.text).toContain("0:00:01.01,0:00:03.51");
    });

    it("aligns the first cue to a target time", () => {
        const result = alignSubtitlesToFirstCue(SRT, 5000);
        expect(result.offsetMs).toBe(4000);
        expect(result.firstStart).toBe(5000);
        expect(result.text).toContain("00:00:05,000 --> 00:00:07,000");
        expect(result.text).toContain("00:00:08,500 --> 00:00:10,000");
    });

    it("validates empty, unsupported and malformed input", () => {
        expect(() => shiftSubtitles("", { offsetMs: 0 })).toThrow(/subtitle file or paste/i);
        expect(() => shiftSubtitles("just some text", { offsetMs: 0 })).toThrow(/Unsupported subtitle format/);
        expect(() => shiftSubtitles("1\n00:00:05,000 --> 00:00:01,000\nBackwards", { offsetMs: 0 })).toThrow(
            /ends before it starts/,
        );
        expect(() => shiftSubtitles("1\nnot a timing line\nHello", { offsetMs: 0 })).toThrow(
            /Unsupported subtitle format/,
        );
        expect(() => parseSubtitles("1\nnot a timing line\nHello", "srt")).toThrow(/timing line/);
        expect(() => shiftSubtitles(SRT, { offsetMs: Number.NaN })).toThrow(/finite offset/);
        expect(() => alignSubtitlesToFirstCue(SRT, -1)).toThrow(/0:00 or later/);
    });

    it("detects formats from content and parses cue metadata", () => {
        expect(detectSubtitleFormat(SRT)).toBe("srt");
        expect(detectSubtitleFormat(VTT)).toBe("vtt");
        expect(detectSubtitleFormat(ASS)).toBe("ass");
        expect(detectSubtitleFormat("1\n00:00:01.000 --> 00:00:02.000\nDot SRT")).toBe("srt");
        expect(detectSubtitleFormat("nope")).toBeNull();

        const parsed = parseSubtitles(VTT);
        expect(parsed.format).toBe("vtt");
        expect(parsed.cues).toHaveLength(2);
        expect(parsed.cues[1].id).toBe("cue-2");
        expect(parsed.cues[0].settings).toBe("align:start position:10%");
    });

    it("does not leak state between runs and round-trips an offset", () => {
        const shifted = shiftSubtitles(SRT, { offsetMs: 2500 });
        const back = shiftSubtitles(shifted.text, { offsetMs: -2500 });
        expect(back.text).toBe(SRT);
        expect(SRT).toContain("00:00:01,000 --> 00:00:03,000");
    });

    it("formats and parses clock values", () => {
        expect(formatClock(3_723_456)).toBe("01:02:03.456");
        expect(formatSrtTime(3_723_456)).toBe("01:02:03,456");
        expect(formatVttTime(3_723_456)).toBe("01:02:03.456");
        expect(formatOffset(-1500)).toBe("-00:00:01.500");
        expect(parseClockInput("1.5")).toBe(1500);
        expect(parseClockInput("-2")).toBe(-2000);
        expect(parseClockInput("00:00:12.250")).toBe(12_250);
        expect(parseClockInput("01:02.5")).toBe(62_500);
        expect(() => parseClockInput("soon")).toThrow(/not a valid time/);
    });
});
