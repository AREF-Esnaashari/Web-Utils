"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { generateRandomColors } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "count",
        "label": "How many",
        "type": "number",
        "defaultValue": "8"
    },
    {
        "id": "format",
        "label": "Format",
        "type": "select",
        "defaultValue": "hex",
        "options": [
            {
                "value": "hex",
                "label": "HEX"
            },
            {
                "value": "rgb",
                "label": "RGB"
            },
            {
                "value": "hsl",
                "label": "HSL"
            }
        ]
    }
];

export function RandomColorGeneratorPage() {
    return <FormTool name="Random Color Generator" description="Generate random colours as HEX, RGB or HSL." fields={FIELDS} calculate={(fields) => generateRandomColors(fields)} />;
}
