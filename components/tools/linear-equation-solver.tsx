"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { linearEquation } from "@/lib/math-solvers";

const FIELDS: CalculatorField[] = [
    {
        "id": "equation",
        "label": "Equation",
        "defaultValue": "3x + 5 = 2x - 7"
    }
];

export function LinearEquationSolverPage() {
    return <CalculatorTool name="Linear Equation Solver" description="Solve linear equations in one variable, like 3x + 5 = 20." fields={FIELDS} compute={linearEquation} />;
}
