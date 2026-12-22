"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateFuelCost } from "@/lib/fuel-cost-calculator";

const FIELDS: CalculatorField[] = [
    {
        id: "units",
        label: "Units",
        defaultValue: "metric",
        kind: "select",
        options: [
            { value: "metric", label: "Kilometres, L/100 km, price per litre" },
            { value: "us", label: "Miles, US MPG, price per gallon" },
            { value: "uk", label: "Miles, UK MPG, price per litre" },
        ],
    },
    { id: "distance", label: "Distance (one way)", defaultValue: "250" },
    { id: "economy", label: "Fuel economy", defaultValue: "6.5", hint: "L/100 km for metric, miles per gallon otherwise." },
    { id: "price", label: "Fuel price", defaultValue: "1.80", hint: "Per litre, or per US gallon for US units." },
    {
        id: "trip",
        label: "Trip",
        defaultValue: "one",
        kind: "select",
        options: [
            { value: "one", label: "One way" },
            { value: "round", label: "Round trip" },
        ],
    },
    { id: "people", label: "People sharing the cost", defaultValue: "1", hint: "Optional." },
];

export function FuelCostCalculatorPage() {
    return (
        <CalculatorTool
            name="Fuel Cost Calculator"
            description="Work out fuel needed and trip cost from distance, fuel economy and price, split between passengers."
            fields={FIELDS}
            compute={calculateFuelCost}
        />
    );
}
