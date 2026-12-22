"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculatePermutationCombination } from "@/lib/math-calc";

const FIELDS: CalculatorField[] = [
    {
        id: "n",
        label: "n (total items)",
        defaultValue: "10"
    },
    {
        id: "r",
        label: "r (chosen)",
        defaultValue: "3"
    }
];

export function PermutationCombinationPage() {
    return <CalculatorTool name="Permutation and Combination Calculator" description="Calculate nPr, nCr and arrangements with repetition exactly, even for large n." fields={FIELDS} compute={calculatePermutationCombination} />;
}
