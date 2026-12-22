/** Trip fuel cost from distance, fuel economy and fuel price. */
import type { CalcResult } from "@/lib/finance-calc";
import { field, fmt, runCalc, type Fields } from "@/lib/calc-field-parse";

export function calculateFuelCost(fields: Fields): CalcResult {
    return runCalc(() => {
        const units = fields.units === "us" || fields.units === "uk" ? fields.units : "metric";
        const distanceUnit = units === "metric" ? "km" : "mi";
        const volumeUnit = units === "us" ? "gal" : "L";
        const oneWay = field(fields, "distance", `Distance (${distanceUnit})`, { min: 0, exclusiveMin: true });
        const economy = field(fields, "economy", units === "metric" ? "Fuel consumption" : "Fuel economy", {
            min: 0,
            exclusiveMin: true,
        });
        const price = field(fields, "price", "Fuel price", { min: 0 });
        const people = field(fields, "people", "People sharing", { min: 1, integer: true, optional: true }) ?? 1;
        const distance = fields.trip === "round" ? oneWay * 2 : oneWay;

        let fuel: number;
        if (units === "metric") fuel = (distance * economy) / 100;
        else if (units === "us") fuel = distance / economy;
        else fuel = (distance / economy) * 4.54609; // UK MPG is per imperial gallon; price is per litre
        const cost = fuel * price;
        const rows = [
            { label: "Fuel cost", value: fmt(cost, 2), primary: true },
            { label: "Fuel needed", value: `${fmt(fuel, 2)} ${volumeUnit}` },
            { label: "Total distance", value: `${fmt(distance, 1)} ${distanceUnit}` },
            { label: `Cost per ${distanceUnit}`, value: fmt(cost / distance, 3) },
        ];
        if (people > 1) rows.push({ label: `Cost per person (${people})`, value: fmt(cost / people, 2), primary: true });
        return {
            ok: true,
            rows,
            note:
                units === "metric"
                    ? "Fuel = distance × L/100 km ÷ 100."
                    : units === "us"
                      ? "Fuel = miles ÷ MPG (US gallons)."
                      : "Fuel = miles ÷ MPG (imperial gallons) × 4.546 L, priced per litre.",
        };
    });
}
