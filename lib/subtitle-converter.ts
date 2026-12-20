import {
    detectSubtitleFormat,
    formatAssTime,
    formatClock,
    parseSubtitles,
    parseTimecode,
    serializeSubtitles,
    SubtitleSyncError,
    type ParsedSubtitles,
    type SubtitleCue,
    type SubtitleFormat,
} from "@/lib/subtitle-sync";

export type SubtitleInputFormat = SubtitleFormat | "sbv";
export type SubtitleOutputFormat = SubtitleInputFormat | "txt";

export interface SubtitleConvertOptions {
    sourceFormat?: SubtitleInputFormat | "auto";
    targetFormat: SubtitleOutputFormat;
    stripTags?: boolean;
    includeTxtTimestamps?: boolean;
}

export interface SubtitleConvertResult {
    text: string;
    sourceFormat: SubtitleInputFormat;
    targetFormat: SubtitleOutputFormat;
    cueCount: number;
    firstStart: number | null;
    lastEnd: number | null;
    strippedTagCount: number;
}

export class SubtitleConvertError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "SubtitleConvertError";
    }
}

export const SUBTITLE_OUTPUT_FORMATS: readonly SubtitleOutputFormat[] = ["srt", "vtt", "ass", "sbv", "txt"];

export const SUBTITLE_FORMAT_LABEL: Record<SubtitleOutputFormat, string> = {
    srt: "SRT",
    vtt: "WebVTT (.vtt)",
    ass: "ASS / SSA",
    sbv: "SBV (YouTube)",
    txt: "Plain Text (.txt)",
};

export const SUBTITLE_OUTPUT_EXTENSION: Record<SubtitleOutputFormat, string> = {
    srt: "srt",
    vtt: "vtt",
    ass: "ass",
    sbv: "sbv",
    txt: "txt",
};

export const SUBTITLE_OUTPUT_MIME: Record<SubtitleOutputFormat, string> = {
    srt: "application/x-subrip",
    vtt: "text/vtt",
    ass: "text/plain",
    sbv: "text/plain",
    txt: "text/plain",
};

const SBV_TIMING_RE = /^\s*(\d+:\d{1,2}:\d{2}(?:[.,]\d{1,3})?)\s*,\s*(\d+:\d{1,2}:\d{2}(?:[.,]\d{1,3})?)\s*$/;
const ASS_TAG_RE = /\{[^}]*\}/g;
const HTML_CUE_TAG_RE = /<\/?(?:i|b|u|s|font|ruby|rt|rp|c|v|lang)(?:\b[^>]*)?>/gi;
const DEFAULT_ASS_FORMAT = ["Layer", "Start", "End", "Style", "Name", "MarginL", "MarginR", "MarginV", "Effect", "Text"];

const ASS_HEADER = [
    "[Script Info]",
    "ScriptType: v4.00+",
    "WrapStyle: 0",
    "ScaledBorderAndShadow: yes",
    "PlayResX: 1920",
    "PlayResY: 1080",
    "",
    "[V4+ Styles]",
    "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
    "Style: Default,Arial,48,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,2,1,2,20,20,20,1",
    "",
    "[Events]",
    "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text",
].join("\n");

