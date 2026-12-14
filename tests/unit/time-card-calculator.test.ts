import { describe, expect, it } from "vitest";
import {
    calculateTimeCard,
    calculateTimeCardFromFields,
    formatTimeCardSummary,
    parseClockTime,
    parseTimeCardEntries,
} from "@/lib/time-card-calculator";
import { timeCardCalculator } from "@/lib/tools/calc";
import { runCatalogTool } from "@/lib/catalog-ops";
import { catalogSpec } from "@/lib/catalog-kind";
import { catalogMetadata, isAdsInventoryPath, isCatalogPath, isThinCatalogPath } from "@/lib/catalog";
import { IMPLEMENTED_CATALOG_SLUGS, TOOLS } from "@/lib/constants/tools";

describe("parseClockTime", () => {
    it("parses H:MM, HH:MM and HH:MM:SS", () => {
        expect(parseClockTime("9:00")).toBe(540);
        expect(parseClockTime("09:00")).toBe(540);
        expect(parseClockTime("17:30:30")).toBe(1050.5);
        expect(parseClockTime("00:00")).toBe(0);
        expect(parseClockTime("23:59")).toBe(1439);
    });

    it("rejects malformed and out-of-range times", () => {
        expect(() => parseClockTime("9")).toThrow(/not a valid time/);
        expect(() => parseClockTime("24:00")).toThrow(/out of range/);
        expect(() => parseClockTime("09:60")).toThrow(/out of range/);
        expect(() => parseClockTime("09:00:60")).toThrow(/out of range/);
        expect(() => parseClockTime("noon")).toThrow(/not a valid time/);
        expect(() => parseClockTime("")).toThrow(/not a valid time/);
    });
});

describe("parseTimeCardEntries", () => {
    it("parses space, comma and range forms, ignoring blanks and comments", () => {
        const entries = parseTimeCardEntries(
            [
                "# week 1",
                "",
                "2026-01-05 09:00 17:00 30",
                "2026-01-06,09:00,17:00,15",
                "2026-01-07 09:00-17:00",
                "2026-01-08 22:00-06:00 45",
            ].join("\n"),
        );
        expect(entries).toEqual([
            { date: "2026-01-05", clockIn: "09:00", clockOut: "17:00", breakMinutes: 30 },
            { date: "2026-01-06", clockIn: "09:00", clockOut: "17:00", breakMinutes: 15 },
            { date: "2026-01-07", clockIn: "09:00", clockOut: "17:00", breakMinutes: 0 },
            { date: "2026-01-08", clockIn: "22:00", clockOut: "06:00", breakMinutes: 45 },
        ]);
    });

    it("rejects empty text and malformed lines with a line number", () => {
        expect(() => parseTimeCardEntries("")).toThrow(/at least one shift/);
        expect(() => parseTimeCardEntries("# only a comment\n")).toThrow(/at least one shift/);
        expect(() => parseTimeCardEntries("2026-01-05 09:00")).toThrow(/Line 1: expected/);
        expect(() => parseTimeCardEntries("2026-01-05 09:00 17:00 30 extra")).toThrow(/Line 1: expected/);
        expect(() => parseTimeCardEntries("2026-01-05 09:00 17:00 half")).toThrow(/break minutes/);
        expect(() => parseTimeCardEntries("2026-01-05 09:00 17:00 -5")).toThrow(/break minutes/);
        expect(() => parseTimeCardEntries("2026-01-05 09:00 17:00 1.5")).toThrow(/break minutes/);
    });
});

