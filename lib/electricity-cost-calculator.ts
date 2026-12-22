/** Running cost of an appliance from its power draw, usage time and tariff. */
import type { CalcResult } from "@/lib/finance-calc";
import { field, fmt, runCalc, type Fields } from "@/lib/calc-field-parse";

const DAYS_PER_MONTH = 365.25 / 12;

export function calculateElectricityCost(fields: Fields): CalcResult {
    return runCalc(() => {
        const powerRaw = field(fields, "power", "Power", { min: 0, exclusiveMin: true });
        const watts = fields.powerUnit === "kW" ? powerRaw * 1000 : powerRaw;
        const hours = field(fields, "hours", "Hours used per day", { min: 0, max: 24 });
        const rate = field(fields, "rate", "Price per kWh", { min: 0 });
        const quantity = field(fields, "quantity", "Number of devices", { min: 1, integer: true, optional: true }) ?? 1;
        const days = field(fields, "days", "Days", { min: 0, exclusiveMin: true, optional: true }) ?? 30;
        const kwhDay = (watts * hours * quantity) / 1000;
        const costDay = kwhDay * rate;
        return {
            ok: true,
            rows: [
                { label: `Cost for ${fmt(days, 2)} days`, value: fmt(costDay * days, 2), primary: true },
                { label: `Energy for ${fmt(days, 2)} days`, value: `${fmt(kwhDay * days, 3)} kWh` },
                { label: "Cost per day", value: fmt(costDay, 2) },
                { label: "Energy per day", value: `${fmt(kwhDay, 3)} kWh` },
                { label: "Cost per month (avg)", value: fmt(costDay * DAYS_PER_MONTH, 2) },
                { label: "Cost per year", value: fmt(costDay * 365, 2) },
                { label: "Cost per hour of use", value: fmt((watts * quantity * rate) / 1000, 4) },
            ],
            note: "kWh = watts × hours × devices ÷ 1000; cost = kWh × price per kWh. Check the appliance label for its wattage.",
        };
    });
}