function normalizeLineEndings(content: string): string {
    return content.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

function formatSbvTime(ms: number): string {
    const total = Math.max(0, Math.round(ms));
    const hours = Math.floor(total / 3_600_000);
    const minutes = String(Math.floor((total % 3_600_000) / 60_000)).padStart(2, "0");
    const seconds = String(Math.floor((total % 60_000) / 1000)).padStart(2, "0");
    const millis = String(total % 1000).padStart(3, "0");
    return `${hours}:${minutes}:${seconds}.${millis}`;
}

/** Detect SRT, WebVTT, ASS/SSA, or YouTube SBV from subtitle text and optional filename. */
export function detectSubtitleConversionFormat(content: string, fileName?: string): SubtitleInputFormat | null {
    const text = normalizeLineEndings(content).trimStart();
    if (!text) return null;

    const base = detectSubtitleFormat(text);
    if (base) return base;

    const firstLines = text.split("\n").slice(0, 8);
    if (firstLines.some((line) => SBV_TIMING_RE.test(line))) {
        return "sbv";
    }

    if (fileName) {
        const lower = fileName.toLowerCase();
        if (lower.endsWith(".sbv")) return "sbv";
        if (lower.endsWith(".vtt")) return "vtt";
        if (lower.endsWith(".ass") || lower.endsWith(".ssa")) return "ass";
        if (lower.endsWith(".srt")) return "srt";
    }

    return null;
}

function parseSbv(content: string): { format: "sbv"; cues: SubtitleCue[] } {
    const blocks = normalizeLineEndings(content)
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean);
    const cues: SubtitleCue[] = [];

    for (const [index, block] of blocks.entries()) {
        const lines = block.split("\n");
        const label = `Cue ${index + 1}`;
        const timingMatch = SBV_TIMING_RE.exec(lines[0] ?? "");
        if (!timingMatch) {
            throw new SubtitleConvertError(
                `${label} is missing a valid SBV timing line. Expected something like 0:00:01.000,0:00:03.500.`,
            );
        }
        try {
            const start = parseTimecode(timingMatch[1], label);
            const end = parseTimecode(timingMatch[2], label);
            if (end < start) {
                throw new SubtitleConvertError(
                    `${label} ends before it starts (${formatClock(start)} --> ${formatClock(end)}).`,
                );
            }
            cues.push({ start, end, text: lines.slice(1).join("\n") });
        } catch (caught) {
            if (caught instanceof SubtitleConvertError) throw caught;
            throw new SubtitleConvertError(caught instanceof Error ? caught.message : `${label} has an invalid timestamp.`);
        }
    }

    if (!cues.length) {
        throw new SubtitleConvertError("No subtitle cues found in this SBV file.");
    }
    return { format: "sbv", cues };
}

/** Strip ASS override blocks (`{...}`) and HTML/VTT inline cue tags from cue text. */
export function stripSubtitleTags(text: string): { text: string; removed: number } {
    let removed = 0;
    const withoutAss = text.replace(ASS_TAG_RE, () => {
        removed += 1;
        return "";
    });
    const withoutHtml = withoutAss.replace(HTML_CUE_TAG_RE, () => {
        removed += 1;
        return "";
    });
    const cleaned = withoutHtml
        .split("\n")
        .map((line) => line.replace(/[ \t]{2,}/g, " ").trimEnd())
        .join("\n")
        .trim();
    return { text: cleaned, removed };
}

function normalizeCueLineBreaks(
    text: string,
    sourceFormat: SubtitleInputFormat,
    targetFormat: SubtitleOutputFormat,
): string {
    const asMultiline =
        sourceFormat === "ass"
            ? text.replace(/\\[Nn]/g, "\n").replace(/\\h/g, " ")
            : normalizeLineEndings(text);
    if (targetFormat === "ass") {
        return asMultiline.replace(/\n/g, "\\N");
    }
    return asMultiline;
}

function buildAssDocument(cues: SubtitleCue[]): string {
    const dialogues = cues.map((cue) => {
        const fields = Array.from({ length: DEFAULT_ASS_FORMAT.length }, () => "");
        fields[0] = "0";
        fields[1] = formatAssTime(cue.start);
        fields[2] = formatAssTime(cue.end);
        fields[3] = "Default";
        fields[5] = "0";
        fields[6] = "0";
        fields[7] = "0";
        fields[9] = cue.text;
        return `Dialogue: ${fields.join(",")}`;
    });
    return `${ASS_HEADER}\n${dialogues.join("\n")}\n`;
}

