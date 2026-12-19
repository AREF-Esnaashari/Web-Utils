import { describe, expect, it } from "vitest";
import {
    addTap,
    bpmFromIntervalMs,
    computeTapTempo,
    demoTaps,
    formatTapTempoReport,
    intervalMsFromBpm,
    intervalsFromTaps,
    normalizeTapTempoOptions,
    parseTapTimestamps,
    removeLastTap,
    tempoLabel,
} from "@/lib/tap-tempo";
import { runCatalogTool } from "@/lib/catalog/ops";
import { IMPLEMENTED_CATALOG_SLUGS, TOOLS } from "@/lib/constants/tools";

describe("tap tempo maths", () => {
    it("measures a steady 120 BPM from 500 ms taps", () => {
        const stats = computeTapTempo([0, 500, 1000, 1500, 2000]);
        expect(stats.status).toBe("ready");
        expect(stats.bpm).toBeCloseTo(120, 6);
        expect(stats.msPerBeat).toBe(500);
        expect(stats.secondsPerBeat).toBeCloseTo(0.5, 6);
        expect(stats.tapCount).toBe(5);
        expect(stats.intervalsMs).toEqual([500, 500, 500, 500]);
        expect(stats.usedIntervalsMs).toEqual([500, 500, 500, 500]);
        expect(stats.ignoredIntervalCount).toBe(0);
        expect(stats.consistencyPercent).toBeCloseTo(100, 6);
        expect(stats.lastIntervalMs).toBe(500);
    });

    it("measures other tempos and converts both ways", () => {
        expect(computeTapTempo([100, 700, 1300]).bpm).toBeCloseTo(100, 6);
        expect(computeTapTempo([0, 400, 800, 1200]).bpm).toBeCloseTo(150, 6);
        expect(bpmFromIntervalMs(500)).toBe(120);
        expect(intervalMsFromBpm(90)).toBeCloseTo(666.6667, 3);
        expect(() => bpmFromIntervalMs(0)).toThrow(/positive/);
        expect(() => intervalMsFromBpm(-5)).toThrow(/positive/);
    });

    it("averages human jitter around the beat", () => {
        const stats = computeTapTempo([0, 490, 1010, 1490, 2010]);
        expect(stats.bpm).toBeGreaterThan(119);
        expect(stats.bpm).toBeLessThan(121);
        expect(stats.consistencyPercent).toBeGreaterThan(95);
        expect(stats.stdDevMs).toBeGreaterThan(0);
    });

    it("ignores a single slipped interval instead of dragging the BPM", () => {
        // One 1000 ms gap among 500 ms beats (a missed tap in the middle).
        const stats = computeTapTempo([0, 500, 1500, 2000, 2500]);
        expect(stats.bpm).toBeCloseTo(120, 6);
        expect(stats.ignoredIntervalCount).toBe(1);
        expect(stats.usedIntervalsMs).toEqual([500, 500, 500]);
    });

    it("uses only the requested window of recent intervals", () => {
        const taps = [0, 1000, 2000, 2500, 3000]; // slow, slow, then 120 BPM
        const all = computeTapTempo(taps);
        const lastTwo = computeTapTempo(taps, { window: 2 });
        expect(lastTwo.usedIntervalsMs).toEqual([500, 500]);
        expect(lastTwo.bpm).toBeCloseTo(120, 6);
        expect(all.bpm).not.toBeCloseTo(120, 6);
        expect(computeTapTempo(taps, { window: "all" }).bpm).toBeCloseTo(all.bpm ?? -1, 6);
    });

    it("reports empty and single-tap states without inventing a BPM", () => {
        const empty = computeTapTempo([]);
        expect(empty.status).toBe("empty");
        expect(empty.bpm).toBeNull();
        expect(empty.message).toMatch(/at least twice/i);

        const single = computeTapTempo([1234]);
        expect(single.status).toBe("single");
        expect(single.bpm).toBeNull();
        expect(single.tapCount).toBe(1);

        const two = computeTapTempo([0, 500]);
        expect(two.status).toBe("measuring");
        expect(two.bpm).toBeCloseTo(120, 6);
    });

    it("rejects timestamps that go backwards, repeat, or are not finite", () => {
        expect(() => computeTapTempo([0, 500, 400])).toThrow(/increasing/);
        expect(() => computeTapTempo([0, 500, 500])).toThrow(/increasing/);
        expect(() => computeTapTempo([0, Number.NaN])).toThrow(/finite/);
        expect(() => computeTapTempo([0, Number.POSITIVE_INFINITY])).toThrow(/finite/);
        expect(() => intervalsFromTaps([10, 5])).toThrow(/increasing/);
    });

    it("ignores intervals outside the allowed BPM range", () => {
        // 100 BPM taps, but the allowed range starts at 110 BPM.
        const stats = computeTapTempo([0, 600, 1200], { minBpm: 110, maxBpm: 300 });
        expect(stats.bpm).toBeNull();
        expect(stats.ignoredIntervalCount).toBe(2);
        expect(stats.message).toMatch(/110-300 BPM/);
    });

    it("validates options", () => {
        expect(normalizeTapTempoOptions()).toEqual({ window: "all", resetAfterMs: 2000, minBpm: 20, maxBpm: 300 });
        expect(() => normalizeTapTempoOptions({ minBpm: 200, maxBpm: 100 })).toThrow(/lower/);
        expect(() => normalizeTapTempoOptions({ window: 0 })).toThrow(/window/);
        expect(() => normalizeTapTempoOptions({ window: 2.5 })).toThrow(/window/);
        expect(() => normalizeTapTempoOptions({ resetAfterMs: -1 })).toThrow(/milliseconds/);
        expect(() => computeTapTempo([0, 500], { minBpm: 0 })).toThrow(/positive/);
    });

    it("labels tempos at the boundaries", () => {
        expect(tempoLabel(20)).toBe("Grave");
        expect(tempoLabel(21)).toBe("Lento");
        expect(tempoLabel(59)).toBe("Adagio");
        expect(tempoLabel(60)).toBe("Andante");
        expect(tempoLabel(72)).toBe("Andantino");
        expect(tempoLabel(76)).toBe("Moderato");
        expect(tempoLabel(119)).toBe("Allegro moderato");
        expect(tempoLabel(120)).toBe("Allegro");
        expect(tempoLabel(156)).toBe("Vivace");
        expect(tempoLabel(176)).toBe("Presto");
        expect(tempoLabel(200)).toBe("Prestissimo");
        expect(tempoLabel(0)).toBe("Unknown");
    });
});

