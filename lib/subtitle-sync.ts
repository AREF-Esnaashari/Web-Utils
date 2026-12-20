export type SubtitleFormat = "srt" | "vtt" | "ass";

export interface SubtitleCue {
    start: number;
    end: number;
    text: string;
    id?: string;
    settings?: string;
    assFields?: string[];
}

export interface AssSegment {
    kind: "raw" | "cue";
    text?: string;
    cueIndex?: number;
}

export interface ParsedSubtitles {
    format: SubtitleFormat;
    cues: SubtitleCue[];
    header: string;
    assFormat?: string[];
    assSegments?: AssSegment[];
}

export interface ShiftOptions {
    offsetMs: number;
    clamp?: boolean;
}

export interface ShiftResult {
    text: string;
    format: SubtitleFormat;
    cueCount: number;
    offsetMs: number;
    clamped: number;
    dropped: number;
    firstStart: number | null;
    lastEnd: number | null;
}

export class SubtitleSyncError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "SubtitleSyncError";
    }
}

const DEFAULT_ASS_FORMAT = [
    "Layer",
    "Start",
    "End",
    "Style",
    "Name",
    "MarginL",
    "MarginR",
    "MarginV",
    "Effect",
    "Text",
];

const TIMECODE = /^(?:(\d+):)?(\d{1,2}):(\d{2})(?:[:.,](\d{1,3}))?$/;

function pad(value: number, length = 2): string {
    return String(value).padStart(length, "0");
}

export function formatClock(ms: number): string {
    const total = Math.max(0, Math.round(ms));
    const hours = Math.floor(total / 3_600_000);
    const minutes = Math.floor((total % 3_600_000) / 60_000);
    const seconds = Math.floor((total % 60_000) / 1000);
    const millis = total % 1000;
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(millis, 3)}`;
}

export function formatOffset(ms: number): string {
    const sign = ms < 0 ? "-" : "+";
    return `${sign}${formatClock(Math.abs(ms))}`;
}

export function formatSrtTime(ms: number): string {
    return formatClock(ms).replace(".", ",");
}

export function formatVttTime(ms: number): string {
    return formatClock(ms);
}

export function formatAssTime(ms: number): string {
    const total = Math.max(0, Math.round(ms / 10) * 10);
    const hours = Math.floor(total / 3_600_000);
    const minutes = Math.floor((total % 3_600_000) / 60_000);
    const seconds = Math.floor((total % 60_000) / 1000);
    const centiseconds = Math.floor((total % 1000) / 10);
    return `${hours}:${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
}

export function parseTimecode(value: string, label: string): number {
    const match = TIMECODE.exec(value.trim());
    if (!match) {
        throw new SubtitleSyncError(
            `${label}: "${value.trim()}" is not a valid timestamp. Use hh:mm:ss,mmm (SRT), hh:mm:ss.mmm (VTT) or h:mm:ss.cc (ASS).`,
        );
    }
    const hours = Number(match[1] ?? "0");
    const minutes = Number(match[2]);
    const seconds = Number(match[3]);
    if (minutes > 59 || seconds > 59) {
        throw new SubtitleSyncError(`${label}: "${value.trim()}" has minutes or seconds above 59.`);
    }
    const fraction = (match[4] ?? "0").padEnd(3, "0").slice(0, 3);
    return ((hours * 60 + minutes) * 60 + seconds) * 1000 + Number(fraction);
}

export function parseClockInput(value: string): number {
    const trimmed = value.trim();
    if (!trimmed) throw new SubtitleSyncError("Enter a time in seconds or as a timecode.");
    const sign = trimmed.startsWith("-") ? -1 : 1;
    const body = trimmed.replace(/^[+-]/, "");
    if (/^\d+(?:\.\d+)?$/.test(body)) {
        const seconds = Number(body);
        if (!Number.isFinite(seconds)) throw new SubtitleSyncError(`"${value}" is not a valid time.`);
        return sign * Math.round(seconds * 1000);
    }
    try {
        return sign * parseTimecode(body, "Time");
    } catch {
        throw new SubtitleSyncError(`"${value}" is not a valid time. Use seconds (1.5) or a timecode (00:00:01.500).`);
    }
}

