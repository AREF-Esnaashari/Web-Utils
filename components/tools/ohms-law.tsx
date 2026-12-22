"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateOhmsLaw } from "@/lib/ohms-law";

const PAIRS = ["VI", "VR", "IR", "PV", "PI", "PR"];
const using = (letter: string) => ({ field: "known", values: PAIRS.filter((pair) => pair.includes(letter)) });

const FIELDS: CalculatorField[] = [
    {
        id: "known",
        label: "Known values",
        defaultValue: "VR",
        kind: "select",
        options: [
            { value: "VI", label: "Voltage and current" },
            { value: "VR", label: "Voltage and resistance" },
            { value: "IR", label: "Current and resistance" },
            { value: "PV", label: "Power and voltage" },
            { value: "PI", label: "Power and current" },
            { value: "PR", label: "Power and resistance" },
        ],
    },
    { id: "V", label: "Voltage (V)", defaultValue: "12", showWhen: using("V") },
    { id: "I", label: "Current (A)", defaultValue: "0.5", showWhen: using("I") },
    { id: "R", label: "Resistance (Ω)", defaultValue: "220", showWhen: using("R") },
    { id: "P", label: "Power (W)", defaultValue: "5", showWhen: using("P") },
];

export function OhmsLawPage() {
    return (
        <CalculatorTool
            name="Ohm's Law Calculator"
            description="Enter any two of voltage, current, resistance and power to solve the other two with Ohm's law."
            fields={FIELDS}
            compute={calculateOhmsLaw}
        />
    );
}