describe("tap sessions", () => {
    it("records taps, rejects double taps, and restarts after a long pause", () => {
        const first = addTap([], 0);
        expect(first).toEqual({ taps: [0], accepted: true, reset: false, reason: null });

        const second = addTap(first.taps, 500);
        expect(second.accepted).toBe(true);
        expect(second.taps).toEqual([0, 500]);

        const tooFast = addTap(second.taps, 550); // 50 ms later: 1200 BPM
        expect(tooFast.accepted).toBe(false);
        expect(tooFast.taps).toEqual([0, 500]);
        expect(tooFast.reason).toMatch(/too soon|double tap/i);

        const backwards = addTap(second.taps, 400);
        expect(backwards.accepted).toBe(false);
        expect(backwards.taps).toEqual([0, 500]);

        const afterPause = addTap(second.taps, 5000); // 4.5 s gap > 2 s default
        expect(afterPause.reset).toBe(true);
        expect(afterPause.taps).toEqual([5000]);

        const noReset = addTap(second.taps, 5000, { resetAfterMs: 0 });
        expect(noReset.reset).toBe(false);
        expect(noReset.accepted).toBe(true);
        expect(noReset.taps).toEqual([0, 500, 5000]);
        // The 4.5 s gap implies ~13 BPM, below the 20 BPM floor, so the
        // 500 ms interval alone drives the result and the gap is ignored.
        const stats = computeTapTempo(noReset.taps, { resetAfterMs: 0 });
        expect(stats.bpm).toBeCloseTo(120, 6);
        expect(stats.ignoredIntervalCount).toBe(1);
    });

    it("does not mutate the previous taps array", () => {
        const taps = [0, 500];
        const next = addTap(taps, 1000);
        expect(taps).toEqual([0, 500]);
        expect(next.taps).not.toBe(taps);
    });

    it("undoes the last tap and survives empty undo", () => {
        expect(removeLastTap([0, 500, 1000])).toEqual([0, 500]);
        expect(removeLastTap([])).toEqual([]);
        expect(computeTapTempo(removeLastTap([0, 500])) .bpm).toBeNull();
    });

    it("changing the window after taps does not show stale results", () => {
        const taps = [0, 1000, 2000, 2500, 3000];
        expect(computeTapTempo(taps, { window: "all" }).bpm).not.toBeCloseTo(120, 3);
        expect(computeTapTempo(taps, { window: 2 }).bpm).toBeCloseTo(120, 6);
        expect(computeTapTempo(taps, { window: 1 }).bpm).toBeCloseTo(120, 6);
    });
});

