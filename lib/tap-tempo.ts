/**
 * Pure tap-tempo logic: turn a sequence of tap timestamps (milliseconds,
 * from any monotonic clock) into beats per minute.
 *
 * No DOM, audio or file APIs live here so the maths is unit-testable and
 * the UI component only wires events to these functions.
 */

export interface TapTempoOptions {
    /**
     * How many of the most recent intervals to average.
     * `undefined`/`"all"` uses every interval in the session.
     */
    window?: number | "all";
    /**
     * If the gap since the previous tap exceeds this many milliseconds the
     * caller starts a fresh session instead of averaging across the pause.
     * `0` disables the reset.
     */
    resetAfterMs?: number;
    /** Slowest plausible tempo. Intervals implying slower are ignored. */
    minBpm?: number;
    /** Fastest plausible tempo. Intervals implying faster are ignored. */
    maxBpm?: number;
}

export interface NormalizedTapTempoOptions {
    window: number | "all";
    resetAfterMs: number;
    minBpm: number;
    maxBpm: number;
}

export type TapTempoStatus = "empty" | "single" | "measuring" | "ready";

export interface TapTempoStats {
    status: TapTempoStatus;
    tapCount: number;
    /** Every interval between consecutive taps, in order. */
    intervalsMs: number[];
    /** Intervals that fed the BPM result after range/outlier filtering. */
    usedIntervalsMs: number[];
    /** Intervals dropped as out of range or outliers. */
    ignoredIntervalCount: number;
    bpm: number | null;
    msPerBeat: number | null;
    secondsPerBeat: number | null;
    meanMs: number | null;
    medianMs: number | null;
    stdDevMs: number | null;
    /** 0-100, 100 for perfectly even taps. Null until a BPM exists. */
    consistencyPercent: number | null;
    lastIntervalMs: number | null;
    message: string;
}

export interface AddTapResult {
    taps: number[];
    accepted: boolean;
    /** True when a long pause discarded the previous taps. */
    reset: boolean;
    reason: string | null;
}

export const DEFAULT_TAP_TEMPO_OPTIONS: NormalizedTapTempoOptions = {
    window: "all",
    resetAfterMs: 2000,
    minBpm: 20,
    maxBpm: 300,
};

export function normalizeTapTempoOptions(options: TapTempoOptions = {}): NormalizedTapTempoOptions {
    const window = options.window ?? DEFAULT_TAP_TEMPO_OPTIONS.window;
    const resetAfterMs = options.resetAfterMs ?? DEFAULT_TAP_TEMPO_OPTIONS.resetAfterMs;
    const minBpm = options.minBpm ?? DEFAULT_TAP_TEMPO_OPTIONS.minBpm;
    const maxBpm = options.maxBpm ?? DEFAULT_TAP_TEMPO_OPTIONS.maxBpm;

    if (window !== "all" && (!Number.isInteger(window) || (window as number) < 1)) {
        throw new Error("Averaging window must be a positive whole number of intervals, or \"all\".");
    }
    if (!Number.isFinite(resetAfterMs) || resetAfterMs < 0) {
        throw new Error("Reset-after-pause must be 0 (never) or a positive number of milliseconds.");
    }
    if (!Number.isFinite(minBpm) || minBpm <= 0) {
        throw new Error("Slowest tempo must be a positive BPM value.");
    }
    if (!Number.isFinite(maxBpm) || maxBpm <= 0) {
        throw new Error("Fastest tempo must be a positive BPM value.");
    }
    if (minBpm >= maxBpm) {
        throw new Error("Slowest tempo must be lower than the fastest tempo.");
    }
    return { window, resetAfterMs, minBpm, maxBpm };
}

export function bpmFromIntervalMs(intervalMs: number): number {
    if (!Number.isFinite(intervalMs) || intervalMs <= 0) {
        throw new Error("Interval must be a positive number of milliseconds.");
    }
    return 60000 / intervalMs;
}

export function intervalMsFromBpm(bpm: number): number {
    if (!Number.isFinite(bpm) || bpm <= 0) {
        throw new Error("Tempo must be a positive BPM value.");
    }
    return 60000 / bpm;
}