function normalize(content: string): string {
    return content.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
}

export function detectSubtitleFormat(content: string): SubtitleFormat | null {
    const text = normalize(content).trimStart();
    if (!text) return null;
    if (/^WEBVTT\b/i.test(text)) return "vtt";
    if (/\[Events\]/i.test(text) && /^Dialogue\s*:/im.test(text)) return "ass";
    if (/-->/.test(text)) return "srt";
    return null;
}

function parseSrt(content: string): ParsedSubtitles {
    const blocks = content
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean);
    const cues: SubtitleCue[] = [];
    for (const [index, block] of blocks.entries()) {
        const lines = block.split("\n");
        const label = `Cue ${index + 1}`;
        const timingIndex = /^\d+$/.test(lines[0]?.trim() ?? "") && lines.length > 1 ? 1 : 0;
        const timing = /^\s*(\S+)\s*-->\s*(\S+)(?:\s+.*)?$/.exec(lines[timingIndex] ?? "");
        if (!timing) {
            throw new SubtitleSyncError(
                `${label} is missing a valid timing line. Expected something like 00:00:01,000 --> 00:00:04,000.`,
            );
        }
        const start = parseTimecode(timing[1], label);
        const end = parseTimecode(timing[2], label);
        if (end < start) {
            throw new SubtitleSyncError(
                `${label} ends before it starts (${formatClock(start)} --> ${formatClock(end)}).`,
            );
        }
        cues.push({ start, end, text: lines.slice(timingIndex + 1).join("\n") });
    }
    if (!cues.length) throw new SubtitleSyncError("No subtitle cues found. Use an SRT, VTT, ASS or SSA file.");
    return { format: "srt", cues, header: "" };
}

function parseVtt(content: string): ParsedSubtitles {
    const lines = content.split("\n");
    if (!/^WEBVTT\b/i.test(lines[0]?.trim() ?? "")) {
        throw new SubtitleSyncError("VTT files must start with WEBVTT.");
    }
    let headerEnd = lines.findIndex((line, index) => index > 0 && line.trim() === "");
    if (headerEnd === -1) headerEnd = lines.length;
    const header = lines.slice(0, headerEnd).join("\n");
    const blocks = lines
        .slice(headerEnd + 1)
        .join("\n")
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean);
    const cues: SubtitleCue[] = [];
    for (const [index, block] of blocks.entries()) {
        const blockLines = block.split("\n");
        if (/^(NOTE|STYLE|REGION)\b/.test(blockLines[0].trim())) continue;
        const label = `Cue ${index + 1}`;
        let id: string | undefined;
        let timingIndex = 0;
        if (!blockLines[0].includes("-->") && blockLines[1]?.includes("-->")) {
            id = blockLines[0].trim();
            timingIndex = 1;
        }
        const timing = /^\s*(\S+)\s*-->\s*(\S+)(?:\s+(.*))?$/.exec(blockLines[timingIndex] ?? "");
        if (!timing) {
            throw new SubtitleSyncError(
                `${label} is missing a valid timing line. Expected something like 00:00:01.000 --> 00:00:04.000.`,
            );
        }
        const start = parseTimecode(timing[1], label);
        const end = parseTimecode(timing[2], label);
        if (end < start) {
            throw new SubtitleSyncError(
                `${label} ends before it starts (${formatClock(start)} --> ${formatClock(end)}).`,
            );
        }
        cues.push({
            id,
            start,
            end,
            settings: timing[3]?.trim() || undefined,
            text: blockLines.slice(timingIndex + 1).join("\n"),
        });
    }
    if (!cues.length) throw new SubtitleSyncError("No subtitle cues found in this VTT file.");
    return { format: "vtt", cues, header };
}