describe("parsing and reporting", () => {
    it("builds a 120 BPM demo", () => {
        expect(demoTaps(120, 4, 1000)).toEqual([1000, 1500, 2000, 2500]);
        expect(computeTapTempo(demoTaps(120)).bpm).toBeCloseTo(120, 6);
        expect(computeTapTempo(demoTaps(60)).bpm).toBeCloseTo(60, 6);
        expect(() => demoTaps(120, 1)).toThrow(/at least two/);
        expect(() => demoTaps(0)).toThrow(/positive/);
    });

    it("parses comma, space and newline separated timestamps", () => {
        expect(parseTapTimestamps("0, 500, 1000")).toEqual([0, 500, 1000]);
        expect(parseTapTimestamps("0 500\n1000;1500")).toEqual([0, 500, 1000, 1500]);
        expect(computeTapTempo(parseTapTimestamps("0,500,1000")).bpm).toBeCloseTo(120, 6);
    });

    it("rejects empty, single and malformed pasted input", () => {
        expect(() => parseTapTimestamps("")).toThrow(/timestamps/i);
        expect(() => parseTapTimestamps("   ")).toThrow(/timestamps/i);
        expect(() => parseTapTimestamps("500")).toThrow(/at least two/i);
        expect(() => parseTapTimestamps("0, fast, 1000")).toThrow(/not a number/);
        expect(() => parseTapTimestamps("0, 500, 400")).toThrow(/increasing/);
    });

    it("formats a copyable report with the measured values", () => {
        const report = formatTapTempoReport(computeTapTempo([0, 500, 1000, 1500]));
        expect(report).toMatch(/Tap Tempo/);
        expect(report).toMatch(/120\.0 BPM \(Allegro\)/);
        expect(report).toMatch(/500 ms/);
        expect(report).toMatch(/Taps: 4/);

        const empty = formatTapTempoReport(computeTapTempo([]));
        expect(empty).toMatch(/No tempo measured yet/);
        expect(empty).not.toMatch(/NaN|Infinity/);
    });
});

describe("registration and catalog wiring", () => {
    it("is listed as an available catalog tool", () => {
        expect(IMPLEMENTED_CATALOG_SLUGS.has("tap-tempo")).toBe(true);
        const tool = TOOLS.find((item) => item.href === "/tap-tempo");
        expect(tool?.status).toBe("Available");
        expect(tool?.category).toBe("audio");
    });

    it("runs through the catalog handler with pasted timestamps, not a generic fallback", async () => {
        const result = await runCatalogTool("tap-tempo", { files: [], text: "0, 500, 1000, 1500", fields: {} });
        expect(result.text).toMatch(/120\.0 BPM/);

        const byField = await runCatalogTool("tap-tempo", { files: [], text: "", fields: { timestamps: "0 400 800" } });
        expect(byField.text).toMatch(/150\.0 BPM/);
    });

    it("fails with an actionable error when no usable input is given", async () => {
        await expect(runCatalogTool("tap-tempo", { files: [], text: "", fields: {} })).rejects.toThrow(/tap|timestamp/i);
        await expect(runCatalogTool("tap-tempo", { files: [], text: "nonsense", fields: {} })).rejects.toThrow(/not a number/);
    });

    it("the dedicated page wires the button, keyboard, file, microphone and metronome controls", async () => {
        const { readFileSync } = await import("node:fs");
        const { join } = await import("node:path");
        const source = readFileSync(join(process.cwd(), "components/tools/tap-tempo.tsx"), "utf8");
        expect(source).toContain("TapTempoPage");
        expect(source).toContain("recordTap");
        expect(source).toContain('event.code !== "Space"');
        expect(source).toContain("getUserMedia");
        expect(source).toContain("URL.revokeObjectURL");
        expect(source).toContain("computeTapTempo");
        expect(source).toContain("aria-live");
        expect(source).toContain("ToolFrame");
    });
});
