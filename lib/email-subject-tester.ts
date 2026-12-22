/**
 * Email Subject Tester: score an email subject line (and optional preheader)
 * for length, inbox truncation, spam-filter triggers, formatting and
 * engagement signals. Pure heuristics, no network.
 */

export const SUBJECT_MAX_INPUT = 500;
/** Approximate characters visible before truncation. */
export const MOBILE_VISIBLE_CHARS = 40;
export const DESKTOP_VISIBLE_CHARS = 60;

export type CheckLevel = "good" | "warn" | "bad";

export interface SubjectCheck {
    id: string;
    label: string;
    level: CheckLevel;
    detail: string;
}

export interface SubjectAnalysis {
    subject: string;
    preheader: string;
    score: number;
    grade: "Excellent" | "Good" | "Fair" | "Poor";
    characters: number;
    words: number;
    emojis: number;
    mobilePreview: string;
    desktopPreview: string;
    spamWords: string[];
    checks: SubjectCheck[];
}

const SPAM_PHRASES = [
    "100% free", "act now", "apply now", "as seen on", "bargain", "best price", "big bucks", "buy now", "call now",
    "cash bonus", "cheap", "click here", "click below", "congratulations", "dear friend", "double your", "earn money",
    "extra cash", "fast cash", "free gift", "free money", "free trial", "get paid", "guarantee", "guaranteed",
    "increase sales", "limited time", "lowest price", "make money", "miracle", "no catch", "no cost", "no fees",
    "no obligation", "not spam", "once in a lifetime", "order now", "risk-free", "risk free", "special promotion",
    "urgent", "winner", "you have been selected", "you're a winner", "100% off", "cash", "credit card", "prize",
    "viagra", "weight loss", "work from home", "this isn't spam", "million dollars", "f r e e",
];

const URGENCY_WORDS = ["today", "tonight", "now", "last chance", "ends", "ending", "hurry", "deadline", "final", "only", "left", "expires", "tomorrow", "soon"];

const PERSONALIZATION_RE = /\{\{\s*[\w.]+\s*\}\}|\*\|[A-Z0-9_]+\|\*|%%?[A-Za-z_]+%%?|\[(?:first_?name|name|fname|company)\]/i;

const EMOJI_RE = /\p{Extended_Pictographic}/gu;

function chars(text: string): string[] {
    return [...text];
}

function truncate(text: string, max: number): string {
    const c = chars(text);
    return c.length > max ? `${c.slice(0, max - 1).join("").trimEnd()}…` : text;
}

