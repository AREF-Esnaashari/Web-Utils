export type ThreadPlatform = "x" | "bluesky" | "threads" | "mastodon" | "custom";
export type NumberingPosition = "end" | "start" | "none";
export type SplitStrategy = "smart" | "paragraph" | "manual";

export const MAX_THREAD_INPUT_LENGTH = 100_000;
export const MIN_POST_LIMIT = 40;
export const MAX_POST_LIMIT = 10_000;

export const PLATFORM_LIMITS: Record<Exclude<ThreadPlatform, "custom">, { label: string; limit: number }> = {
    x: { label: "X / Twitter (280)", limit: 280 },
    bluesky: { label: "Bluesky (300)", limit: 300 },
    threads: { label: "Threads (500)", limit: 500 },
    mastodon: { label: "Mastodon (500)", limit: 500 },
};

export interface ThreadSplitterOptions {
    platform?: ThreadPlatform;
    maxChars?: number;
    numbering?: NumberingPosition;
    strategy?: SplitStrategy;
    preserveLineBreaks?: boolean;
    countXUrlsAs23?: boolean;
}

export interface ThreadPostItem {
    index: number;
    total: number;
    text: string;
    length: number;
    remaining: number;
    exceedsLimit: boolean;
}

export interface ThreadSplitResult {
    posts: ThreadPostItem[];
    joined: string;
    limit: number;
    overLimitCount: number;
    totalChars: number;
}

export const THREAD_SPLITTER_SAMPLES: ReadonlyArray<{ label: string; text: string }> = [
    {
        label: "Product launch thread",
        text: [
            "We just shipped v2.0 of our open-source CLI after three months of rewriting the parser from scratch. Every check now runs locally in under 50ms without touching external servers.",
            "Here is what changed under the hood and why we rebuilt the pipeline:\n\n1) Streaming JSON tokenization cuts peak memory by 70% on large workspaces.\n2) Strict schema validation catches malformed config keys with exact line numbers instead of silent fallbacks.\n3) Zero runtime dependencies keep installs fast on CI runners.",
            "Want to try it out? Install the latest build, run the migration check on your repository, and let us know what edge cases you hit in the tracker!",
        ].join("\n\n"),
    },
    {
        label: "Manual --- split points",
        text: [
            "1/ Quick debugging tip: never guess what a git rebase left behind — run `git status` and inspect the diff before force-pushing.",
            "---",
            "2/ When tests pass locally yet fail in CI, check line endings (CRLF vs LF), timezone assumptions (`TZ=UTC`), and case-sensitive paths first.",
            "---",
            "3/ Clean small commits beat giant mystery squashes when someone bisects six months later.",
        ].join("\n"),
    },
];

const URL_RE = /https?:\/\/[^\s]+/gi;

/** Measure post character length (optionally counting http/https URLs as 23 chars like X/Twitter). */
export function measurePostLength(text: string, countUrlsAs23 = false): number {
    if (!countUrlsAs23) {
        return text.length;
    }
    const stripped = text.replace(URL_RE, (url) => "x".repeat(Math.min(url.length, 23)));
    return stripped.length;
}

function resolveLimit(platform: ThreadPlatform, customMax?: number): number {
    if (platform === "custom") {
        const limit = customMax ?? 280;
        if (!Number.isInteger(limit) || limit < MIN_POST_LIMIT || limit > MAX_POST_LIMIT) {
            throw new Error(`Custom character limit must be an integer between ${MIN_POST_LIMIT} and ${MAX_POST_LIMIT}.`);
        }
        return limit;
    }
    if (!(platform in PLATFORM_LIMITS)) {
        throw new Error(`Unsupported platform "${String(platform)}".`);
    }
    return PLATFORM_LIMITS[platform].limit;
}

function formatMarker(index: number, total: number, position: NumberingPosition): string {
    if (position === "none") return "";
    return `${index}/${total}`;
}

function attachMarker(body: string, index: number, total: number, position: NumberingPosition): string {
    if (position === "none") return body;
    const marker = formatMarker(index, total, position);
    return position === "start" ? `${marker} ${body}` : `${body} ${marker}`;
}

function maxMarkerOverhead(estimatedTotal: number, position: NumberingPosition): number {
    if (position === "none") return 0;
    const digits = String(Math.max(estimatedTotal, 1)).length;
    // "<index>/<total>" plus separating space
    return digits * 2 + 2;
}

