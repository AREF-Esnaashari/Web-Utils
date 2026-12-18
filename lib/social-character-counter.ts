export const MAX_SOCIAL_COUNTER_INPUT_LENGTH = 100_000;

export type SocialPlatformId =
    | "x"
    | "bluesky"
    | "threads"
    | "mastodon"
    | "linkedin"
    | "instagram"
    | "tiktok"
    | "youtube-title"
    | "youtube-description";

export interface SocialPlatformSpec {
    id: SocialPlatformId;
    name: string;
    limit: number;
    previewFold?: number;
    unit: "weighted chars" | "graphemes" | "chars";
    note: string;
}

export interface SocialPlatformStatus {
    id: SocialPlatformId;
    name: string;
    limit: number;
    count: number;
    remaining: number;
    percentUsed: number;
    exceedsLimit: boolean;
    crossesFold: boolean;
    previewFold?: number;
    unit: "weighted chars" | "graphemes" | "chars";
    note: string;
}

export interface SocialTextMetrics {
    rawChars: number;
    charsWithoutSpaces: number;
    graphemes: number;
    utf8Bytes: number;
    words: number;
    lines: number;
    sentences: number;
    hashtags: string[];
    mentions: string[];
    urls: string[];
    readingTimeSeconds: number;
}

export interface SocialCharacterAnalysis {
    metrics: SocialTextMetrics;
    platforms: SocialPlatformStatus[];
    warnings: string[];
}

export const SOCIAL_PLATFORM_SPECS: ReadonlyArray<SocialPlatformSpec> = [
    { id: "x", name: "X / Twitter", limit: 280, unit: "weighted chars", note: "URLs count as 23 chars (t.co)." },
    { id: "bluesky", name: "Bluesky", limit: 300, unit: "graphemes", note: "300 Unicode graphemes per post." },
    { id: "threads", name: "Meta Threads", limit: 500, unit: "chars", note: "500 characters per post." },
    { id: "mastodon", name: "Mastodon", limit: 500, unit: "chars", note: "Default 500-char instance limit." },
    { id: "instagram", name: "Instagram Caption", limit: 2200, previewFold: 125, unit: "chars", note: "Truncates at ~125 chars; max 30 hashtags." },
    { id: "linkedin", name: "LinkedIn Post", limit: 3000, previewFold: 210, unit: "chars", note: "\"See more\" fold appears around ~210 chars." },
    { id: "tiktok", name: "TikTok Caption", limit: 4000, previewFold: 150, unit: "chars", note: "Up to 4,000 characters in caption." },
    { id: "youtube-title", name: "YouTube Title", limit: 100, previewFold: 70, unit: "chars", note: "Search results trim titles past ~70 chars." },
    { id: "youtube-description", name: "YouTube Description", limit: 5000, previewFold: 157, unit: "chars", note: "Top ~157 chars show above the fold." },
];

export const SOCIAL_COUNTER_SAMPLES: ReadonlyArray<{ label: string; text: string }> = [
    {
        label: "Product announcement",
        text: "Shipping Web Utils v2 today! Zero uploads, instant client-side processing, and clean dark mode.\n\nTry it live: https://webutils.site/social-character-counter #webdev #opensource @webutils",
    },
    {
        label: "Long LinkedIn/Instagram caption",
        text: "Three habits that dramatically cut our build times this quarter:\n\n1. Measure cold builds vs incremental rebuilds separately so regressions can't hide.\n2. Keep heavy parsers dynamically loaded instead of bundling them into initial routes.\n3. Test edge inputs with unit suites before touching UI state.\n\nFull breakdown on our engineering blog: https://example.com/blog/faster-client-builds\n\nWhat saved your team the most time recently? #softwareengineering #typescript #frontend",
    },
];

