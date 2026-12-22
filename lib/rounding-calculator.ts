/** Round a number to decimal places, a place value or any multiple, with exact decimal arithmetic. */
import type { CalcResult } from "@/lib/finance-calc";
import {
    parseDecimal,
    roundToMultiple,
    ROUNDING_MODES,
    subtract,
    toPlain,
    type Decimal,
    type RoundingMode,
} from "@/lib/decimal-string";

type Fields = Record<string, string>;

const PLACE_VALUES: Record<string, number> = {
    thousands: 3,
    hundreds: 2,
    tens: 1,
    ones: 0,
};

function readDecimal(raw: string | undefined, label: string): Decimal {
    const parsed = parseDecimal(raw);
    if (!parsed) throw new Error(`Enter a value for ${label}.`);
    return parsed;
}

export function roundingStep(fields: Fields): Decimal {
    const target = fields.target ?? "places";
    if (target === "multiple") {
        const step = readDecimal(fields.multiple, "the multiple");
        if (step.coef <= BigInt(0)) throw new Error("The multiple must be greater than 0, for example 5 or 0.25.");
        return step;
    }
    if (target in PLACE_VALUES) return { coef: BigInt(1), scale: PLACE_VALUES[target] };
    const raw = (fields.places ?? "").trim();
    const places = raw === "" ? NaN : Number(raw);
    if (!Number.isInteger(places) || places < 0 || places > 100) {
        throw new Error("Decimal places must be a whole number from 0 to 100.");
    }
    return { coef: BigInt(1), scale: -places };
}

export function calculateRounding(fields: Fields): CalcResult {
    try {
        const x = readDecimal(fields.value, "the number");
        const step = roundingStep(fields);
        const mode = (ROUNDING_MODES.some((m) => m.value === fields.mode) ? fields.mode : "halfUp") as RoundingMode;
        const result = roundToMultiple(x, step, mode);
        const diff = subtract(result, x);
        const others = ROUNDING_MODES.filter((m) => m.value !== mode).map((m) => ({
            label: m.label,
            value: toPlain(roundToMultiple(x, step, m.value)),
        }));
        return {
            ok: true,
            rows: [
                { label: "Rounded value", value: toPlain(result), primary: true },
                { label: "Rounding difference", value: `${diff.coef > BigInt(0) ? "+" : ""}${toPlain(diff)}` },
                ...others,
            ],
            note: "Calculated with exact decimal arithmetic, so values like 1.005 round correctly.",
        };
    } catch (error) {
        return { ok: false, error: error instanceof Error ? error.message : String(error) };
    }
}
