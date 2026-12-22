"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { calculateIdealWeight } from "@/lib/ideal-weight";

const metric = { field: "units", values: ["metric"] };
const imperial = { field: "units", values: ["imperial"] };

const FIELDS: CalculatorField[] = [
    { id: "units", label: "Units", defaultValue: "metric", kind: "select", options: [{ value: "metric", label: "Metric (cm, kg)" }, { value: "imperial", label: "Imperial (ft, in, lb)" }] },
    { id: "sex", label: "Sex", defaultValue: "male", kind: "select", options: [{ value: "male", label: "Male" }, { value: "female", label: "Female" }] },
    { id: "cm", label: "Height (cm)", defaultValue: "175", showWhen: metric },
    { id: "feet", label: "Height (feet)", defaultValue: "5", showWhen: imperial },
    { id: "inches", label: "Height (inches)", defaultValue: "9", showWhen: imperial },
];

export function IdealWeightCalculatorPage() {
    return <CalculatorTool name="Ideal Weight Calculator" description="Estimate ideal body weight from height with the Devine, Robinson, Miller and Hamwi formulas, plus the healthy BMI range." fields={FIELDS} compute={calculateIdealWeight} />;
}