const URL_RE = /https?:\/\/[^\s]+/gi;
const HASHTAG_RE = /(?:^|[\s([{"'])#[A-Za-z0-9_]+/g;
const MENTION_RE = /(?:^|[\s([{"'])@[A-Za-z0-9_.]+/g;

/** Count extended grapheme clusters accurately when Intl.Segmenter is available. */
export function countGraphemes(text: string): number {
    if (!text) return 0;
    const Seg = (Intl as { Segmenter?: new (locale?: string, options?: { granularity: string }) => { segment: (input: string) => Iterable<unknown> } })
        .Segmenter;
    if (typeof Seg === "function") {
        const segmenter = new Seg(undefined, { granularity: "grapheme" });
        let count = 0;
        for (const _seg of segmenter.segment(text)) {
            void _seg;
            count++;
        }
        return count;
    }
    return [...text].length;
}

/** Count X/Twitter weighted characters (treating http/https URLs as 23 chars via t.co). */
export function countXWeightedChars(text: string): number {
    if (!text) return 0;
    return text.replace(URL_RE, (url) => "x".repeat(Math.min(url.length, 23))).length;
}

function extractTokens(text: string, pattern: RegExp): string[] {
    const out: string[] = [];
    for (const m of text.matchAll(pattern)) {
        const clean = m[0].trim().replace(/^[([{"']+/, "");
        if (clean) out.push(clean);
    }
    return out;
}

/** Analyze text metrics and per-platform character limits locally in memory. */
export function analyzeSocialText(input: string, options: { allowEmpty?: boolean } = {}): SocialCharacterAnalysis {
    if (input.length > MAX_SOCIAL_COUNTER_INPUT_LENGTH) {
        throw new Error(`Input exceeds ${MAX_SOCIAL_COUNTER_INPUT_LENGTH.toLocaleString()} characters.`);
    }
    if (!options.allowEmpty && !input.trim()) {
        throw new Error("Enter text to check character counts across social platforms.");
    }

    const rawChars = input.length;
    const charsWithoutSpaces = input.replace(/\s/g, "").length;
    const graphemes = countGraphemes(input);
    const utf8Bytes = new TextEncoder().encode(input).byteLength;
    const wordMatches = input.trim() ? input.trim().split(/\s+/) : [];
    const words = wordMatches.length;
    const lines = input ? input.replace(/\r\n?/g, "\n").split("\n").length : 0;
    const sentences = input.trim() ? input.split(/[.!?]+(?=\s|$)/).filter((s) => s.trim().length > 0).length : 0;
    const urls = input.match(URL_RE) ?? [];
    const hashtags = extractTokens(input, HASHTAG_RE);
    const mentions = extractTokens(input, MENTION_RE);
    const readingTimeSeconds = words === 0 ? 0 : Math.max(1, Math.ceil((words / 200) * 60));

    const xWeighted = countXWeightedChars(input);

    const platforms: SocialPlatformStatus[] = SOCIAL_PLATFORM_SPECS.map((spec) => {
        const count = spec.id === "x" ? xWeighted : spec.id === "bluesky" ? graphemes : rawChars;
        const remaining = spec.limit - count;
        return {
            id: spec.id,
            name: spec.name,
            limit: spec.limit,
            count,
            remaining,
            percentUsed: spec.limit > 0 ? Math.min(100, Math.round((count / spec.limit) * 100)) : 0,
            exceedsLimit: count > spec.limit,
            crossesFold: spec.previewFold !== undefined && count > spec.previewFold,
            previewFold: spec.previewFold,
            unit: spec.unit,
            note: spec.note,
        };
    });

    const warnings: string[] = [];
    if (hashtags.length > 30) {
        warnings.push(`Found ${hashtags.length} hashtags — Instagram rejects captions with more than 30 hashtags.`);
    }
    const trimmed = input.trim();
    if (trimmed) {
        const overPlatforms = platforms.filter((p) => p.exceedsLimit).map((p) => p.name);
        if (overPlatforms.length === platforms.length) {
            warnings.push("Text exceeds every tracked social platform character limit.");
        }
    }

    return {
        metrics: {
            rawChars,
            charsWithoutSpaces,
            graphemes,
            utf8Bytes,
            words,
            lines,
            sentences,
            hashtags,
            mentions,
            urls,
            readingTimeSeconds,
        },
        platforms,
        warnings,
    };
}

/** Format a concise multi-platform character report string for CLI/catalog usage. */
export function socialCharacterSummaryToText(text: string): string {
    const analysis = analyzeSocialText(text);
    const header = [
        `Characters: ${analysis.metrics.rawChars} (${analysis.metrics.charsWithoutSpaces} without spaces)`,
        `Graphemes: ${analysis.metrics.graphemes} | Words: ${analysis.metrics.words} | Lines: ${analysis.metrics.lines}`,
        `Hashtags: ${analysis.metrics.hashtags.length} | Mentions: ${analysis.metrics.mentions.length} | Links: ${analysis.metrics.urls.length}`,
    ].join("\n");

    const rows = analysis.platforms.map((p) => {
        const badge = p.exceedsLimit ? `OVER by ${Math.abs(p.remaining)}` : `${p.remaining} left`;
        return `${p.name}: ${p.count}/${p.limit} (${badge})`;
    });
    return `${header}\n\n${rows.join("\n")}`;
}
