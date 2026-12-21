export const MAX_CHECKED_PASSWORD_LENGTH = 512;

export const ATTACK_PROFILES = [
    {
        id: "online-throttled",
        label: "Online (Throttled)",
        rateDescription: "100 guesses / hour",
        guessesPerSecond: 100 / 3600,
    },
    {
        id: "online-unthrottled",
        label: "Online (Unthrottled)",
        rateDescription: "10 guesses / sec",
        guessesPerSecond: 10,
    },
    {
        id: "offline-slow",
        label: "Offline Slow Hash (Argon2 / bcrypt)",
        rateDescription: "10,000 guesses / sec",
        guessesPerSecond: 10_000,
    },
    {
        id: "offline-fast",
        label: "Offline Fast Hash (GPU Cluster)",
        rateDescription: "10 billion guesses / sec",
        guessesPerSecond: 10_000_000_000,
    },
] as const;

export type AttackProfileId = (typeof ATTACK_PROFILES)[number]["id"];

export type StrengthRating = "Very Weak" | "Weak" | "Fair" | "Strong" | "Very Strong";

export interface CharacterStats {
    length: number;
    uniqueCount: number;
    uppercaseCount: number;
    lowercaseCount: number;
    digitCount: number;
    symbolCount: number;
    otherCount: number;
    poolSize: number;
}

export interface DetectedFinding {
    code:
        | "common-password"
        | "leetspeak-dictionary"
        | "keyboard-walk"
        | "sequence"
        | "repeated-chars"
        | "repeated-chunk"
        | "date-or-year"
        | "context-match"
        | "short-length"
        | "low-variety";
    severity: "high" | "medium" | "low";
    title: string;
    detail: string;
}

export interface CrackTimeEstimate {
    profileId: AttackProfileId;
    label: string;
    rateDescription: string;
    display: string;
    secondsLog10: number;
}

export interface PasswordStrengthAnalysis {
    length: number;
    rating: StrengthRating;
    score: number; // 0..100
    naiveEntropyBits: number;
    effectiveEntropyBits: number;
    stats: CharacterStats;
    findings: DetectedFinding[];
    suggestions: string[];
    crackTimes: CrackTimeEstimate[];
    selectedProfile: AttackProfileId;
}

export interface PasswordCheckOptions {
    contextHints?: string[];
    attackProfile?: AttackProfileId;
}

const COMMON_PASSWORDS = new Set([
    "password", "123456", "12345678", "123456789", "1234567890", "12345", "1234",
    "qwerty", "qwertyuiop", "qwerty123", "1q2w3e4r", "1q2w3e", "zaq12wsx", "1qaz2wsx",
    "admin", "administrator", "root", "letmein", "welcome", "iloveyou", "monkey",
    "dragon", "sunshine", "princess", "football", "baseball", "soccer", "hockey",
    "charlie", "michael", "jessica", "ashley", "daniel", "matthew", "jennifer",
    "andrew", "joshua", "anthony", "amanda", "melissa", "nicole", "michelle",
    "shadow", "master", "superman", "batman", "spiderman", "starwars", "pokemon",
    "trustno1", "passw0rd", "password1", "password123", "p@ssword", "p@ssw0rd",
    "abc123", "abcd1234", "aaaaaa", "111111", "000000", "654321", "987654321",
    "azerty", "qazwsx", "asdfgh", "asdfghjkl", "zxcvbn", "zxcvbnm", "freedom",
    "whatever", "pepper", "buster", "ginger", "peanut", "coffee", "cookie", "butter",
    "summer", "winter", "spring", "autumn", "secret", "changeme", "default", "guest",
    "tester", "test123", "temp123", "hello123", "login", "access", "security",
    "matrix", "killer", "hunter", "ranger", "wizard", "knight", "falcon", "eagle",
    "ninja", "pirate", "viking", "apollo", "phoenix", "oracle", "google", "facebook",
    "apple", "orange", "banana", "cheese", "chocolate", "unicorn", "rainbow",
]);

