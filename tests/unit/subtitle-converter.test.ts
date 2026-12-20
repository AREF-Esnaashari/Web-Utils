import { describe, expect, it } from "vitest";
import { runCatalogTool } from "@/lib/catalog/ops";
import { isThinCatalogPath, shippedCatalogSlugs } from "@/lib/catalog";
import { IMPLEMENTED_CATALOG_SLUGS } from "@/lib/constants/tools";
import {
    buildConvertedSubtitleFilename,
    convertSubtitles,
    detectSubtitleConversionFormat,
    SubtitleConvertError,
} from "@/lib/subtitle-converter";

const SAMPLE_SRT = [
    "1",
    "00:00:01,000 --> 00:00:03,500",
    "<i>Hello</i> world",
    "",
    "2",
    "00:00:04,250 --> 00:00:06,000",
    "Line one",
    "Line two",
    "",
].join("\n");

const SAMPLE_VTT = [
    "WEBVTT",
    "Kind: captions",
    "",
    "intro",
    "00:00:01.000 --> 00:00:02.500 align:start position:10%",
    "<c.highlight>Hi there</c>",
    "",
    "00:00:03.000 --> 00:00:04.500",
    "Second cue",
    "",
].join("\n");

const SAMPLE_ASS = [
    "[Script Info]",
    "Title: Demo",
    "",
    "[Events]",
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
    "Dialogue: 0,0:00:01.00,0:00:03.50,Default,,0,0,0,,{\\i1}First\\Nline{\\i0}",
    "Dialogue: 0,0:00:04.00,0:00:05.00,Default,,0,0,0,,Space\\htest",
    "",
].join("\n");

const SAMPLE_SBV = [
    "0:00:01.000,0:00:03.250",
    "YouTube caption one",
    "with two lines",
    "",
    "0:00:04.000,0:00:06.500",
    "Caption two",
    "",
].join("\n");

describe("subtitle converter", () => {
    it("converts SRT into VTT, ASS, SBV, and plain text (with and without timestamps)", () => {
        const toVtt = convertSubtitles(SAMPLE_SRT, { targetFormat: "vtt" });
        expect(toVtt.sourceFormat).toBe("srt");
        expect(toVtt.cueCount).toBe(2);
        expect(toVtt.text.startsWith("WEBVTT\n\n")).toBe(true);
        expect(toVtt.text).toContain("00:00:01.000 --> 00:00:03.500\n<i>Hello</i> world");
        expect(toVtt.text).toContain("00:00:04.250 --> 00:00:06.000\nLine one\nLine two");

        const toAss = convertSubtitles(SAMPLE_SRT, { targetFormat: "ass", stripTags: true });
        expect(toAss.strippedTagCount).toBe(2);
        expect(toAss.text).toContain("[Script Info]");
        expect(toAss.text).toContain("Dialogue: 0,0:00:01.00,0:00:03.50,Default,,0,0,0,,Hello world");
        expect(toAss.text).toContain("Dialogue: 0,0:00:04.25,0:00:06.00,Default,,0,0,0,,Line one\\NLine two");

        const toSbv = convertSubtitles(SAMPLE_SRT, { targetFormat: "sbv", stripTags: true });
        expect(toSbv.text).toBe(
            "0:00:01.000,0:00:03.500\nHello world\n\n0:00:04.250,0:00:06.000\nLine one\nLine two\n",
        );

        const toTxt = convertSubtitles(SAMPLE_SRT, {
            targetFormat: "txt",
            stripTags: true,
            includeTxtTimestamps: true,
        });
        expect(toTxt.text).toBe(
            "[00:00:01.000 - 00:00:03.500]\nHello world\n\n[00:00:04.250 - 00:00:06.000]\nLine one\nLine two\n",
        );
    });

    it("converts ASS line breaks and optionally strips ASS override tags", () => {
        const keepTags = convertSubtitles(SAMPLE_ASS, { targetFormat: "srt", stripTags: false });
        expect(keepTags.sourceFormat).toBe("ass");
        expect(keepTags.strippedTagCount).toBe(0);
        expect(keepTags.text).toContain("{\\i1}First\nline{\\i0}");
        expect(keepTags.text).toContain("Space test");

        const stripped = convertSubtitles(SAMPLE_ASS, { targetFormat: "vtt", stripTags: true });
        expect(stripped.strippedTagCount).toBe(2);
        expect(stripped.text).toContain("00:00:01.000 --> 00:00:03.500\nFirst\nline");
    });

    it("preserves VTT headers/settings on VTT->VTT and converts SBV <-> SRT", () => {
        const vttRoundTrip = convertSubtitles(SAMPLE_VTT, { targetFormat: "vtt", stripTags: true });
        expect(vttRoundTrip.text.startsWith("WEBVTT\nKind: captions\n\n")).toBe(true);
        expect(vttRoundTrip.text).toContain("intro\n00:00:01.000 --> 00:00:02.500 align:start position:10%\nHi there");

        const sbvToSrt = convertSubtitles(SAMPLE_SBV, { targetFormat: "srt" });
        expect(sbvToSrt.sourceFormat).toBe("sbv");
        expect(sbvToSrt.text).toContain("1\n00:00:01,000 --> 00:00:03,250\nYouTube caption one\nwith two lines");
        expect(sbvToSrt.text).toContain("2\n00:00:04,000 --> 00:00:06,500\nCaption two");
    });

    it("rejects empty, unsupported, reversed-time, and malformed subtitle inputs clearly", () => {
        expect(() => convertSubtitles("   ", { targetFormat: "srt" })).toThrow(SubtitleConvertError);
        expect(() => convertSubtitles("not subtitles at all", { targetFormat: "vtt" })).toThrow(/Unsupported subtitle format/);
        expect(() =>
            convertSubtitles("0:00:05.000,0:00:02.000\nBackwards", { sourceFormat: "sbv", targetFormat: "srt" }),
        ).toThrow(/ends before it starts/);
        expect(() =>
            convertSubtitles("1\n00:75:00,000 --> 00:76:00,000\nBad minute", { targetFormat: "vtt" }),
        ).toThrow(/above 59/);
    });

    it("detects formats with filename fallback and formats output filenames", () => {
        expect(detectSubtitleConversionFormat(SAMPLE_SBV)).toBe("sbv");
        expect(detectSubtitleConversionFormat("plain line", "captions.vtt")).toBe("vtt");
        expect(buildConvertedSubtitleFilename("movie.en.srt", "vtt")).toBe("movie.en.vtt");
        expect(buildConvertedSubtitleFilename("", "txt")).toBe("subtitles.txt");
    });

    it("wires runCatalogTool and registers subtitle-converter as a shipped indexable route", async () => {
        const res = await runCatalogTool("subtitle-converter", {
            files: [],
            text: SAMPLE_SRT,
            fields: { targetFormat: "vtt", stripTags: "true" },
        });
        expect(res.text).toContain("WEBVTT");
        expect(res.text).toContain("Hello world");
        expect(res.files?.[0].name).toBe("subtitles.vtt");

        expect(IMPLEMENTED_CATALOG_SLUGS.has("subtitle-converter")).toBe(true);
        expect(isThinCatalogPath("/subtitle-converter")).toBe(false);
        expect(shippedCatalogSlugs()).toContain("subtitle-converter");
    });
});
