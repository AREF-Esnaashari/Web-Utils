"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateElectricityCost } from "@/lib/electricity-cost-calculator";

const FIELDS: CalculatorField[] = [
    { id: "power", label: "Power rating", defaultValue: "1500" },
    {
        id: "powerUnit",
        label: "Power unit",
        defaultValue: "W",
        kind: "select",
        options: [
            { value: "W", label: "Watts (W)" },
            { value: "kW", label: "Kilowatts (kW)" },
        ],
    },
    { id: "hours", label: "Hours used per day", defaultValue: "3" },
    { id: "rate", label: "Price per kWh", defaultValue: "0.15", hint: "From your electricity bill, in your currency." },
    { id: "quantity", label: "Number of devices", defaultValue: "1", hint: "Optional." },
    { id: "days", label: "Days", defaultValue: "30", hint: "Billing period. Optional, defaults to 30." },
];

export function ElectricityCostCalculatorPage() {
    return (
        <CalculatorTool
            name="Electricity Cost Calculator"
            description="Estimate energy use and running cost of an appliance per day, month and year from its wattage and your tariff."
            fields={FIELDS}
            compute={calculateElectricityCost}
        />
    );
}