function splitAssFields(value: string, count: number): string[] {
    const parts = value.split(",");
    if (parts.length <= count) return [...parts, ...Array.from({ length: count - parts.length }, () => "")];
    return [...parts.slice(0, count - 1), parts.slice(count - 1).join(",")];
}

function parseAss(content: string): ParsedSubtitles {
    const lines = content.split("\n");
    const cues: SubtitleCue[] = [];
    const segments: AssSegment[] = [];
    let formatFields: string[] = [];
    let inEvents = false;
    let sawEvents = false;
    for (const line of lines) {
        const trimmed = line.trim();
        if (/^\[Events\]$/i.test(trimmed)) {
            inEvents = true;
            sawEvents = true;
            segments.push({ kind: "raw", text: line });
            continue;
        }
        if (/^\[.*\]$/.test(trimmed)) {
            inEvents = false;
            segments.push({ kind: "raw", text: line });
            continue;
        }
        if (inEvents && /^Format\s*:/i.test(trimmed)) {
            formatFields = trimmed
                .slice(trimmed.indexOf(":") + 1)
                .split(",")
                .map((field) => field.trim());
            segments.push({ kind: "raw", text: line });
            continue;
        }
        if (inEvents && /^Dialogue\s*:/i.test(trimmed)) {
            const names = formatFields.length ? formatFields : DEFAULT_ASS_FORMAT;
            const fields = splitAssFields(trimmed.slice(trimmed.indexOf(":") + 1).trim(), names.length);
            const startIndex = names.findIndex((name) => name.toLowerCase() === "start");
            const endIndex = names.findIndex((name) => name.toLowerCase() === "end");
            const textIndex = names.findIndex((name) => name.toLowerCase() === "text");
            const label = `Dialogue ${cues.length + 1}`;
            const start = parseTimecode(fields[startIndex >= 0 ? startIndex : 1] ?? "", label);
            const end = parseTimecode(fields[endIndex >= 0 ? endIndex : 2] ?? "", label);
            if (end < start) {
                throw new SubtitleSyncError(
                    `${label} ends before it starts (${formatClock(start)} --> ${formatClock(end)}).`,
                );
            }
            cues.push({
                start,
                end,
                text: textIndex >= 0 ? (fields[textIndex] ?? "") : (fields[fields.length - 1] ?? ""),
                assFields: fields,
            });
            segments.push({ kind: "cue", cueIndex: cues.length - 1 });
            continue;
        }
        segments.push({ kind: "raw", text: line });
    }
    if (!sawEvents || !cues.length) {
        throw new SubtitleSyncError("No dialogue lines found. Use an ASS or SSA file with an [Events] section.");
    }
    return { format: "ass", cues, header: "", assFormat: formatFields, assSegments: segments };
}

export function parseSubtitles(content: string, format?: SubtitleFormat): ParsedSubtitles {
    const normalized = normalize(content);
    if (!normalized.trim()) throw new SubtitleSyncError("Add a subtitle file or paste subtitle text first.");
    const resolved = format ?? detectSubtitleFormat(normalized);
    if (!resolved) {
        throw new SubtitleSyncError("Unsupported subtitle format. Use SRT, VTT, ASS or SSA.");
    }
    if (resolved === "srt") return parseSrt(normalized);
    if (resolved === "vtt") return parseVtt(normalized);
    return parseAss(normalized);
}

