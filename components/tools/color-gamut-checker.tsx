"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { checkColorGamut } from "@/lib/text-utilities";

const FIELDS: FormToolField[] = [
    {
        "id": "colors",
        "label": "Colours (one per line)",
        "type": "textarea",
        "defaultValue": "#ff0000\noklch(0.7 0.25 150)\ncolor(display-p3 1 0 0)"
    }
];

export function ColorGamutCheckerPage() {
    return <FormTool name="Color Gamut Checker" description="Check whether colours fit in sRGB, Display P3 and Rec. 2020." fields={FIELDS} calculate={(fields) => checkColorGamut(fields)} />;
}