describe("calculateTimeCard", () => {
    it("totals a plain shift with an unpaid break", () => {
        const summary = calculateTimeCard([{ date: "2026-01-05", clockIn: "09:00", clockOut: "17:00", breakMinutes: 30 }]);
        expect(summary.days).toHaveLength(1);
        expect(summary.days[0]).toMatchObject({ grossMinutes: 480, breakMinutes: 30, netMinutes: 450, regularMinutes: 450, dailyOvertimeMinutes: 0 });
        expect(summary.totalNetMinutes).toBe(450);
        expect(summary.pay).toMatchObject({ hourlyRate: 0, regularPay: 0, overtimePay: 0, grossPay: 0 });
    });

    it("splits daily overtime after 8 hours and sums split shifts on one date", () => {
        const summary = calculateTimeCard([
            { date: "2026-01-05", clockIn: "09:00", clockOut: "12:00" },
            { date: "2026-01-05", clockIn: "12:30", clockOut: "19:30" },
        ]);
        expect(summary.days[0].netMinutes).toBe(600);
        expect(summary.days[0].regularMinutes).toBe(480);
        expect(summary.days[0].dailyOvertimeMinutes).toBe(120);
        expect(summary.days[0].shiftCount).toBe(2);
    });

    it("treats an earlier clock-out as an overnight shift", () => {
        const summary = calculateTimeCard([{ date: "2026-01-05", clockIn: "22:00", clockOut: "06:00", breakMinutes: 60 }]);
        expect(summary.days[0].grossMinutes).toBe(480);
        expect(summary.days[0].netMinutes).toBe(420);
    });

    it("sorts days by date regardless of entry order", () => {
        const summary = calculateTimeCard([
            { date: "2026-01-07", clockIn: "09:00", clockOut: "17:00" },
            { date: "2026-01-05", clockIn: "09:00", clockOut: "17:00" },
        ]);
        expect(summary.days.map((day) => day.date)).toEqual(["2026-01-05", "2026-01-07"]);
    });

    it("moves regular hours over the weekly threshold into weekly overtime without double counting daily OT", () => {
        const weekday = (date: string) => ({ date, clockIn: "09:00", clockOut: "18:00", breakMinutes: 30 }); // 8.5h net, 0.5h daily OT
        const summary = calculateTimeCard(
            ["2026-01-05", "2026-01-06", "2026-01-07", "2026-01-08", "2026-01-09", "2026-01-10"].map(weekday),
        );
        // 6 x 510 net = 3060; daily OT 6 x 30 = 180; regular before weekly = 2880 (48h); weekly OT = 480; final regular = 2400.
        expect(summary.totalNetMinutes).toBe(3060);
        expect(summary.dailyOvertimeMinutes).toBe(180);
        expect(summary.weeklyOvertimeMinutes).toBe(480);
        expect(summary.overtimeMinutes).toBe(660);
        expect(summary.regularMinutes).toBe(2400);
        expect(summary.regularMinutes + summary.overtimeMinutes).toBe(summary.totalNetMinutes);
    });

    it("prices regular and overtime pay, and respects custom thresholds and multiplier", () => {
        const summary = calculateTimeCard(
            [{ date: "2026-01-05", clockIn: "09:00", clockOut: "19:00", breakMinutes: 60 }],
            { hourlyRate: 20, dailyOvertimeAfterHours: 8, weeklyOvertimeAfterHours: 40, overtimeMultiplier: 1.5 },
        );
        expect(summary.totalNetMinutes).toBe(540);
        expect(summary.pay).toEqual({ hourlyRate: 20, regularPay: 160, overtimePay: 30, grossPay: 190 });
    });

    it("rounds each shift gross duration when rounding is set", () => {
        const summary = calculateTimeCard(
            [{ date: "2026-01-05", clockIn: "09:02", clockOut: "17:04" }],
            { roundingMinutes: 15 },
        );
        // 482 minutes -> 480 after rounding to the nearest 15.
        expect(summary.days[0].grossMinutes).toBe(480);
        expect(summary.totalNetMinutes).toBe(480);
    });

    it("rejects invalid shifts and options", () => {
        const one = [{ date: "2026-01-05", clockIn: "09:00", clockOut: "17:00" }];
        expect(() => calculateTimeCard([])).toThrow(/at least one shift/);
        expect(() => calculateTimeCard([{ date: "2026-02-30", clockIn: "09:00", clockOut: "17:00" }])).toThrow(/not a real calendar date/);
        expect(() => calculateTimeCard([{ date: "05/01/2026", clockIn: "09:00", clockOut: "17:00" }])).toThrow(/YYYY-MM-DD/);
        expect(() => calculateTimeCard([{ date: "2026-01-05", clockIn: "09:00", clockOut: "09:00" }])).toThrow(/same/);
        expect(() => calculateTimeCard([{ date: "2026-01-05", clockIn: "09:00", clockOut: "10:00", breakMinutes: 60 }])).toThrow(/not less than/);
        expect(() => calculateTimeCard([{ date: "2026-01-05", clockIn: "09:00", clockOut: "10:00", breakMinutes: 61 }])).toThrow(/not less than/);
        expect(() => calculateTimeCard([{ date: "2026-01-05", clockIn: "09:00", clockOut: "10:00", breakMinutes: -1 }])).toThrow(/whole number/);
        expect(() => calculateTimeCard([{ date: "2026-01-05", clockIn: "09:00", clockOut: "10:00", breakMinutes: 10.5 }])).toThrow(/whole number/);
        expect(() => calculateTimeCard(one, { hourlyRate: -1 })).toThrow(/Hourly rate/);
        expect(() => calculateTimeCard(one, { hourlyRate: Number.NaN })).toThrow(/Hourly rate/);
        expect(() => calculateTimeCard(one, { dailyOvertimeAfterHours: 0 })).toThrow(/Daily overtime threshold/);
        expect(() => calculateTimeCard(one, { dailyOvertimeAfterHours: 25 })).toThrow(/Daily overtime threshold/);
        expect(() => calculateTimeCard(one, { weeklyOvertimeAfterHours: 169 })).toThrow(/Weekly overtime threshold/);
        expect(() => calculateTimeCard(one, { overtimeMultiplier: 0.5 })).toThrow(/Overtime multiplier/);
        expect(() => calculateTimeCard(one, { roundingMinutes: 1.5 })).toThrow(/Rounding/);
        expect(() => calculateTimeCard(one, { roundingMinutes: 61 })).toThrow(/Rounding/);
        expect(() => calculateTimeCard([{ date: "2026-01-05", clockIn: "09:02", clockOut: "17:04", breakMinutes: 500 }], { roundingMinutes: 15 })).toThrow(/not less than/);
    });

    it("rejects a shift that rounds to zero", () => {
        expect(() => calculateTimeCard([{ date: "2026-01-05", clockIn: "09:00", clockOut: "09:02" }], { roundingMinutes: 15 })).toThrow(/rounds to zero/);
    });

    it("handles boundary shifts: midnight starts, one minute, and a 24h-capped overnight span under a day", () => {
        const summary = calculateTimeCard([
            { date: "2026-01-05", clockIn: "00:00", clockOut: "00:01" },
            { date: "2026-01-06", clockIn: "00:01", clockOut: "00:00" },
        ]);
        expect(summary.days[0].netMinutes).toBe(1);
        expect(summary.days[1].grossMinutes).toBe(1439);
    });
});

