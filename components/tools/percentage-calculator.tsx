"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculatePercentage } from "@/lib/percentage-calculator";

const when = (...values: string[]) => ({ field: "mode", values });

const FIELDS: CalculatorField[] = [
    {
        id: "mode",
        label: "Calculation",
        defaultValue: "of",
        kind: "select",
        options: [
            { value: "of", label: "What is X% of Y?" },
            { value: "what", label: "X is what % of Y?" },
            { value: "change", label: "Percentage change from X to Y" },
            { value: "increase", label: "Increase a value by X%" },
            { value: "decrease", label: "Decrease a value by X%" },
            { value: "difference", label: "Percentage difference between two values" },
        ],
    },
    { id: "ofPercent", label: "Percentage (%)", defaultValue: "15", showWhen: when("of") },
    { id: "ofValue", label: "Of value", defaultValue: "200", showWhen: when("of") },
    { id: "whatPart", label: "Part", defaultValue: "30", showWhen: when("what") },
    { id: "whatWhole", label: "Whole", defaultValue: "120", showWhen: when("what") },
    { id: "changeFrom", label: "Original value", defaultValue: "80", showWhen: when("change") },
    { id: "changeTo", label: "New value", defaultValue: "100", showWhen: when("change") },
    { id: "adjValue", label: "Value", defaultValue: "250", showWhen: when("increase", "decrease") },
    { id: "adjPercent", label: "Percentage (%)", defaultValue: "20", showWhen: when("increase", "decrease") },
    { id: "diffA", label: "First value", defaultValue: "40", showWhen: when("difference") },
    { id: "diffB", label: "Second value", defaultValue: "60", showWhen: when("difference") },
];

export function PercentageCalculatorPage() {
    return (
        <CalculatorTool
            name="Percentage Calculator"
            description="Find X% of a number, what percent one number is of another, percentage change, increase, decrease and difference."
            fields={FIELDS}
            compute={calculatePercentage}
        />
    );
}