/** Convert subtitle text across SRT, WebVTT, ASS/SSA, YouTube SBV, and plain text locally. */
export function convertSubtitles(content: string, options: SubtitleConvertOptions): SubtitleConvertResult {
    const normalized = normalizeLineEndings(content);
    if (!normalized.trim()) {
        throw new SubtitleConvertError("Add a subtitle file or paste subtitle text first.");
    }

    const sourceFormat =
        options.sourceFormat && options.sourceFormat !== "auto"
            ? options.sourceFormat
            : detectSubtitleConversionFormat(normalized);

    if (!sourceFormat) {
        throw new SubtitleConvertError("Unsupported subtitle format. Use SRT, WebVTT, ASS/SSA, or SBV.");
    }

    let parsedCues: SubtitleCue[];
    let parsedAss: ParsedSubtitles | null = null;
    let parsedHeader = "";

    try {
        if (sourceFormat === "sbv") {
            parsedCues = parseSbv(normalized).cues;
        } else {
            const parsed = parseSubtitles(normalized, sourceFormat);
            parsedCues = parsed.cues;
            parsedHeader = parsed.header;
            if (sourceFormat === "ass") parsedAss = parsed;
        }
    } catch (caught) {
        if (caught instanceof SubtitleConvertError) throw caught;
        if (caught instanceof SubtitleSyncError) throw new SubtitleConvertError(caught.message);
        throw new SubtitleConvertError(caught instanceof Error ? caught.message : "Could not parse these subtitles.");
    }

    const stripTags = options.stripTags ?? false;
    let strippedTagCount = 0;

    const convertedCues: SubtitleCue[] = parsedCues.map((cue) => {
        let nextText = normalizeCueLineBreaks(cue.text, sourceFormat, options.targetFormat);
        if (stripTags) {
            const stripped = stripSubtitleTags(nextText);
            nextText = stripped.text;
            strippedTagCount += stripped.removed;
        }
        return {
            ...cue,
            text: nextText,
        };
    });

    let outputText: string;
    if (options.targetFormat === "srt") {
        outputText = serializeSubtitles({ format: "srt", cues: convertedCues, header: "" });
    } else if (options.targetFormat === "vtt") {
        const vttHeader = parsedHeader && /^WEBVTT\b/i.test(parsedHeader) ? parsedHeader : "WEBVTT";
        const vttCues = convertedCues.map((cue) => ({
            ...cue,
            id: sourceFormat === "vtt" ? cue.id : undefined,
            settings: sourceFormat === "vtt" ? cue.settings : undefined,
        }));
        outputText = serializeSubtitles({ format: "vtt", cues: vttCues, header: vttHeader });
    } else if (options.targetFormat === "ass") {
        if (parsedAss) {
            outputText = serializeSubtitles({ ...parsedAss, cues: convertedCues });
        } else {
            outputText = buildAssDocument(convertedCues);
        }
    } else if (options.targetFormat === "sbv") {
        outputText = `${convertedCues
            .map((cue) => `${formatSbvTime(cue.start)},${formatSbvTime(cue.end)}\n${cue.text}`)
            .join("\n\n")}\n`;
    } else {
        const includeTimes = options.includeTxtTimestamps ?? false;
        const blocks = convertedCues
            .map((cue) => {
                const body = cue.text.trim();
                if (!body && !includeTimes) return "";
                if (includeTimes) {
                    return `[${formatClock(cue.start)} - ${formatClock(cue.end)}]${body ? `\n${body}` : ""}`;
                }
                return body;
            })
            .filter(Boolean);
        outputText = blocks.length ? `${blocks.join("\n\n")}\n` : "";
    }

    return {
        text: outputText,
        sourceFormat,
        targetFormat: options.targetFormat,
        cueCount: convertedCues.length,
        firstStart: convertedCues[0]?.start ?? null,
        lastEnd: convertedCues[convertedCues.length - 1]?.end ?? null,
        strippedTagCount,
    };
}

/** Build the downloaded filename for a converted subtitle file. */
export function buildConvertedSubtitleFilename(inputName: string, targetFormat: SubtitleOutputFormat): string {
    const ext = SUBTITLE_OUTPUT_EXTENSION[targetFormat];
    const base = inputName.trim().replace(/\.[^.]+$/, "");
    return `${base || "subtitles"}.${ext}`;
}