export function analyzeSubject(rawSubject: string, rawPreheader = ""): SubjectAnalysis {
    if (typeof rawSubject !== "string" || !rawSubject.trim()) {
        throw new Error("Enter a subject line to test.");
    }
    const subject = rawSubject.replace(/\s+/g, " ").trim();
    const preheader = (rawPreheader ?? "").replace(/\s+/g, " ").trim();
    if (chars(subject).length > SUBJECT_MAX_INPUT || chars(preheader).length > SUBJECT_MAX_INPUT) {
        throw new Error(`Keep the subject and preheader under ${SUBJECT_MAX_INPUT} characters each.`);
    }

    const characters = chars(subject).length;
    const wordList = subject.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? [];
    const words = wordList.length;
    const emojis = (subject.match(EMOJI_RE) ?? []).length;
    const lower = subject.toLowerCase();
    const checks: SubjectCheck[] = [];
    let score = 100;

    // Length
    if (characters <= MOBILE_VISIBLE_CHARS && characters >= 20) {
        checks.push({ id: "length", label: "Length", level: "good", detail: `${characters} characters: fully visible on most phones.` });
    } else if (characters < 20) {
        score -= 10;
        checks.push({ id: "length", label: "Length", level: "warn", detail: `${characters} characters is very short. Add a specific benefit or detail.` });
    } else if (characters <= DESKTOP_VISIBLE_CHARS) {
        score -= 5;
        checks.push({ id: "length", label: "Length", level: "warn", detail: `${characters} characters: phones may cut it after about ${MOBILE_VISIBLE_CHARS}. Put the key words first.` });
    } else {
        score -= 20;
        checks.push({ id: "length", label: "Length", level: "bad", detail: `${characters} characters will be truncated on mobile and desktop. Aim for ${MOBILE_VISIBLE_CHARS}–${DESKTOP_VISIBLE_CHARS}.` });
    }

    // Word count
    if (words >= 3 && words <= 9) {
        checks.push({ id: "words", label: "Word count", level: "good", detail: `${words} words.` });
    } else {
        score -= 5;
        checks.push({ id: "words", label: "Word count", level: "warn", detail: `${words} word${words === 1 ? "" : "s"}. Subjects of 3–9 words tend to scan best.` });
    }

    // Spam triggers
    const matched = SPAM_PHRASES.filter((p) => new RegExp(`(^|[^\\p{L}\\p{N}])${p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}\\p{N}])`, "u").test(lower));
    const spamWords = matched.filter((p) => !matched.some((q) => q !== p && q.includes(p)));
    if (/\bfree\b/.test(lower) && !spamWords.some((w) => w.includes("free"))) spamWords.push("free");
    if (spamWords.length) {
        score -= Math.min(30, spamWords.length * 12);
        checks.push({ id: "spam", label: "Spam trigger words", level: spamWords.length > 1 ? "bad" : "warn", detail: `Found: ${spamWords.join(", ")}. These can push the email into spam or promotions.` });
    } else {
        checks.push({ id: "spam", label: "Spam trigger words", level: "good", detail: "No common spam trigger phrases." });
    }

    // Capitals
    const capsWords = wordList.filter((w) => w.length >= 3 && /\p{L}/u.test(w) && w === w.toUpperCase() && w !== w.toLowerCase());
    const letters = subject.replace(/[^\p{L}]/gu, "");
    const upperRatio = letters.length ? letters.replace(/[^\p{Lu}]/gu, "").length / letters.length : 0;
    if (upperRatio > 0.6 && letters.length >= 6) {
        score -= 20;
        checks.push({ id: "caps", label: "Capital letters", level: "bad", detail: "Mostly upper case reads as shouting and is a strong spam signal." });
    } else if (capsWords.length) {
        score -= 8;
        checks.push({ id: "caps", label: "Capital letters", level: "warn", detail: `ALL CAPS word${capsWords.length === 1 ? "" : "s"}: ${capsWords.join(", ")}. Use sparingly.` });
    } else {
        checks.push({ id: "caps", label: "Capital letters", level: "good", detail: "No shouting." });
    }

    // Punctuation
    const exclaims = (subject.match(/!/g) ?? []).length;
    const repeated = /[!?]{2,}|\.{4,}|\${2,}/.test(subject);
    if (repeated || exclaims > 1) {
        score -= 12;
        checks.push({ id: "punctuation", label: "Punctuation", level: "bad", detail: "Repeated !, ? or $ looks spammy. Use at most one." });
    } else if (subject.includes("$") || subject.includes("%")) {
        checks.push({ id: "punctuation", label: "Punctuation", level: "warn", detail: "Money or percent symbols are fine for offers but can trip filters with other triggers." });
        score -= 3;
    } else {
        checks.push({ id: "punctuation", label: "Punctuation", level: "good", detail: "Punctuation looks clean." });
    }

    // Emoji
    if (emojis > 2) {
        score -= 10;
        checks.push({ id: "emoji", label: "Emoji", level: "bad", detail: `${emojis} emoji. Keep to one or two; some clients render them as boxes.` });
    } else if (emojis > 0) {
        checks.push({ id: "emoji", label: "Emoji", level: "good", detail: `${emojis} emoji can help stand out. Test how it renders in your audience's clients.` });
    }

    // Engagement signals (bonuses, capped by 100)
    const signals: string[] = [];
    if (/\d/.test(subject)) signals.push("a number");
    if (subject.endsWith("?") || /^(how|what|why|when|where|who|which|are|is|do|does|can|should|did)\b/i.test(subject)) signals.push("a question");
    if (PERSONALIZATION_RE.test(subject)) signals.push("personalization");
    const urgency = URGENCY_WORDS.filter((w) => new RegExp(`\\b${w}\\b`, "i").test(subject));
    if (urgency.length) signals.push("urgency");
    if (signals.length) {
        checks.push({ id: "engagement", label: "Engagement signals", level: "good", detail: `Uses ${signals.join(", ")}.` });
    } else {
        score -= 8;
        checks.push({ id: "engagement", label: "Engagement signals", level: "warn", detail: "Try a number, a question, personalization (e.g. {{first_name}}) or a clear deadline." });
    }

    // Preheader
    if (!preheader) {
        score -= 5;
        checks.push({ id: "preheader", label: "Preheader", level: "warn", detail: "Add preview text so the inbox doesn't show the first line of the email body instead." });
    } else if (preheader.toLowerCase() === lower) {
        score -= 8;
        checks.push({ id: "preheader", label: "Preheader", level: "bad", detail: "The preheader repeats the subject. Use it to add a second reason to open." });
    } else {
        const pLen = chars(preheader).length;
        const level: CheckLevel = pLen >= 35 && pLen <= 110 ? "good" : "warn";
        if (level === "warn") score -= 3;
        checks.push({ id: "preheader", label: "Preheader", level, detail: `${pLen} characters${level === "warn" ? "; 35–110 works best in most inboxes" : ""}.` });
    }

    score = Math.max(0, Math.min(100, score));
    const grade: SubjectAnalysis["grade"] = score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 50 ? "Fair" : "Poor";

    return {
        subject,
        preheader,
        score,
        grade,
        characters,
        words,
        emojis,
        mobilePreview: truncate(subject, MOBILE_VISIBLE_CHARS),
        desktopPreview: truncate(subject, DESKTOP_VISIBLE_CHARS),
        spamWords,
        checks,
    };
}