const LEET_MAP: Record<string, string> = {
    "@": "a",
    "4": "a",
    "3": "e",
    "1": "i",
    "!": "i",
    "|": "l",
    "0": "o",
    "$": "s",
    "5": "s",
    "7": "t",
    "+": "t",
    "8": "b",
    "9": "g",
};

const KEYBOARD_ROWS = [
    "1234567890-=",
    "qwertyuiop[]\\",
    "asdfghjkl;'",
    "zxcvbnm,./",
    "!@#$%^&*()_+",
    "1qaz2wsx3edc4rfv5tgb6yhn7ujm8ik,9ol.0p;/",
    "0okm9ijn8uhb7ygv6tfc5rdx4esz3wa2q1",
];

function normalizeLeet(value: string): string {
    return Array.from(value.toLowerCase())
        .map((ch) => LEET_MAP[ch] ?? ch)
        .join("");
}

function inspectCharacterStats(password: string): CharacterStats {
    let uppercaseCount = 0;
    let lowercaseCount = 0;
    let digitCount = 0;
    let symbolCount = 0;
    let otherCount = 0;
    const unique = new Set<string>();

    for (const ch of password) {
        unique.add(ch);
        const code = ch.codePointAt(0) ?? 0;
        if (code >= 65 && code <= 90) {
            uppercaseCount += 1;
        } else if (code >= 97 && code <= 122) {
            lowercaseCount += 1;
        } else if (code >= 48 && code <= 57) {
            digitCount += 1;
        } else if (code >= 32 && code <= 126) {
            symbolCount += 1;
        } else {
            otherCount += 1;
        }
    }

    let poolSize = 0;
    if (uppercaseCount > 0) poolSize += 26;
    if (lowercaseCount > 0) poolSize += 26;
    if (digitCount > 0) poolSize += 10;
    if (symbolCount > 0) poolSize += 33;
    if (otherCount > 0) poolSize += 64;

    return {
        length: Array.from(password).length,
        uniqueCount: unique.size,
        uppercaseCount,
        lowercaseCount,
        digitCount,
        symbolCount,
        otherCount,
        poolSize: Math.max(poolSize, 1),
    };
}

function findSequenceMatches(password: string): string[] {
    const matches: string[] = [];
    const lower = password.toLowerCase();
    let i = 0;
    while (i < lower.length - 2) {
        const c0 = lower.charCodeAt(i);
        const c1 = lower.charCodeAt(i + 1);
        const delta = c1 - c0;
        if (delta === 1 || delta === -1) {
            const isAlphaSeq = c0 >= 97 && c0 <= 122 && c1 >= 97 && c1 <= 122;
            const isDigitSeq = c0 >= 48 && c0 <= 57 && c1 >= 48 && c1 <= 57;
            if (isAlphaSeq || isDigitSeq) {
                let end = i + 2;
                while (end < lower.length) {
                    const prev = lower.charCodeAt(end - 1);
                    const curr = lower.charCodeAt(end);
                    const validAlpha = isAlphaSeq && curr >= 97 && curr <= 122;
                    const validDigit = isDigitSeq && curr >= 48 && curr <= 57;
                    if ((validAlpha || validDigit) && curr - prev === delta) {
                        end += 1;
                    } else {
                        break;
                    }
                }
                if (end - i >= 3) {
                    matches.push(password.slice(i, end));
                    i = end;
                    continue;
                }
            }
        }
        i += 1;
    }
    return matches;
}

function findKeyboardWalks(password: string): string[] {
    const lower = password.toLowerCase();
    const walks: string[] = [];
    const allRows = [
        ...KEYBOARD_ROWS,
        ...KEYBOARD_ROWS.map((row) => row.split("").reverse().join("")),
    ];

    for (let i = 0; i <= lower.length - 4; i++) {
        for (let len = Math.min(12, lower.length - i); len >= 4; len--) {
            const sub = lower.slice(i, i + len);
            if (allRows.some((row) => row.includes(sub))) {
                walks.push(password.slice(i, i + len));
                i += len - 1;
                break;
            }
        }
    }
    return walks;
}

