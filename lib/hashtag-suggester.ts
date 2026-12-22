/**
 * Hashtag Suggester: rank candidate hashtags from a post, caption or
 * description by keyword frequency (single words and two-word phrases),
 * entirely offline. Existing hashtags in the text are kept and ranked first.
 */

export type HashtagCase = "lower" | "camel";

export interface HashtagSuggestOptions {
    /** Number of hashtags to return (1–30). */
    count: number;
    caseStyle: HashtagCase;
    /** Include two-word phrases such as #CoffeeShop. */
    includePhrases: boolean;
    /** Minimum letters in a single-word keyword (2–10). */
    minLength: number;
}

export const DEFAULT_HASHTAG_SUGGEST_OPTIONS: HashtagSuggestOptions = {
    count: 15,
    caseStyle: "camel",
    includePhrases: true,
    minLength: 3,
};

export const HASHTAG_SUGGEST_MAX_LENGTH = 20000;

export interface HashtagSuggestion {
    tag: string;
    score: number;
    source: "existing" | "keyword" | "phrase";
}

const STOP_WORDS = new Set(
    (
        "a about above after again against all also am an and any are aren't as at be because been before being below between both but by " +
        "can can't cannot could couldn't did didn't do does doesn't doing don't down during each even ever every few for from further get gets " +
        "got had hadn't has hasn't have haven't having he he'd he'll he's her here here's hers herself him himself his how how's i i'd i'll i'm " +
        "i've if in into is isn't it it's its itself just let's like make made many me more most much must mustn't my myself new no nor not now " +
        "of off on once one only or other ought our ours ourselves out over own really same see shan't she she'd she'll she's should shouldn't " +
        "so some such than that that's the their theirs them themselves then there there's these they they'd they'll they're they've this " +
        "those through to too under until up us use used using very via was wasn't way we we'd we'll we're we've well were weren't what what's " +
        "when when's where where's which while who who's whom why why's will with won't would wouldn't yet you you'd you'll you're you've your " +
        "yours yourself yourselves today tomorrow yesterday always never still back going go come know want need thing things time take " +
        "two three first last next day days week let lets"
    ).split(" "),
);

const WORD_RE = /[\p{L}\p{M}][\p{L}\p{M}\p{N}'’]*|\p{N}+[\p{L}][\p{L}\p{N}]*/gu;
const HASHTAG_RE = /(?:^|[^\p{L}\p{N}_&])#([\p{L}\p{M}\p{N}_]*[\p{L}_][\p{L}\p{M}\p{N}_]*)/gu;

function clean(word: string): string {
    return word.replace(/['’]s$/u, "").replace(/['’]/gu, "");
}

function formatTag(parts: string[], caseStyle: HashtagCase): string {
    if (caseStyle === "lower") return `#${parts.join("").toLocaleLowerCase("und")}`;
    return `#${parts.map((p) => p.charAt(0).toLocaleUpperCase("und") + p.slice(1).toLocaleLowerCase("und")).join("")}`;
}

export function suggestHashtags(text: string, options: HashtagSuggestOptions = DEFAULT_HASHTAG_SUGGEST_OPTIONS): HashtagSuggestion[] {
    if (typeof text !== "string" || !text.trim()) throw new Error("Paste a post, caption or description to get hashtag ideas.");
    if ([...text].length > HASHTAG_SUGGEST_MAX_LENGTH) {
        throw new Error(`Keep the text to ${HASHTAG_SUGGEST_MAX_LENGTH.toLocaleString("en-US")} characters or fewer.`);
    }
    if (!Number.isInteger(options.count) || options.count < 1 || options.count > 30) {
        throw new Error("Number of hashtags must be a whole number from 1 to 30.");
    }
    if (!Number.isInteger(options.minLength) || options.minLength < 2 || options.minLength > 10) {
        throw new Error("Minimum word length must be a whole number from 2 to 10.");
    }
    if (options.caseStyle !== "lower" && options.caseStyle !== "camel") throw new Error("Choose lower case or CamelCase.");

    const results = new Map<string, HashtagSuggestion & { order: number }>();
    let order = 0;
    const add = (key: string, tag: string, score: number, source: HashtagSuggestion["source"]) => {
        const existing = results.get(key);
        if (existing) {
            existing.score += score;
            return;
        }
        results.set(key, { tag, score, source, order: order++ });
    };

    // Existing hashtags rank first (large boost), keeping the author's spelling.
    for (const m of text.matchAll(HASHTAG_RE)) {
        const raw = m[1];
        add(raw.toLocaleLowerCase("und"), options.caseStyle === "lower" ? `#${raw.toLocaleLowerCase("und")}` : `#${raw}`, 100, "existing");
    }

    const prose = text.replace(HASHTAG_RE, " ").replace(/https?:\/\/\S+|www\.\S+|\S+@\S+\.\S+|@[\w.]+/gu, " ");
    // Split into clauses so phrases never cross punctuation.
    for (const clause of prose.split(/[.,;:!?()[\]{}"“”\n|/\\–—-]+/u)) {
        const words = (clause.match(WORD_RE) ?? []).map(clean);
        let prev: string | null = null;
        for (const word of words) {
            const lower = word.toLocaleLowerCase("und");
            const isKeyword = !STOP_WORDS.has(lower) && [...lower].length >= options.minLength && !/^\p{N}+$/u.test(lower);
            if (!isKeyword) {
                prev = null;
                continue;
            }
            add(lower, formatTag([word], options.caseStyle), 1 + Math.min(1, [...lower].length / 12), "keyword");
            if (options.includePhrases && prev) {
                const prevLower = prev.toLocaleLowerCase("und");
                add(`${prevLower}${lower}`, formatTag([prev, word], options.caseStyle), 1.6, "phrase");
            }
            prev = word;
        }
    }

    const ranked = [...results.values()]
        // A phrase seen only once is noise unless the text is short.
        .filter((r) => r.source !== "phrase" || r.score >= 3.2 || prose.length < 280)
        .sort((a, b) => b.score - a.score || a.order - b.order)
        .slice(0, options.count)
        .map(({ tag, score, source }) => ({ tag, score: Math.round(score * 10) / 10, source }));

    if (!ranked.length) throw new Error("No keywords found. Add more descriptive words (topics, places, products).");
    return ranked;
}

/** Join suggestions into a paste-ready block. */
export function joinHashtags(suggestions: HashtagSuggestion[], separator: "space" | "newline" = "space"): string {
    return suggestions.map((s) => s.tag).join(separator === "space" ? " " : "\n");
}
