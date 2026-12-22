"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { numberToWords } from "@/lib/everyday-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "value",
        "label": "Number",
        "defaultValue": "1234.56"
    }
];

export function NumberToWordsPage() {
    return <CalculatorTool name="Number To Words" description="Spell out numbers in English words, cheque style and as ordinals." fields={FIELDS} compute={numberToWords} />;
}
