"use client";

import { TwoInputTool, type TwoInputOption } from "@/components/tool-kit/two-input-tool";
import { matrixCalc } from "@/lib/extra-tools";

const OPTIONS: TwoInputOption[] = [
    {
        "id": "op",
        "label": "Operation",
        "kind": "select",
        "defaultValue": "multiply",
        "options": [
            {
                "value": "multiply",
                "label": "A × B"
            },
            {
                "value": "add",
                "label": "A + B"
            },
            {
                "value": "subtract",
                "label": "A − B"
            },
            {
                "value": "determinant",
                "label": "det(A)"
            },
            {
                "value": "inverse",
                "label": "A⁻¹"
            },
            {
                "value": "transpose",
                "label": "Aᵀ"
            },
            {
                "value": "scalar",
                "label": "k × A"
            }
        ]
    },
    {
        "id": "scalar",
        "label": "k (for k × A)",
        "kind": "text",
        "defaultValue": "2"
    }
];

export function MatrixCalculatorPage() {
    return (
        <TwoInputTool
            name="Matrix Calculator"
            description="Add, subtract, multiply, transpose and invert matrices and find determinants."
            labels={["Matrix A (one row per line)","Matrix B (for +, − and ×)"]}
            placeholders={["1 2\n3 4","5 6\n7 8"]}
            options={OPTIONS}
            compute={matrixCalc}
            filename="matrix-calculator.txt"
        />
    );
}
