export interface KeywordEntry {
    term: string;
    count: number;
    density: number;
}

export interface TargetKeywordResult {
    query: string;
    count: number;
    density: number;
}

export interface KeywordDensityReport {
    totalWords: number;
    uniqueWords: number;
    topWords: KeywordEntry[];
    topBigrams: KeywordEntry[];
    target: TargetKeywordResult | null;
}

const STOPWORDS = new Set([
    "a", "an", "and", "are", "as", "at", "be", "but", "by", "for", "from",
    "has", "have", "he", "in", "is", "it", "its", "of", "on", "or", "that",
    "the", "to", "was", "were", "will", "with", "you", "your", "this", "they",
]);

export function tokenizeWords(text: string): string[] {
    const matches = text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
    return matches ?? [];
}

function topEntries(counts: Map<string, number>, total: number, limit: number): KeywordEntry[] {
    if (total === 0) return [];
    return [...counts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, limit)
        .map(([term, count]) => ({
            term,
            count,
            density: Number(((count / total) * 100).toFixed(2)),
        }));
}

export function analyzeKeywordDensity(
    text: string,
    options: { ignoreStopwords?: boolean; targetKeyword?: string; limit?: number } = {},
): KeywordDensityReport {
    const ignoreStopwords = options.ignoreStopwords ?? true;
    const limit = options.limit ?? 15;
    const words = tokenizeWords(text);
    const totalWords = words.length;

    const wordCounts = new Map<string, number>();
    const allUnique = new Set<string>();
    for (const w of words) {
        allUnique.add(w);
        if (ignoreStopwords && STOPWORDS.has(w)) continue;
        wordCounts.set(w, (wordCounts.get(w) ?? 0) + 1);
    }

    const bigramCounts = new Map<string, number>();
    for (let i = 0; i < words.length - 1; i++) {
        const w1 = words[i];
        const w2 = words[i + 1];
        if (ignoreStopwords && STOPWORDS.has(w1) && STOPWORDS.has(w2)) continue;
        const phrase = `${w1} ${w2}`;
        bigramCounts.set(phrase, (bigramCounts.get(phrase) ?? 0) + 1);
    }

    let target: TargetKeywordResult | null = null;
    const targetRaw = options.targetKeyword?.trim().toLowerCase() ?? "";
    if (targetRaw) {
        const targetWords = tokenizeWords(targetRaw);
        let count = 0;
        if (targetWords.length === 1) {
            for (const w of words) {
                if (w === targetWords[0]) count++;
            }
        } else if (targetWords.length > 1) {
            for (let i = 0; i <= words.length - targetWords.length; i++) {
                let match = true;
                for (let j = 0; j < targetWords.length; j++) {
                    if (words[i + j] !== targetWords[j]) {
                        match = false;
                        break;
                    }
                }
                if (match) count++;
            }
        }
        const density = totalWords > 0 ? Number((((count * Math.max(targetWords.length, 1)) / totalWords) * 100).toFixed(2)) : 0;
        target = { query: options.targetKeyword!.trim(), count, density };
    }

    return {
        totalWords,
        uniqueWords: allUnique.size,
        topWords: topEntries(wordCounts, totalWords, limit),
        topBigrams: topEntries(bigramCounts, Math.max(totalWords - 1, 0), limit),
        target,
    };
}