function splitLongToken(token: string, bodyBudget: number, countUrlsAs23: boolean): string[] {
    if (measurePostLength(token, countUrlsAs23) <= bodyBudget) {
        return [token];
    }
    // Preserve intact URLs instead of mangling if a token is a single URL exceeding budget? Split only non-URL words cleanly if needed.
    const pieces: string[] = [];
    let current = "";
    for (const ch of token) {
        const candidate = current + ch;
        if (current && measurePostLength(candidate, countUrlsAs23) > bodyBudget) {
            pieces.push(current);
            current = ch;
        } else {
            current = candidate;
        }
    }
    if (current) pieces.push(current);
    return pieces;
}

function splitParagraphToBudget(
    paragraph: string,
    bodyBudget: number,
    preserveLineBreaks: boolean,
    countUrlsAs23: boolean,
): string[] {
    const cleaned = preserveLineBreaks
        ? paragraph
              .split("\n")
              .map((line) => line.replace(/[ \t]+/g, " ").trim())
              .join("\n")
              .trim()
        : paragraph.replace(/\s+/g, " ").trim();

    if (!cleaned) return [];
    if (measurePostLength(cleaned, countUrlsAs23) <= bodyBudget) {
        return [cleaned];
    }

    const units: string[] = [];
    const lines = cleaned.split("\n");
    for (let li = 0; li < lines.length; li++) {
        const line = lines[li].trim();
        if (!line) {
            if (preserveLineBreaks && units.length > 0 && units[units.length - 1] !== "\n\n") {
                units.push("\n");
            }
            continue;
        }
        // Prefer sentence grouping before falling back to words
        const sentences = line.match(/[^.!?]+(?:[.!?]+["')\]]*|$)/g)?.map((s) => s.trim()).filter(Boolean) ?? [line];
        for (const sentence of sentences) {
            if (measurePostLength(sentence, countUrlsAs23) <= bodyBudget) {
                units.push(sentence);
            } else {
                const words = sentence.split(/\s+/).filter(Boolean);
                for (const word of words) {
                    if (measurePostLength(word, countUrlsAs23) <= bodyBudget) {
                        units.push(word);
                    } else {
                        units.push(...splitLongToken(word, bodyBudget, countUrlsAs23));
                    }
                }
            }
        }
        if (preserveLineBreaks && li < lines.length - 1) {
            units.push("\n");
        }
    }

    const chunks: string[] = [];
    let current = "";
    let pendingNewline = false;

    for (const unit of units) {
        if (unit === "\n") {
            if (current) pendingNewline = true;
            continue;
        }
        const joiner = !current ? "" : pendingNewline ? "\n" : " ";
        const candidate = `${current}${joiner}${unit}`;
        if (measurePostLength(candidate, countUrlsAs23) <= bodyBudget) {
            current = candidate;
            pendingNewline = false;
        } else {
            if (current) chunks.push(current);
            current = unit;
            pendingNewline = false;
        }
    }
    if (current) chunks.push(current);
    return chunks;
}

function packBodies(
    source: string,
    limit: number,
    numbering: NumberingPosition,
    strategy: SplitStrategy,
    preserveLineBreaks: boolean,
    countUrlsAs23: boolean,
): string[] {
    const normalized = source.replace(/\r\n?/g, "\n").trim();

    if (strategy === "manual") {
        const manualSegments = normalized
            .split(/\n\s*---+\s*\n/)
            .map((part) => part.trim())
            .filter(Boolean);
        return manualSegments.length > 0 ? manualSegments : [normalized];
    }

    const manualSections = normalized.split(/\n\s*---+\s*\n/);
    let estimatedTotal = Math.max(1, Math.ceil(normalized.length / Math.max(limit - 10, 20)));
    let bodies: string[] = [];

    for (let pass = 0; pass < 4; pass++) {
        const overhead = maxMarkerOverhead(estimatedTotal, numbering);
        const bodyBudget = Math.max(10, limit - overhead);
        const nextBodies: string[] = [];

        for (const section of manualSections) {
            const trimmedSection = section.trim();
            if (!trimmedSection) continue;
            const paragraphs = trimmedSection
                .split(/\n\s*\n+/)
                .map((p) => p.trim())
                .filter(Boolean);

            if (strategy === "paragraph") {
                for (const para of paragraphs) {
                    nextBodies.push(...splitParagraphToBudget(para, bodyBudget, preserveLineBreaks, countUrlsAs23));
                }
                continue;
            }

            // smart: merge consecutive short paragraphs into the same post when they fit comfortably
            let active = "";
            for (const para of paragraphs) {
                const paraClean = preserveLineBreaks
                    ? para
                          .split("\n")
                          .map((l) => l.replace(/[ \t]+/g, " ").trim())
                          .join("\n")
                    : para.replace(/\s+/g, " ").trim();
                const mergedCandidate = active ? `${active}\n\n${paraClean}` : paraClean;
                if (measurePostLength(mergedCandidate, countUrlsAs23) <= bodyBudget) {
                    active = mergedCandidate;
                } else {
                    if (active) {
                        nextBodies.push(active);
                        active = "";
                    }
                    const parts = splitParagraphToBudget(para, bodyBudget, preserveLineBreaks, countUrlsAs23);
                    if (parts.length <= 1) {
                        active = parts[0] ?? "";
                    } else {
                        nextBodies.push(...parts.slice(0, -1));
                        active = parts[parts.length - 1] ?? "";
                    }
                }
            }
            if (active) nextBodies.push(active);
        }

        bodies = nextBodies;
        if (String(bodies.length).length <= String(estimatedTotal).length) {
            break;
        }
        estimatedTotal = bodies.length;
    }

    return bodies;
}

export function parseThreadSplitterOptionsFromFields(fields: Record<string, string> = {}): ThreadSplitterOptions {
    const platformRaw = (fields.platform ?? "").trim().toLowerCase();
    const numberingRaw = (fields.numbering ?? "").trim().toLowerCase();
    const strategyRaw = (fields.strategy ?? fields.mode ?? "").trim().toLowerCase();
    const maxRaw = (fields.maxChars ?? fields.limit ?? "").trim();

    const opts: ThreadSplitterOptions = {};
    if (
        platformRaw === "x" ||
        platformRaw === "bluesky" ||
        platformRaw === "threads" ||
        platformRaw === "mastodon" ||
        platformRaw === "custom"
    ) {
        opts.platform = platformRaw;
    }
    if (maxRaw) {
        const parsed = Number(maxRaw);
        if (!Number.isInteger(parsed)) {
            throw new Error("Character limit must be a whole number.");
        }
        opts.platform = "custom";
        opts.maxChars = parsed;
    }
    if (numberingRaw === "end" || numberingRaw === "start" || numberingRaw === "none") {
        opts.numbering = numberingRaw;
    }
    if (strategyRaw === "smart" || strategyRaw === "paragraph" || strategyRaw === "manual") {
        opts.strategy = strategyRaw;
    }
    return opts;
}

/** Split long-form text into numbered social media thread posts within a platform's character limit. */
export function splitIntoThread(input: string, options: ThreadSplitterOptions = {}): ThreadSplitResult {
    if (input.length > MAX_THREAD_INPUT_LENGTH) {
        throw new Error(`Input exceeds ${MAX_THREAD_INPUT_LENGTH.toLocaleString()} characters.`);
    }
    if (!input.trim()) {
        throw new Error("Enter text to split into a thread.");
    }

    const platform = options.platform ?? "x";
    const limit = resolveLimit(platform, options.maxChars);
    const numbering = options.numbering ?? "end";
    if (!["end", "start", "none"].includes(numbering)) {
        throw new Error(`Unsupported numbering position "${String(numbering)}".`);
    }
    const strategy = options.strategy ?? "smart";
    if (!["smart", "paragraph", "manual"].includes(strategy)) {
        throw new Error(`Unsupported split strategy "${String(strategy)}".`);
    }
    const preserveLineBreaks = options.preserveLineBreaks ?? true;
    const countXUrlsAs23 = options.countXUrlsAs23 ?? platform === "x";

    const bodies = packBodies(input, limit, numbering, strategy, preserveLineBreaks, countXUrlsAs23);
    const total = bodies.length;

    const posts: ThreadPostItem[] = bodies.map((body, idx) => {
        const index = idx + 1;
        const text = attachMarker(body, index, total, numbering);
        const length = measurePostLength(text, countXUrlsAs23);
        return {
            index,
            total,
            text,
            length,
            remaining: limit - length,
            exceedsLimit: length > limit,
        };
    });

    const overLimitCount = posts.filter((p) => p.exceedsLimit).length;
    const totalChars = posts.reduce((acc, p) => acc + p.length, 0);

    return {
        posts,
        joined: posts.map((p) => p.text).join("\n\n---\n\n"),
        limit,
        overLimitCount,
        totalChars,
    };
}

export function threadSplitterToText(text: string, fields: Record<string, string> = {}): string {
    return splitIntoThread(text, parseThreadSplitterOptionsFromFields(fields)).joined;
}
