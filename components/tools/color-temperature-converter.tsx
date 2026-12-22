"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { colorTemperature } from "@/lib/design-calc";

const FIELDS: CalculatorField[] = [
    {
        "id": "kelvin",
        "label": "Temperature (K)",
        "defaultValue": "6500"
    }
];

export function ColorTemperatureConverterPage() {
    return <CalculatorTool name="Color Temperature Converter" description="Convert a colour temperature in kelvin to an RGB and HEX colour." fields={FIELDS} compute={colorTemperature} />;
}