describe("field and catalog adapters", () => {
    const fields = {
        entries: "2026-01-05 09:00 17:00 30\n2026-01-06 09:00 19:00 30",
        hourlyRate: "20",
    };

    it("formats a readable summary from form fields", () => {
        const text = calculateTimeCardFromFields(fields);
        expect(text).toContain("2026-01-05");
        expect(text).toContain("Totals:");
        expect(formatTimeCardSummary(calculateTimeCard(parseTimeCardEntries(fields.entries), { hourlyRate: 20 }))).toBe(text);
        // Day 1: 7.5h regular. Day 2: 9.5h net, 1.5h daily OT. Pay: 15.5h x $20 + 1.5h x $30 = $355.
        expect(text).toMatch(/gross \$355\.00/);
    });

    it("is wired through the calc helper and the catalog runner", async () => {
        expect(timeCardCalculator(fields)).toMatch(/gross \$355\.00/);
        const result = await runCatalogTool("time-card-calculator", { files: [], text: "", fields });
        expect(result.text).toMatch(/gross \$355\.00/);
        expect(catalogSpec("time-card-calculator").fields?.map((field) => field.id)).toContain("entries");
    });

    it("rejects generic numeric placeholders instead of silently adding them", () => {
        expect(() => timeCardCalculator({ a: "100", b: "10", c: "1" })).toThrow(/YYYY-MM-DD|expected/);
        expect(() => calculateTimeCardFromFields({})).toThrow(/at least one shift/);
        expect(() => calculateTimeCardFromFields({ entries: fields.entries, hourlyRate: "abc" })).toThrow(/Hourly rate/);
    });
});

describe("registration", () => {
    it("is an available, indexable dedicated catalog tool", () => {
        expect(IMPLEMENTED_CATALOG_SLUGS.has("time-card-calculator")).toBe(true);
        expect(TOOLS.find((tool) => tool.href === "/time-card-calculator")?.status).toBe("Available");
        expect(isCatalogPath("/time-card-calculator")).toBe(true);
        expect(isThinCatalogPath("/time-card-calculator")).toBe(false);
        expect(isAdsInventoryPath("/time-card-calculator")).toBe(true);
        expect(catalogMetadata("time-card-calculator").robots).toMatchObject({ index: true, follow: true });
    });
});
