export const YOUTUBE_MIN_CHAPTERS = 3;
export const YOUTUBE_MIN_CHAPTER_SECONDS = 10;
export const MAX_YOUTUBE_CHAPTERS_INPUT_LENGTH = 100_000;

export type ChapterSeparator = "space" | "dash" | "pipe" | "emdash";
export type TimestampFormat = "auto" | "mmss" | "hhmmss";

export interface YoutubeChaptersOptions {
    separator?: ChapterSeparator;
    timestampFormat?: TimestampFormat;
    offsetSeconds?: number;
    sortByTimestamp?: boolean;
    deduplicateTimestamps?: boolean;
    autoAddZeroChapter?: boolean;
    zeroChapterTitle?: string;
    stripNumberPrefix?: boolean;
    videoDurationSeconds?: number | null;
}

export interface YoutubeChapterItem {
    lineNumber: number;
    seconds: number;
    timestamp: string;
    title: string;
    durationSeconds: number | null;
}

export interface YoutubeChapterIssue {
    level: "error" | "warning";
    message: string;
    lineNumber?: number;
}

export interface YoutubeChaptersResult {
    formatted: string;
    chapters: YoutubeChapterItem[];
    issues: YoutubeChapterIssue[];
    isYoutubeValid: boolean;
    stats: {
        totalChapters: number;
        validTimestamps: number;
        shortestChapterSeconds: number | null;
        spansHours: boolean;
    };
}

export const YOUTUBE_CHAPTER_SAMPLES: ReadonlyArray<{ label: string; text: string; duration?: string }> = [
    {
        label: "Messy notes -> clean chapters",
        text: [
            "[00:00] - Intro & what we are building",
            "01:18 Quick tour of the project",
            "03:45 Setting up the local environment",
            "02:30 Installing dependencies (oops out of order)",
            "07:12 Building the main workflow",
            "11:05 Testing and final wrap-up",
        ].join("\n"),
        duration: "14:20",
    },
    {
        label: "Long livestream (1h+)",
        text: [
            "0:00 Stream starts & announcements",
            "08:40 Architecture overview",
            "34:15 Live coding Q&A",
            "1:02:10 Debugging edge cases",
            "1:24:45 Performance benchmarks & takeaways",
        ].join("\n"),
        duration: "1:35:00",
    },
];

const SEPARATOR_MAP: Record<ChapterSeparator, string> = {
    space: " ",
    dash: " - ",
    pipe: " | ",
    emdash: " — ",
};

/** Parse a timestamp token (`M:SS`, `MM:SS`, `H:MM:SS`, optionally `.ms`) into whole seconds. */
export function parseTimestampToSeconds(token: string): number {
    const cleaned = token.trim().replace(/[()[\]]/g, "");
    const normalized = cleaned.replace(/,\d+$/, "").replace(/^(\d+(?:[:.]\d{2}){1,2})\.\d+$/, "$1");
    const match = /^(\d{1,3})[:.](\d{2})(?:[:.](\d{2}))?$/.exec(normalized);
    if (!match) {
        throw new Error(`Invalid timestamp "${token}". Use M:SS or H:MM:SS.`);
    }

    if (match[3] !== undefined) {
        const hours = Number(match[1]);
        const minutes = Number(match[2]);
        const seconds = Number(match[3]);
        if (minutes >= 60 || seconds >= 60) {
            throw new Error(`Invalid timestamp "${token}". Minutes and seconds must be 00–59.`);
        }
        return hours * 3600 + minutes * 60 + seconds;
    }

    const minutes = Number(match[1]);
    const seconds = Number(match[2]);
    if (seconds >= 60) {
        throw new Error(`Invalid timestamp "${token}". Seconds must be 00–59.`);
    }
    return minutes * 60 + seconds;
}

/** Parse optional total video length (`M:SS`, `H:MM:SS`, or whole seconds) into seconds. */
export function parseDurationInput(raw: string): number | null {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    if (/^\d+$/.test(trimmed)) {
        const sec = Number(trimmed);
        if (!Number.isSafeInteger(sec) || sec <= 0) {
            throw new Error("Video duration must be a positive number of seconds or M:SS.");
        }
        return sec;
    }
    const sec = parseTimestampToSeconds(trimmed);
    if (sec <= 0) {
        throw new Error("Video duration must be greater than 0:00.");
    }
    return sec;
}