function findRepeatedChars(password: string): string[] {
    const matches = password.match(/(.)\1{2,}/g);
    return matches ? [...matches] : [];
}

function findRepeatedChunk(password: string): string | null {
    const len = password.length;
    if (len < 6) return null;
    for (let unitLen = 2; unitLen <= Math.floor(len / 2); unitLen++) {
        if (len % unitLen !== 0) continue;
        const unit = password.slice(0, unitLen);
        if (unit.repeat(len / unitLen) === password) {
            return unit;
        }
    }
    return null;
}

export function formatCrackDurationFromLog10Seconds(log10Seconds: number): string {
    if (!Number.isFinite(log10Seconds) || log10Seconds < 0) return "Instant (< 1s)";
    if (log10Seconds >= 12) return "Centuries+";
    const seconds = 10 ** log10Seconds;
    if (seconds < 1) return "Instant (< 1s)";
    if (seconds < 60) return `${Math.round(seconds)} sec`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} min`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
    if (seconds < 86400 * 30.4) return `${Math.round(seconds / 86400)} days`;
    if (seconds < 86400 * 365.25) return `${Math.round(seconds / (86400 * 30.4))} months`;
    const years = seconds / (86400 * 365.25);
    if (years < 1000) return `${Math.round(years)} years`;
    if (years < 1_000_000) return `${Math.round(years / 1000)}K years`;
    if (years < 1_000_000_000) return `${Math.round(years / 1_000_000)}M years`;
    return "Centuries+";
}

export function analyzePasswordStrength(
    password: string,
    options: PasswordCheckOptions = {},
): PasswordStrengthAnalysis {
    if (typeof password !== "string" || password.length === 0) {
        throw new Error("Enter a password to evaluate its strength.");
    }
    if (password.length > MAX_CHECKED_PASSWORD_LENGTH) {
        throw new Error(`Password length exceeds the ${MAX_CHECKED_PASSWORD_LENGTH}-character inspection limit.`);
    }

    const selectedProfile: AttackProfileId = options.attackProfile ?? "offline-fast";
    if (!ATTACK_PROFILES.some((p) => p.id === selectedProfile)) {
        throw new Error(`Unsupported attack profile "${String(selectedProfile)}".`);
    }

    const stats = inspectCharacterStats(password);
    const naiveEntropyBits = Math.round(stats.length * Math.log2(stats.poolSize) * 10) / 10;

    let effectiveEntropy = stats.length * Math.log2(stats.poolSize);
    const findings: DetectedFinding[] = [];
    const suggestions = new Set<string>();

    const lower = password.toLowerCase();
    const strippedSuffix = lower.replace(/[\d!@#$%^&*._-]+$/g, "");
    const leetFull = normalizeLeet(password);
    const leetRoot = normalizeLeet(strippedSuffix);

    if (COMMON_PASSWORDS.has(lower)) {
        effectiveEntropy = Math.min(effectiveEntropy, 8);
        findings.push({
            code: "common-password",
            severity: "high",
            title: "Common breached password",
            detail: "Appears directly in widely known common password lists and is tried within milliseconds.",
        });
        suggestions.add("Replace common words entirely with 4+ random words or 14+ random characters.");
    } else if (
        COMMON_PASSWORDS.has(strippedSuffix) ||
        COMMON_PASSWORDS.has(leetFull) ||
        (leetRoot.length >= 4 && COMMON_PASSWORDS.has(leetRoot))
    ) {
        effectiveEntropy = Math.min(effectiveEntropy * 0.35, 24);
        findings.push({
            code: "leetspeak-dictionary",
            severity: "high",
            title: "Predictable word variation or leetspeak",
            detail: "Uses a common dictionary root with simple character swaps (@, 0, 3, !) or trailing digits/symbols.",
        });
        suggestions.add("Avoid predictable substitutions (@ for a, 0 for o, 1 for i) or appending years/digits to common words.");
    }

    const walks = findKeyboardWalks(password);
    if (walks.length > 0) {
        const penaltyBits = walks.reduce((acc, w) => acc + w.length * 3.5, 0);
        effectiveEntropy = Math.max(4, effectiveEntropy - penaltyBits);
        findings.push({
            code: "keyboard-walk",
            severity: "high",
            title: "Keyboard walk pattern",
            detail: `Contains adjacent keyboard pattern (${walks.join(", ")}), which automated crackers test early.`,
        });
        suggestions.add("Avoid adjacent keyboard rows or diagonal patterns such as qwerty, asdf, or 1qaz.");
    }

    const sequences = findSequenceMatches(password);
    if (sequences.length > 0) {
        const penaltyBits = sequences.reduce((acc, s) => acc + s.length * 3, 0);
        effectiveEntropy = Math.max(4, effectiveEntropy - penaltyBits);
        findings.push({
            code: "sequence",
            severity: "medium",
            title: "Sequential letters or digits",
            detail: `Contains ascending or descending sequence (${sequences.join(", ")}).`,
        });
        suggestions.add("Break up alphabetical or numeric sequences like abc, 1234, or 9876.");
    }

    const repeatedRuns = findRepeatedChars(password);
    if (repeatedRuns.length > 0) {
        const extraRepeats = repeatedRuns.reduce((acc, r) => acc + (r.length - 1), 0);
        effectiveEntropy = Math.max(4, effectiveEntropy - extraRepeats * Math.log2(stats.poolSize) * 0.75);
        findings.push({
            code: "repeated-chars",
            severity: "medium",
            title: "Repeated characters",
            detail: `Contains consecutive repeated characters (${repeatedRuns.join(", ")}), adding minimal unpredictability.`,
        });
        suggestions.add("Avoid repeating the same character consecutively.");
    }

    const repeatedChunk = findRepeatedChunk(password);
    if (repeatedChunk) {
        effectiveEntropy = Math.min(effectiveEntropy, repeatedChunk.length * Math.log2(stats.poolSize) + 2);
        findings.push({
            code: "repeated-chunk",
            severity: "high",
            title: "Repeated pattern block",
            detail: "Repeating the same short block across the password reduces entropy to that single block.",
        });
        suggestions.add("Use genuinely unique characters or words rather than repeating one chunk.");
    }

    if (/(?:19[5-9]\d|20[0-3]\d)/.test(password)) {
        effectiveEntropy = Math.max(4, effectiveEntropy - 8);
        findings.push({
            code: "date-or-year",
            severity: "low",
            title: "Contains a year pattern",
            detail: "Calendar years (1950–2039) are heavily weighted in password cracking rulesets.",
        });
        suggestions.add("Avoid birth years or recent calendar years inside passwords.");
    }

    if (options.contextHints?.length) {
        const tokens = options.contextHints
            .flatMap((hint) => hint.toLowerCase().split(/[@._\s-]+/))
            .map((t) => t.trim())
            .filter((t) => t.length >= 3);
        const matchedToken = tokens.find((token) => lower.includes(token) || leetFull.includes(token));
        if (matchedToken) {
            effectiveEntropy = Math.max(4, Math.min(effectiveEntropy * 0.5, effectiveEntropy - 18));
            findings.push({
                code: "context-match",
                severity: "high",
                title: "Contains personal or site context",
                detail: `Matches part of your context hint ("${matchedToken}"), making targeted guessing much faster.`,
            });
            suggestions.add("Never reuse your name, email, username, or the website name inside your password.");
        }
    }

    if (stats.length < 12) {
        findings.push({
            code: "short-length",
            severity: stats.length < 8 ? "high" : "medium",
            title: stats.length < 8 ? "Critically short password" : "Password is shorter than 12 characters",
            detail: `Length is ${stats.length} characters. Brute-force resistance grows exponentially with length.`,
        });
        suggestions.add("Increase length to at least 12–16 characters (or 4+ random words).");
    }

    const activeClassCount =
        (stats.uppercaseCount > 0 ? 1 : 0) +
        (stats.lowercaseCount > 0 ? 1 : 0) +
        (stats.digitCount > 0 ? 1 : 0) +
        (stats.symbolCount > 0 ? 1 : 0);

    if (activeClassCount <= 1 || stats.uniqueCount <= Math.max(2, Math.floor(stats.length / 3))) {
        if (stats.uniqueCount < stats.length) {
            effectiveEntropy = Math.min(effectiveEntropy, (stats.uniqueCount + (stats.length - stats.uniqueCount) * 0.35) * Math.log2(stats.poolSize));
        }
        findings.push({
            code: "low-variety",
            severity: activeClassCount === 1 && stats.length < 14 ? "medium" : "low",
            title: "Limited character variety",
            detail: `Uses ${activeClassCount} ASCII character type${activeClassCount === 1 ? "" : "s"} across ${stats.uniqueCount} unique characters.`,
        });
        suggestions.add("Mix uppercase, lowercase, numbers, and symbols — or use a longer multi-word passphrase.");
    }

    const roundedEffective = Math.round(Math.max(1, effectiveEntropy) * 10) / 10;
    const crackTimes: CrackTimeEstimate[] = ATTACK_PROFILES.map((profile) => {
        // Median search across keyspace: log10(0.5 * 2^bits / rate)
        const log10Guesses = (roundedEffective - 1) * Math.LOG10E * Math.LN2;
        const log10Seconds = log10Guesses - Math.log10(profile.guessesPerSecond);
        return {
            profileId: profile.id,
            label: profile.label,
            rateDescription: profile.rateDescription,
            display: formatCrackDurationFromLog10Seconds(log10Seconds),
            secondsLog10: Math.round(log10Seconds * 100) / 100,
        };
    });

    const score = Math.min(100, Math.max(2, Math.round((roundedEffective / 100) * 100)));
    let rating: StrengthRating = "Very Weak";
    if (roundedEffective >= 80) rating = "Very Strong";
    else if (roundedEffective >= 60) rating = "Strong";
    else if (roundedEffective >= 42) rating = "Fair";
    else if (roundedEffective >= 24) rating = "Weak";

    if (rating === "Very Strong" && suggestions.size === 0) {
        suggestions.add("Strong choice. Keep this password unique to one account and store it in a password manager.");
    }

    return {
        length: stats.length,
        rating,
        score,
        naiveEntropyBits,
        effectiveEntropyBits: roundedEffective,
        stats,
        findings,
        suggestions: Array.from(suggestions),
        crackTimes,
        selectedProfile,
    };
}

export function formatPasswordStrengthReport(analysis: PasswordStrengthAnalysis): string {
    const lines = [
        `Strength: ${analysis.rating} (${analysis.score}/100)`,
        `Effective entropy: ${analysis.effectiveEntropyBits} bits (raw pool: ${analysis.naiveEntropyBits} bits)`,
        `Length: ${analysis.length} chars (${analysis.stats.uniqueCount} unique, pool ${analysis.stats.poolSize})`,
        "",
        "Estimated crack times:",
        ...analysis.crackTimes.map((item) => `- ${item.label} (${item.rateDescription}): ${item.display}`),
    ];
    if (analysis.findings.length > 0) {
        lines.push("", "Findings:");
        for (const f of analysis.findings) {
            lines.push(`- [${f.severity.toUpperCase()}] ${f.title}: ${f.detail}`);
        }
    }
    if (analysis.suggestions.length > 0) {
        lines.push("", "Recommendations:");
        for (const s of analysis.suggestions) {
            lines.push(`- ${s}`);
        }
    }
    return lines.join("\n");
}