/** Traditional tempo marking for a BPM value. */
export function tempoLabel(bpm: number): string {
    if (!Number.isFinite(bpm) || bpm <= 0) return "Unknown";
    if (bpm < 21) return "Grave";
    if (bpm < 40) return "Lento";
    if (bpm < 60) return "Adagio";
    if (bpm < 66) return "Andante";
    if (bpm < 76) return "Andantino";
    if (bpm < 108) return "Moderato";
    if (bpm < 120) return "Allegro moderato";
    if (bpm < 156) return "Allegro";
    if (bpm < 176) return "Vivace";
    if (bpm < 200) return "Presto";
    return "Prestissimo";
}

function assertValidTaps(tapsMs: readonly number[]): void {
    for (const tap of tapsMs) {
        if (!Number.isFinite(tap)) {
            throw new Error("Tap timestamps must be finite numbers (milliseconds).");
        }
    }
    for (let i = 1; i < tapsMs.length; i += 1) {
        if (tapsMs[i] <= tapsMs[i - 1]) {
            throw new Error("Tap timestamps must be strictly increasing; a later tap cannot be at or before the previous one.");
        }
    }
}

export function intervalsFromTaps(tapsMs: readonly number[]): number[] {
    assertValidTaps(tapsMs);
    const intervals: number[] = [];
    for (let i = 1; i < tapsMs.length; i += 1) intervals.push(tapsMs[i] - tapsMs[i - 1]);
    return intervals;
}