/** Format non-negative whole seconds using the chosen YouTube timestamp convention. */
export function formatTimestamp(seconds: number, format: TimestampFormat, forceHours: boolean): string {
    const clamped = Math.max(0, Math.floor(seconds));
    const hrs = Math.floor(clamped / 3600);
    const mins = Math.floor((clamped % 3600) / 60);
    const secs = clamped % 60;
    const pad2 = (n: number) => String(n).padStart(2, "0");

    if (format === "hhmmss" || hrs > 0 || forceHours) {
        return `${hrs}:${pad2(mins)}:${pad2(secs)}`;
    }
    if (format === "mmss") {
        return `${pad2(mins)}:${pad2(secs)}`;
    }
    return `${mins}:${pad2(secs)}`;
}

const LEADING_TS_RE = /^[\s•*-]*(?:\[([^\]]+)\]|\(([^)]+)\)|(\d{1,3}(?:[:.]\d{2}){1,2}(?:[.,]\d+)?))\s*(?:[-–—|:•@]\s*|\s+)?(.*)$/;
const TRAILING_TS_RE = /^(.+?)\s*(?:[-–—|@]\s*|\s+)(?:\[([^\]]+)\]|\(([^)]+)\)|(\d{1,3}(?:[:.]\d{2}){1,2}(?:[.,]\d+)?))\s*$/;

function cleanTitle(rawTitle: string, stripNumberPrefix: boolean): string {
    let title = rawTitle.replace(/^[-–—|:•]+\s*/, "").replace(/\s+/g, " ").trim();
    if (stripNumberPrefix) {
        title = title.replace(/^(?:\d{1,3}[.)]\s+)/, "").trim();
    }
    return title;
}

function normalizeOptions(options: YoutubeChaptersOptions = {}): Required<YoutubeChaptersOptions> {
    const separator = options.separator ?? "space";
    if (!(separator in SEPARATOR_MAP)) {
        throw new Error(`Unsupported separator "${String(separator)}".`);
    }
    const timestampFormat = options.timestampFormat ?? "auto";
    if (!["auto", "mmss", "hhmmss"].includes(timestampFormat)) {
        throw new Error(`Unsupported timestamp format "${String(timestampFormat)}".`);
    }
    const offsetSeconds = options.offsetSeconds ?? 0;
    if (!Number.isFinite(offsetSeconds) || Math.trunc(offsetSeconds) !== offsetSeconds || Math.abs(offsetSeconds) > 86_400) {
        throw new Error("Timestamp offset must be a whole number of seconds between -86400 and 86400.");
    }
    return {
        separator,
        timestampFormat,
        offsetSeconds,
        sortByTimestamp: options.sortByTimestamp ?? true,
        deduplicateTimestamps: options.deduplicateTimestamps ?? false,
        autoAddZeroChapter: options.autoAddZeroChapter ?? false,
        zeroChapterTitle: options.zeroChapterTitle ?? "Intro",
        stripNumberPrefix: options.stripNumberPrefix ?? true,
        videoDurationSeconds: options.videoDurationSeconds ?? null,
    };
}

export function parseChaptersOptionsFromFields(fields: Record<string, string> = {}): YoutubeChaptersOptions {
    const sepRaw = (fields.separator ?? "").trim().toLowerCase();
    const fmtRaw = (fields.timestampFormat ?? fields.format ?? "").trim().toLowerCase();
    const offsetRaw = (fields.offsetSeconds ?? fields.offset ?? "").trim();
    const durationRaw = (fields.videoDuration ?? fields.duration ?? "").trim();
    const parseBool = (val: string | undefined, fallback: boolean) => {
        if (!val) return fallback;
        const normalized = val.trim().toLowerCase();
        if (["true", "1", "yes"].includes(normalized)) return true;
        if (["false", "0", "no"].includes(normalized)) return false;
        return fallback;
    };

    const options: YoutubeChaptersOptions = {
        sortByTimestamp: parseBool(fields.sortByTimestamp ?? fields.sort, true),
        deduplicateTimestamps: parseBool(fields.deduplicateTimestamps ?? fields.deduplicate, false),
        autoAddZeroChapter: parseBool(fields.autoAddZeroChapter ?? fields.addZero, false),
        stripNumberPrefix: parseBool(fields.stripNumberPrefix, true),
    };
    if (sepRaw === "space" || sepRaw === "dash" || sepRaw === "pipe" || sepRaw === "emdash") {
        options.separator = sepRaw;
    }
    if (fmtRaw === "auto" || fmtRaw === "mmss" || fmtRaw === "hhmmss") {
        options.timestampFormat = fmtRaw;
    }
    if (offsetRaw) {
        const parsedOffset = Number(offsetRaw);
        if (!Number.isInteger(parsedOffset)) {
            throw new Error("Offset must be a whole number of seconds.");
        }
        options.offsetSeconds = parsedOffset;
    }
    if (durationRaw) {
        options.videoDurationSeconds = parseDurationInput(durationRaw);
    }
    if (fields.zeroChapterTitle?.trim()) {
        options.zeroChapterTitle = fields.zeroChapterTitle.trim();
    }
    return options;
}

