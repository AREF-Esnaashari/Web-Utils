"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateSignificantFigures } from "@/lib/significant-figures";

const FIELDS: CalculatorField[] = [
    { id: "value", label: "Number", defaultValue: "0.004050", hint: "Type it exactly as written; zeros matter." },
    { id: "roundTo", label: "Round to significant figures", defaultValue: "2", hint: "Optional." },
];

export function SignificantFiguresPage() {
    return (
        <CalculatorTool
            name="Significant Figures Calculator"
            description="Count the significant figures in a number and round it to any number of significant figures."
            fields={FIELDS}
            compute={calculateSignificantFigures}
        />
    );
}