function median(values: number[]): number {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function mean(values: number[]): number {
    return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function stdDev(values: number[], average: number): number {
    if (values.length < 2) return 0;
    const variance = values.reduce((sum, value) => sum + (value - average) ** 2, 0) / values.length;
    return Math.sqrt(variance);
}

export function computeTapTempo(tapsMs: readonly number[], options: TapTempoOptions = {}): TapTempoStats {
    const opts = normalizeTapTempoOptions(options);
    const intervalsMs = intervalsFromTaps(tapsMs);

    const base: TapTempoStats = {
        status: "empty",
        tapCount: tapsMs.length,
        intervalsMs,
        usedIntervalsMs: [],
        ignoredIntervalCount: 0,
        bpm: null,
        msPerBeat: null,
        secondsPerBeat: null,
        meanMs: null,
        medianMs: null,
        stdDevMs: null,
        consistencyPercent: null,
        lastIntervalMs: intervalsMs.length ? intervalsMs[intervalsMs.length - 1] : null,
        message: "",
    };

    if (tapsMs.length === 0) {
        return { ...base, message: "Tap the button (or press Space) at least twice to measure a tempo." };
    }
    if (tapsMs.length === 1) {
        return { ...base, status: "single", message: "One tap recorded. Tap once more in time with the beat." };
    }

    const minIntervalMs = intervalMsFromBpm(opts.maxBpm);
    const maxIntervalMs = intervalMsFromBpm(opts.minBpm);
    const windowed = opts.window === "all" ? intervalsMs : intervalsMs.slice(-opts.window);
    const inRange = windowed.filter((ms) => ms >= minIntervalMs && ms <= maxIntervalMs);
    const ignored = intervalsMs.length - inRange.length;

    if (inRange.length === 0) {
        return {
            ...base,
            status: "measuring",
            ignoredIntervalCount: ignored,
            message: `Those taps fall outside ${opts.minBpm}-${opts.maxBpm} BPM. Tap at a steady, slower or faster pace within that range.`,
        };
    }

    const med = median(inRange);
    // Drop intervals far from the median (a missed/extra tap) so one slip
    // does not drag the average away from the tapped pulse.
    const used = inRange.filter((ms) => ms >= med * 0.65 && ms <= med * 1.35);
    const effective = used.length ? used : inRange;
    const avg = mean(effective);
    const bpm = bpmFromIntervalMs(avg);
    const deviation = stdDev(effective, avg);
    const consistency = Math.max(0, Math.min(100, 100 - (deviation / avg) * 100));

    return {
        ...base,
        status: effective.length >= 2 ? "ready" : "measuring",
        usedIntervalsMs: effective,
        ignoredIntervalCount: intervalsMs.length - effective.length,
        bpm,
        msPerBeat: avg,
        secondsPerBeat: avg / 1000,
        meanMs: avg,
        medianMs: med,
        stdDevMs: deviation,
        consistencyPercent: consistency,
        message:
            effective.length >= 2
                ? "Tempo measured from your taps."
                : "One interval so far. Keep tapping for a steadier reading.",
    };
}

/**
 * Add one tap to a session. Returns a new taps array (the input is not
 * mutated). A tap arriving implausibly soon after the previous one
 * (above maxBpm, e.g. an accidental double activation) is rejected
 * rather than recorded; a tap after a long pause restarts the session.
 */
export function addTap(tapsMs: readonly number[], timestampMs: number, options: TapTempoOptions = {}): AddTapResult {
    const opts = normalizeTapTempoOptions(options);
    assertValidTaps(tapsMs);
    if (!Number.isFinite(timestampMs)) {
        throw new Error("Tap timestamp must be a finite number (milliseconds).");
    }
    if (tapsMs.length === 0) {
        return { taps: [timestampMs], accepted: true, reset: false, reason: null };
    }
    const last = tapsMs[tapsMs.length - 1];
    const gap = timestampMs - last;
    if (gap <= 0) {
        return { taps: [...tapsMs], accepted: false, reset: false, reason: "That tap was not after the previous one, so it was ignored." };
    }
    if (opts.resetAfterMs > 0 && gap > opts.resetAfterMs) {
        return { taps: [timestampMs], accepted: true, reset: true, reason: "Long pause detected, so a new measurement was started." };
    }
    if (gap < intervalMsFromBpm(opts.maxBpm)) {
        return {
            taps: [...tapsMs],
            accepted: false,
            reset: false,
            reason: `That tap was too soon after the previous one (above ${opts.maxBpm} BPM), so it was ignored as a likely double tap.`,
        };
    }
    return { taps: [...tapsMs, timestampMs], accepted: true, reset: false, reason: null };
}

export function removeLastTap(tapsMs: readonly number[]): number[] {
    return tapsMs.slice(0, -1);
}

/** Synthetic evenly spaced taps, used for the built-in example. */
export function demoTaps(bpm: number, count = 5, startMs = 0): number[] {
    if (!Number.isInteger(count) || count < 2) {
        throw new Error("An example needs at least two taps.");
    }
    if (!Number.isFinite(startMs)) {
        throw new Error("Example start time must be a finite number (milliseconds).");
    }
    const step = intervalMsFromBpm(bpm);
    return Array.from({ length: count }, (_, i) => startMs + i * step);
}

/**
 * Parse pasted tap timestamps. Accepts comma, whitespace or newline
 * separated numbers, in milliseconds. Rejects empty input and any
 * non-numeric token with an actionable message.
 */
export function parseTapTimestamps(input: string): number[] {
    if (!input || !input.trim()) {
        throw new Error("Paste at least two tap timestamps in milliseconds (for example: 0, 500, 1000) or tap the button instead.");
    }
    const tokens = input.trim().split(/[\s,;]+/).filter(Boolean);
    const values: number[] = [];
    for (const token of tokens) {
        const value = Number(token);
        if (!Number.isFinite(value)) {
            throw new Error(`"${token}" is not a number. Timestamps must be milliseconds, separated by commas or spaces.`);
        }
        values.push(value);
    }
    if (values.length < 2) {
        throw new Error("At least two timestamps are needed to measure a tempo.");
    }
    assertValidTaps(values);
    return values;
}

function round(value: number | null, digits = 1): string {
    if (value === null || !Number.isFinite(value)) return "-";
    return value.toFixed(digits);
}

export function formatTapTempoReport(stats: TapTempoStats): string {
    const lines = ["Tap Tempo"];
    if (stats.bpm === null) {
        lines.push("No tempo measured yet.");
        lines.push(stats.message);
        lines.push(`Taps recorded: ${stats.tapCount}`);
        return lines.join("\n");
    }
    lines.push(`Tempo: ${round(stats.bpm)} BPM (${tempoLabel(stats.bpm)})`);
    lines.push(`Milliseconds per beat: ${round(stats.msPerBeat, 0)} ms`);
    lines.push(`Seconds per beat: ${round(stats.secondsPerBeat, 3)} s`);
    lines.push(`Taps: ${stats.tapCount}`);
    lines.push(`Intervals used: ${stats.usedIntervalsMs.length} of ${stats.intervalsMs.length}`);
    if (stats.ignoredIntervalCount > 0) {
        lines.push(`Intervals ignored (out of range or outliers): ${stats.ignoredIntervalCount}`);
    }
    lines.push(`Last interval: ${round(stats.lastIntervalMs, 0)} ms`);
    lines.push(`Median interval: ${round(stats.medianMs, 0)} ms`);
    lines.push(`Consistency: ${round(stats.consistencyPercent, 0)}%`);
    if (stats.intervalsMs.length) {
        lines.push(`Intervals (ms): ${stats.intervalsMs.map((ms) => Math.round(ms)).join(", ")}`);
    }
    return lines.join("\n");
}