/** Parse, shift, sort, format, and validate YouTube chapters against official rules. */
export function formatYoutubeChapters(input: string, options: YoutubeChaptersOptions = {}): YoutubeChaptersResult {
    if (input.length > MAX_YOUTUBE_CHAPTERS_INPUT_LENGTH) {
        throw new Error(`Input exceeds ${MAX_YOUTUBE_CHAPTERS_INPUT_LENGTH.toLocaleString()} characters.`);
    }
    if (!input.trim()) {
        throw new Error("Paste timestamps and chapter titles (for example `0:00 Intro`).");
    }

    const opts = normalizeOptions(options);
    const issues: YoutubeChapterIssue[] = [];
    const parsedRows: Array<{ lineNumber: number; seconds: number; title: string }> = [];

    const lines = input.replace(/\r\n?/g, "\n").split("\n");
    for (let index = 0; index < lines.length; index++) {
        const lineNumber = index + 1;
        const rawLine = lines[index].trim();
        if (!rawLine) continue;

        let tsToken: string | undefined;
        let rawTitle = "";

        const lead = LEADING_TS_RE.exec(rawLine);
        if (lead) {
            tsToken = lead[1] ?? lead[2] ?? lead[3];
            rawTitle = lead[4] ?? "";
        } else {
            const trail = TRAILING_TS_RE.exec(rawLine);
            if (trail) {
                rawTitle = trail[1] ?? "";
                tsToken = trail[2] ?? trail[3] ?? trail[4];
            }
        }

        if (!tsToken) {
            issues.push({
                level: "error",
                lineNumber,
                message: `Line ${lineNumber}: Could not find a timestamp (expected M:SS or H:MM:SS).`,
            });
            continue;
        }

        let seconds: number;
        try {
            seconds = parseTimestampToSeconds(tsToken);
        } catch (err) {
            issues.push({
                level: "error",
                lineNumber,
                message: `Line ${lineNumber}: ${err instanceof Error ? err.message : "Invalid timestamp."}`,
            });
            continue;
        }

        const shifted = seconds + opts.offsetSeconds;
        if (shifted < 0) {
            issues.push({
                level: "error",
                lineNumber,
                message: `Line ${lineNumber}: Applying ${opts.offsetSeconds}s offset puts timestamp before 0:00.`,
            });
            continue;
        }

        const title = cleanTitle(rawTitle, opts.stripNumberPrefix);
        if (!title) {
            issues.push({
                level: "error",
                lineNumber,
                message: `Line ${lineNumber}: Missing chapter title.`,
            });
        }

        parsedRows.push({
            lineNumber,
            seconds: shifted,
            title: title || "Untitled chapter",
        });
    }

    if (parsedRows.length === 0) {
        return {
            formatted: "",
            chapters: [],
            issues: issues.length > 0 ? issues : [{ level: "error", message: "No valid timestamps found." }],
            isYoutubeValid: false,
            stats: {
                totalChapters: 0,
                validTimestamps: 0,
                shortestChapterSeconds: null,
                spansHours: false,
            },
        };
    }

    let ordered = [...parsedRows];
    if (opts.sortByTimestamp) {
        ordered.sort((a, b) => a.seconds - b.seconds || a.lineNumber - b.lineNumber);
    } else {
        for (let i = 1; i < ordered.length; i++) {
            if (ordered[i].seconds < ordered[i - 1].seconds) {
                issues.push({
                    level: "error",
                    lineNumber: ordered[i].lineNumber,
                    message: `Line ${ordered[i].lineNumber}: Timestamp appears earlier than the previous chapter.`,
                });
            }
        }
    }

    if (opts.autoAddZeroChapter && ordered[0].seconds > 0) {
        ordered = [
            {
                lineNumber: 0,
                seconds: 0,
                title: opts.zeroChapterTitle.trim() || "Intro",
            },
            ...ordered,
        ];
    }

    if (opts.deduplicateTimestamps) {
        const seen = new Set<number>();
        ordered = ordered.filter((row) => {
            if (seen.has(row.seconds)) {
                issues.push({
                    level: "warning",
                    lineNumber: row.lineNumber,
                    message: `Line ${row.lineNumber}: Duplicate timestamp removed.`,
                });
                return false;
            }
            seen.add(row.seconds);
            return true;
        });
    } else {
        for (let i = 1; i < ordered.length; i++) {
            if (ordered[i].seconds === ordered[i - 1].seconds) {
                issues.push({
                    level: "error",
                    lineNumber: ordered[i].lineNumber,
                    message: `Duplicate timestamp at ${formatTimestamp(ordered[i].seconds, "auto", false)}.`,
                });
            }
        }
    }

    const spansHours = ordered.some((row) => row.seconds >= 3600);
    const forceHours = opts.timestampFormat === "hhmmss" || spansHours;

    if (ordered[0].seconds !== 0) {
        issues.push({
            level: "error",
            lineNumber: ordered[0].lineNumber || undefined,
            message: "YouTube requires the first chapter to start at 0:00.",
        });
    }
    if (ordered.length < YOUTUBE_MIN_CHAPTERS) {
        issues.push({
            level: "error",
            message: `YouTube requires at least ${YOUTUBE_MIN_CHAPTERS} chapters (found ${ordered.length}).`,
        });
    }

    if (opts.videoDurationSeconds !== null && ordered[ordered.length - 1].seconds >= opts.videoDurationSeconds) {
        issues.push({
            level: "error",
            lineNumber: ordered[ordered.length - 1].lineNumber || undefined,
            message: "The last chapter starts at or after the total video duration.",
        });
    }

    let shortestChapterSeconds: number | null = null;
    const chapters: YoutubeChapterItem[] = ordered.map((row, idx) => {
        let durationSeconds: number | null = null;
        if (idx < ordered.length - 1) {
            durationSeconds = ordered[idx + 1].seconds - row.seconds;
        } else if (opts.videoDurationSeconds !== null && opts.videoDurationSeconds > row.seconds) {
            durationSeconds = opts.videoDurationSeconds - row.seconds;
        }

        if (durationSeconds !== null) {
            shortestChapterSeconds =
                shortestChapterSeconds === null ? durationSeconds : Math.min(shortestChapterSeconds, durationSeconds);
            if (durationSeconds > 0 && durationSeconds < YOUTUBE_MIN_CHAPTER_SECONDS) {
                issues.push({
                    level: "error",
                    lineNumber: row.lineNumber || undefined,
                    message: `Chapter "${row.title}" is ${durationSeconds}s long; YouTube requires at least ${YOUTUBE_MIN_CHAPTER_SECONDS} seconds per chapter.`,
                });
            }
        }

        return {
            lineNumber: row.lineNumber,
            seconds: row.seconds,
            timestamp: formatTimestamp(row.seconds, opts.timestampFormat, forceHours),
            title: row.title,
            durationSeconds,
        };
    });

    const sep = SEPARATOR_MAP[opts.separator];
    const formatted = chapters.map((chapter) => `${chapter.timestamp}${sep}${chapter.title}`).join("\n");

    return {
        formatted,
        chapters,
        issues,
        isYoutubeValid: !issues.some((issue) => issue.level === "error"),
        stats: {
            totalChapters: chapters.length,
            validTimestamps: parsedRows.length,
            shortestChapterSeconds,
            spansHours,
        },
    };
}

export function youtubeChaptersToText(text: string, fields: Record<string, string> = {}): string {
    const result = formatYoutubeChapters(text, parseChaptersOptionsFromFields(fields));
    if (!result.formatted.trim()) {
        throw new Error(result.issues[0]?.message ?? "No valid timestamps found.");
    }
    return result.formatted;
}
