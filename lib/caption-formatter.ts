/**
 * Caption Formatter: clean up a social caption so its line breaks survive
 * posting, optionally move hashtags to the end, and check it against a
 * platform's character and hashtag limits.
 */

export type CaptionPlatform = "instagram" | "tiktok" | "x" | "linkedin" | "facebook" | "threads";

export interface PlatformLimits {
    name: string;
    maxChars: number;
    maxHashtags: number | null;
    /** Characters shown before the feed truncates the caption with "more". */
    previewChars: number;
}

export const CAPTION_PLATFORMS: Record<CaptionPlatform, PlatformLimits> = {
    instagram: { name: "Instagram", maxChars: 2200, maxHashtags: 30, previewChars: 125 },
    tiktok: { name: "TikTok", maxChars: 4000, maxHashtags: null, previewChars: 100 },
    x: { name: "X (Twitter)", maxChars: 280, maxHashtags: null, previewChars: 280 },
    linkedin: { name: "LinkedIn", maxChars: 3000, maxHashtags: null, previewChars: 210 },
    facebook: { name: "Facebook", maxChars: 63206, maxHashtags: null, previewChars: 125 },
    threads: { name: "Threads", maxChars: 500, maxHashtags: 1, previewChars: 500 },
};

/** Invisible Braille blank: keeps an "empty" line from being collapsed by apps. */
export const LINE_BREAK_KEEPER = "\u2800";

export interface CaptionOptions {
    platform: CaptionPlatform;
    /** Put an invisible character on blank lines so spacing survives posting. */
    preserveBlankLines: boolean;
    /** Maximum consecutive blank lines kept (0–5). */
    maxBlankLines: number;
    /** Pull hashtags out of the text and put them in one block at the end. */
    moveHashtagsToEnd: boolean;
    /** Remove repeated hashtags (case-insensitive). */
    dedupeHashtags: boolean;
}

export const DEFAULT_CAPTION_OPTIONS: CaptionOptions = {
    platform: "instagram",
    preserveBlankLines: true,
    maxBlankLines: 1,
    moveHashtagsToEnd: false,
    dedupeHashtags: true,
};

export interface CaptionStats {
    characters: number;
    words: number;
    lines: number;
    hashtags: number;
    mentions: number;
}

export interface CaptionResult {
    caption: string;
    preview: string;
    truncated: boolean;
    stats: CaptionStats;
    limits: PlatformLimits;
    warnings: string[];
}

const HASHTAG_RE = /(^|[^\p{L}\p{N}_&])#([\p{L}\p{M}\p{N}_]*[\p{L}_][\p{L}\p{M}\p{N}_]*)/gu;
const MENTION_RE = /(^|[^\p{L}\p{N}_])@[A-Za-z0-9_.]+/gu;

function charLength(text: string): number {
    return [...text].length;
}

function extractHashtags(text: string): string[] {
    return [...text.matchAll(HASHTAG_RE)].map((m) => `#${m[2]}`);
}

function unique(tags: string[]): string[] {
    const seen = new Set<string>();
    return tags.filter((tag) => {
        const key = tag.toLocaleLowerCase("und");
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}

export function formatCaption(input: string, options: CaptionOptions = DEFAULT_CAPTION_OPTIONS): CaptionResult {
    if (typeof input !== "string" || !input.replace(new RegExp(LINE_BREAK_KEEPER, "g"), "").trim()) {
        throw new Error("Paste or type a caption to format.");
    }
    const limits = CAPTION_PLATFORMS[options.platform];
    if (!limits) throw new Error("Choose a supported platform.");
    if (!Number.isInteger(options.maxBlankLines) || options.maxBlankLines < 0 || options.maxBlankLines > 5) {
        throw new Error("Blank lines between paragraphs must be a whole number from 0 to 5.");
    }

    let body = input.replace(/\r\n?/g, "\n").replace(new RegExp(LINE_BREAK_KEEPER, "g"), "");
    let tagBlock: string[] = [];

    if (options.moveHashtagsToEnd) {
        tagBlock = extractHashtags(body);
        body = body.replace(HASHTAG_RE, "$1");
    }

    // Trim each line, then collapse runs of blank lines.
    const lines = body.split("\n").map((line) => line.replace(/[ \t]+/g, " ").trim());
    const kept: string[] = [];
    let blankRun = 0;
    for (const line of lines) {
        if (line === "") {
            blankRun += 1;
            if (blankRun <= options.maxBlankLines) kept.push("");
        } else {
            blankRun = 0;
            kept.push(line);
        }
    }
    while (kept.length && kept[0] === "") kept.shift();
    while (kept.length && kept[kept.length - 1] === "") kept.pop();

    if (options.moveHashtagsToEnd) {
        const tags = options.dedupeHashtags ? unique(tagBlock) : tagBlock;
        if (tags.length) {
            if (kept.length) kept.push("");
            kept.push(tags.join(" "));
        }
    }

    if (!kept.some((line) => line !== "")) throw new Error("The caption is empty after formatting.");

    let caption = kept.map((line) => (line === "" && options.preserveBlankLines ? LINE_BREAK_KEEPER : line)).join("\n");

    if (!options.moveHashtagsToEnd && options.dedupeHashtags) {
        const seen = new Set<string>();
        caption = caption.replace(HASHTAG_RE, (match, prefix: string, tag: string) => {
            const key = tag.toLocaleLowerCase("und");
            if (seen.has(key)) return prefix;
            seen.add(key);
            return match;
        });
        caption = caption.split("\n").map((line) => line.replace(/ {2,}/g, " ").trimEnd()).join("\n");
    }

    const hashtags = extractHashtags(caption).length;
    const stats: CaptionStats = {
        characters: charLength(caption),
        words: (caption.match(/[\p{L}\p{N}][\p{L}\p{N}'’_-]*/gu) ?? []).length,
        lines: caption.split("\n").length,
        hashtags,
        mentions: [...caption.matchAll(MENTION_RE)].length,
    };

    const warnings: string[] = [];
    if (stats.characters > limits.maxChars) {
        warnings.push(`${limits.name} allows ${limits.maxChars.toLocaleString("en-US")} characters; this caption has ${stats.characters.toLocaleString("en-US")}. Remove ${(stats.characters - limits.maxChars).toLocaleString("en-US")}.`);
    }
    if (limits.maxHashtags !== null && hashtags > limits.maxHashtags) {
        warnings.push(`${limits.name} allows at most ${limits.maxHashtags} hashtag${limits.maxHashtags === 1 ? "" : "s"}; this caption has ${hashtags}.`);
    }

    const chars = [...caption];
    const truncated = chars.length > limits.previewChars;
    const preview = truncated ? `${chars.slice(0, limits.previewChars).join("").trimEnd()}… more` : caption;

    return { caption, preview, truncated, stats, limits, warnings };
}
