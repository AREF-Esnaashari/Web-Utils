import { describe, expect, it } from "vitest";
import {
    describeDayOffset,
    formatClockDuration,
    formatWords,
    parseClock,
    parseDuration,
    shiftClock,
    sumDurations,
    timeBetween,
} from "@/lib/time-calculator";
import { timeCalculator } from "@/lib/tools/calc";

describe("Time Calculator", () => {
    it("parses unit and clock-style durations", () => {
        expect(parseDuration("1h 30m")).toBe(5400);
        expect(parseDuration("1:30")).toBe(5400);
        expect(parseDuration("1:30:15")).toBe(5415);
        expect(parseDuration("1.5h")).toBe(5400);
        expect(parseDuration("2 hours and 15 minutes")).toBe(8100);
        expect(parseDuration("1d 2h 3m 4s")).toBe(93784);
    });

    it("rejects unreadable durations", () => {
        expect(() => parseDuration("")).toThrow("Enter a duration");
        expect(() => parseDuration("90")).toThrow("Could not read");
        expect(() => parseDuration("3 weeks")).toThrow("not a time unit");
        expect(() => parseDuration("1h banana")).toThrow("Could not read");
    });

    it("adds and subtracts a list of durations", () => {
        const result = sumDurations("1h 45m\n+ 2:30:00\n\n- 20m");
        expect(result.totalSeconds).toBe(14100);
        expect(result.clock).toBe("3:55:00");
        expect(result.words).toBe("3 h 55 min");
        expect(result.decimalHours).toBe("3.9167");
        expect(result.decimalMinutes).toBe("235");
    });

    it("keeps hours past 24 and shows negative totals", () => {
        expect(formatClockDuration(93784)).toBe("26:03:04");
        expect(sumDurations("10m\n- 1h").clock).toBe("-0:50:00");
        expect(formatWords(0)).toBe("0 s");
    });

    it("reports which line is wrong", () => {
        expect(() => sumDurations("1h\nlunch")).toThrow("Line 2");
        expect(() => sumDurations("  \n ")).toThrow("at least one duration");
    });

    it("parses 24-hour and 12-hour clock times", () => {
        expect(parseClock("14:30")).toBe(52200);
        expect(parseClock("2:30 pm")).toBe(52200);
        expect(parseClock("12 am")).toBe(0);
        expect(parseClock("12:00 p.m.")).toBe(43200);
        expect(parseClock("09:05:10")).toBe(32710);
        expect(() => parseClock("25:00")).toThrow("0–23");
        expect(() => parseClock("13 pm")).toThrow("1–12");
        expect(() => parseClock("noonish")).toThrow("Could not read");
    });

    it("measures time between clock times, including overnight shifts", () => {
        expect(timeBetween("09:15", "17:40")).toMatchObject({ clock: "8:25:00", overnight: false });
        expect(timeBetween("22:00", "6:30 am")).toMatchObject({ clock: "8:30:00", overnight: true });
        expect(timeBetween("10:00", "10:00").clock).toBe("0:00:00");
    });

    it("adds or subtracts a duration from a clock time", () => {
        expect(shiftClock("09:00", "8h 30m", "add")).toMatchObject({ clock: "17:30 (5:30 PM)", dayOffset: 0 });
        expect(shiftClock("22:00", "3h", "add")).toMatchObject({ clock: "01:00 (1:00 AM)", dayOffset: 1 });
        expect(shiftClock("01:00", "2h", "subtract")).toMatchObject({ clock: "23:00 (11:00 PM)", dayOffset: -1 });
        expect(describeDayOffset(2)).toBe("2 days later");
        expect(describeDayOffset(-1)).toBe("1 day earlier");
    });

    it("exposes a text API through the calc wrapper", () => {
        expect(timeCalculator({ mode: "sum", durations: "30m\n45m" })).toBe("1:15:00 (1 h 15 min) = 1.25 h = 75 min");
        expect(timeCalculator({ mode: "between", start: "23:00", end: "01:00" })).toBe("2:00:00 (2 h), ending the next day");
        expect(timeCalculator({ mode: "add", start: "8 am", duration: "90m" })).toBe("09:30 (9:30 AM), same day");
        expect(() => timeCalculator({ mode: "multiply" })).toThrow("Mode must be");
    });
});
