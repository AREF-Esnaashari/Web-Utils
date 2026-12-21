export interface HeadlineAnalysis {
    headline: string;
    score: number;
    grade: "Strong" | "Good" | "Needs Work" | "Weak";
    wordCount: number;
    charCount: number;
    hasNumber: boolean;
    isQuestion: boolean;
    powerWords: string[];
    emotionalWords: string[];
    suggestions: string[];
}

const POWER_WORDS = new Set([
    "free", "proven", "complete", "ultimate", "essential", "instant", "fast",
    "simple", "easy", "effective", "practical", "step-by-step", "guide", "checklist",
    "secrets", "best", "top", "new", "verified", "smart", "better",
]);

const EMOTIONAL_WORDS = new Set([
    "amazing", "surprising", "effortless", "critical", "avoid", "mistake",
    "mistakes", "brilliant", "powerful", "secret", "warning", "stop", "why",
    "truth", "love", "fear", "save", "boost", "master",
]);

export function analyzeHeadline(raw: string): HeadlineAnalysis {
    const headline = raw.trim();
    if (!headline) {
        return {
            headline: "",
            score: 0,
            grade: "Weak",
            wordCount: 0,
            charCount: 0,
            hasNumber: false,
            isQuestion: false,
            powerWords: [],
            emotionalWords: [],
            suggestions: ["Enter a headline to analyze its length, clarity, and engagement signals."],
        };
    }

    const words = headline.toLowerCase().match(/[\p{L}\p{N}-]+/gu) ?? [];
    const wordCount = words.length;
    const charCount = [...headline].length;
    const hasNumber = /\d/.test(headline);
    const isQuestion = headline.endsWith("?") || /^(how|what|why|when|where|who|which|can|do|does|is|are)\b/i.test(headline);

    const powerWords = [...new Set(words.filter((w) => POWER_WORDS.has(w)))];
    const emotionalWords = [...new Set(words.filter((w) => EMOTIONAL_WORDS.has(w)))];

    let score = 20;
    const suggestions: string[] = [];

    if (wordCount >= 6 && wordCount <= 12) {
        score += 25;
    } else if (wordCount >= 4 && wordCount <= 15) {
        score += 15;
        suggestions.push(wordCount < 6 ? "Consider adding context to reach 6–12 words." : "Consider trimming to 6–12 words for punchier scanning.");
    } else {
        score += 5;
        suggestions.push("Aim for 6–12 words so the headline reads quickly without truncation.");
    }

    if (charCount >= 40 && charCount <= 65) {
        score += 20;
    } else if (charCount >= 25 && charCount <= 75) {
        score += 12;
        if (charCount > 65) suggestions.push("Shorten below 60–65 characters to avoid search result truncation.");
    } else {
        score += 4;
        suggestions.push(charCount < 25 ? "Headline is quite short; add specific value." : "Headline is long (>75 chars) and will truncate in SERPs.");
    }

    if (powerWords.length > 0) {
        score += Math.min(15, powerWords.length * 10);
    } else {
        suggestions.push("Add a clear value word (e.g., guide, checklist, simple, fast, proven).");
    }

    if (emotionalWords.length > 0) {
        score += Math.min(10, emotionalWords.length * 8);
    }

    if (hasNumber || isQuestion) {
        score += 10;
    } else {
        suggestions.push("Specific numbers (e.g., '7 Ways...') or 'How/Why' framing can improve click-through.");
    }

    score = Math.max(0, Math.min(100, score));
    const grade: HeadlineAnalysis["grade"] =
        score >= 80 ? "Strong" : score >= 60 ? "Good" : score >= 40 ? "Needs Work" : "Weak";

    if (suggestions.length === 0) {
        suggestions.push("Well-balanced length, clarity, and reader appeal.");
    }

    return {
        headline,
        score,
        grade,
        wordCount,
        charCount,
        hasNumber,
        isQuestion,
        powerWords,
        emotionalWords,
        suggestions,
    };
}
