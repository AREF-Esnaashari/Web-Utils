"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateQuadratic } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "a",
        label: "a",
        defaultValue: "1"
    },
    {
        id: "b",
        label: "b",
        defaultValue: "-3"
    },
    {
        id: "c",
        label: "c",
        defaultValue: "2"
    }
];

export function QuadraticEquationSolverPage() {
    return <CalculatorTool name="Quadratic Equation Solver" description="Solve ax² + bx + c = 0 for real or complex roots, with the discriminant and vertex." fields={FIELDS} compute={calculateQuadratic} />;
}
