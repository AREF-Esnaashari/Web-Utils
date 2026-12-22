"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { transformPath } from "@/lib/svg-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "d",
        "label": "Path data (d)",
        "type": "textarea",
        "defaultValue": "M10 10 h80 v80 h-80 Z"
    },
    {
        "id": "scale",
        "label": "Scale",
        "defaultValue": "1",
        "type": "number"
    },
    {
        "id": "translateX",
        "label": "Move X",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "translateY",
        "label": "Move Y",
        "defaultValue": "0",
        "type": "number"
    },
    {
        "id": "precision",
        "label": "Decimal places",
        "defaultValue": "2",
        "type": "number"
    }
];

export function SvgPathEditorPage() {
    return <FormTool name="SVG Path Editor" description="Scale, move and round SVG path data and get its bounds." fields={FIELDS} calculate={(fields) => transformPath(fields)} />;
}
