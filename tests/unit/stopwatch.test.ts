import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import { runCatalogTool } from "@/lib/catalog-ops";
import { formatElapsed, Stopwatch, runStopwatchAction } from "@/lib/stopwatch";
import { stopwatch } from "@/lib/tools/calc";

let nowMs = 10_000;

beforeEach(() => {
    nowMs = 10_000;
    vi.spyOn(performance, "now").mockImplementation(() => nowMs);
    stopwatch({ action: "reset" });
});

afterAll(() => {
    vi.restoreAllMocks();
});

describe("stopwatch function", () => {
    it("starts the stopwatch", () => {
        const result1 = stopwatch({ action: "start" });
        const result2 = stopwatch({ action: "start" });

        expect(result1).toBe("Stopwatch started");
        expect(result2).toBe("Stopwatch is already running");
    });

    it("stops the stopwatch and returns elapsed time", () => {
        expect(stopwatch({ action: "start" })).toBe("Stopwatch started");

        nowMs = 11_250;
        const result = stopwatch({ action: "stop" });

        expect(result).toBe("Stopped after 1.25s");
    });

    it("returns an error when stopping an already stopped stopwatch", () => {
        const result = stopwatch({ action: "stop" });
        expect(result).toBe("Stopwatch is already stopped");
    });

    it("returns an error when stopping twice", () => {
        stopwatch({ action: "start" });
        nowMs = 10_100;
        expect(stopwatch({ action: "stop" })).toBe("Stopped after 0.10s");
        expect(stopwatch({ action: "stop" })).toBe("Stopwatch is already stopped");
    });

    it("resets the stopwatch", () => {
        stopwatch({ action: "start" });
        nowMs = 12_000;
        stopwatch({ action: "stop" });

        expect(stopwatch({ action: "reset" })).toBe("Stopwatch reset");
        expect(stopwatch({ action: "stop" })).toBe("Stopwatch is already stopped");
    });

    it("handles invalid action", () => {
        const result = stopwatch({ action: "invalid" });
        expect(result).toBe("Enter a valid action: start, stop, or reset");
    });

    it("handles missing action", () => {
        const result = stopwatch({} as Record<string, string>);
        expect(result).toBe("Enter an action: start, stop, or reset");
    });

    it("preserves elapsed time across stop and start", () => {
        nowMs = 10_000;
        stopwatch({ action: "start" });
        nowMs = 10_010;
        stopwatch({ action: "stop" });
        nowMs = 10_020;
        stopwatch({ action: "start" });
        nowMs = 10_040;
        const result = stopwatch({ action: "stop" });

        expect(result).toBe("Stopped after 0.03s");
    });
});

describe("Stopwatch class", () => {
    it("tracks running state, elapsed time and laps", () => {
        const watch = new Stopwatch();
        expect(watch.isRunning()).toBe(false);
        expect(watch.getElapsed()).toBe(0);
        expect(watch.getFormatted()).toBe("00:00:00.000");

        watch.start();
        expect(watch.isRunning()).toBe(true);

        nowMs = 11_500;
        expect(watch.lap()).toBe(1_500);
        nowMs = 12_250;
        expect(watch.getLaps()).toEqual([1_500]);
        expect(watch.getFormatted()).toBe("00:00:02.250");

        expect(watch.stop()).toBe(2_250);
        expect(watch.isRunning()).toBe(false);
        expect(watch.getElapsed()).toBe(2_250);

        watch.reset();
        expect(watch.getElapsed()).toBe(0);
        expect(watch.getLaps()).toEqual([]);
    });

    it("formats elapsed milliseconds as HH:MM:SS.mmm", () => {
        expect(formatElapsed(0)).toBe("00:00:00.000");
        expect(formatElapsed(3_661_500)).toBe("01:01:01.500");
        expect(formatElapsed(90_061_001)).toBe("25:01:01.001");
    });

    it("supports the action API against an explicit instance", () => {
        const watch = new Stopwatch();
        expect(runStopwatchAction({ action: "start" }, watch)).toBe("Stopwatch started");
        nowMs = 10_500;
        expect(runStopwatchAction({ action: "stop" }, watch)).toBe("Stopped after 0.50s");
    });
});

describe("stopwatch catalog tool", () => {
    it("runs through runCatalogTool with an action field", async () => {
        const started = await runCatalogTool("stopwatch", {
            files: [],
            text: "",
            fields: { action: "start" },
        });
        expect(started.text).toBe("Stopwatch started");

        nowMs = 10_250;
        const stopped = await runCatalogTool("stopwatch", {
            files: [],
            text: "",
            fields: { action: "stop" },
        });
        expect(stopped.text).toBe("Stopped after 0.25s");
    });
});