export function serializeSubtitles(parsed: ParsedSubtitles): string {
    if (parsed.format === "srt") {
        return `${parsed.cues
            .map(
                (cue, index) =>
                    `${index + 1}\n${formatSrtTime(cue.start)} --> ${formatSrtTime(cue.end)}\n${cue.text}`,
            )
            .join("\n\n")}\n`;
    }
    if (parsed.format === "vtt") {
        const blocks = parsed.cues.map((cue) => {
            const timing = `${formatVttTime(cue.start)} --> ${formatVttTime(cue.end)}${
                cue.settings ? ` ${cue.settings}` : ""
            }`;
            return [cue.id, timing, cue.text].filter((part): part is string => part !== undefined).join("\n");
        });
        return `${parsed.header}\n\n${blocks.join("\n\n")}\n`;
    }
    const names = parsed.assFormat?.length ? parsed.assFormat : DEFAULT_ASS_FORMAT;
    const startIndex = names.findIndex((name) => name.toLowerCase() === "start");
    const endIndex = names.findIndex((name) => name.toLowerCase() === "end");
    const textIndex = names.findIndex((name) => name.toLowerCase() === "text");
    return (parsed.assSegments ?? [])
        .map((segment) => {
            if (segment.kind === "raw" || segment.cueIndex === undefined) return segment.text ?? "";
            const cue = parsed.cues[segment.cueIndex];
            const fields = [...(cue.assFields ?? [])];
            while (fields.length < names.length) fields.push("");
            fields[startIndex >= 0 ? startIndex : 1] = formatAssTime(cue.start);
            fields[endIndex >= 0 ? endIndex : 2] = formatAssTime(cue.end);
            if (textIndex >= 0) fields[textIndex] = cue.text;
            return `Dialogue: ${fields.join(",")}`;
        })
        .join("\n");
}

function shiftParsed(parsed: ParsedSubtitles, offsetMs: number, clamp: boolean): ShiftResult {
    const offset = Math.round(offsetMs);
    const kept: SubtitleCue[] = [];
    const indexMap = new Map<number, number>();
    let clamped = 0;
    let dropped = 0;
    parsed.cues.forEach((cue, index) => {
        const start = cue.start + offset;
        const end = cue.end + offset;
        if (!clamp && (start < 0 || end < 0)) {
            throw new SubtitleSyncError(
                `Offset ${formatOffset(offset)} moves cue ${index + 1} before 0:00. Use a smaller negative offset or enable clamping.`,
            );
        }
        if (end <= 0) {
            dropped += 1;
            return;
        }
        if (start < 0) clamped += 1;
        indexMap.set(index, kept.length);
        kept.push({ ...cue, start: Math.max(0, start), end });
    });
    if (!kept.length) {
        throw new SubtitleSyncError("This offset moves every cue before 0:00. Use a smaller negative offset.");
    }
    const assSegments = parsed.assSegments
        ?.map((segment) =>
            segment.kind === "cue" && segment.cueIndex !== undefined
                ? { ...segment, cueIndex: indexMap.get(segment.cueIndex) }
                : segment,
        )
        .filter((segment) => segment.kind !== "cue" || segment.cueIndex !== undefined);
    const shifted: ParsedSubtitles = { ...parsed, cues: kept, assSegments };
    return {
        text: serializeSubtitles(shifted),
        format: parsed.format,
        cueCount: kept.length,
        offsetMs: offset,
        clamped,
        dropped,
        firstStart: kept[0]?.start ?? null,
        lastEnd: kept[kept.length - 1]?.end ?? null,
    };
}

export function shiftSubtitles(content: string, { offsetMs, clamp = true }: ShiftOptions): ShiftResult {
    if (!Number.isFinite(offsetMs)) throw new SubtitleSyncError("Enter a finite offset in seconds.");
    return shiftParsed(parseSubtitles(content), offsetMs, clamp);
}

export function alignSubtitlesToFirstCue(
    content: string,
    targetMs: number,
    options: { clamp?: boolean } = {},
): ShiftResult {
    if (!Number.isFinite(targetMs) || targetMs < 0) {
        throw new SubtitleSyncError("Enter a target time of 0:00 or later.");
    }
    const parsed = parseSubtitles(content);
    const first = parsed.cues[0];
    return shiftParsed(parsed, Math.round(targetMs) - first.start, options.clamp ?? true);
}
