"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { optimizeSvgTool } from "@/lib/svg-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "svg",
        "label": "SVG markup",
        "type": "textarea",
        "defaultValue": ""
    },
    {
        "id": "precision",
        "label": "Decimal places",
        "type": "select",
        "defaultValue": "3",
        "options": [
            {
                "value": "1",
                "label": "1"
            },
            {
                "value": "2",
                "label": "2"
            },
            {
                "value": "3",
                "label": "3"
            },
            {
                "value": "4",
                "label": "4"
            },
            {
                "value": "5",
                "label": "5"
            }
        ]
    },
    {
        "id": "ids",
        "label": "Unused IDs",
        "type": "select",
        "defaultValue": "remove",
        "options": [
            {
                "value": "remove",
                "label": "Remove"
            },
            {
                "value": "keep",
                "label": "Keep all"
            }
        ]
    },
    {
        "id": "dimensions",
        "label": "Width and height",
        "type": "select",
        "defaultValue": "keep",
        "options": [
            {
                "value": "keep",
                "label": "Keep"
            },
            {
                "value": "remove",
                "label": "Remove (keep viewBox)"
            }
        ]
    }
];

export function SvgOptimizerPage() {
    return <FormTool name="SVG Optimizer" description="Shrink SVG files by removing editor metadata, comments and extra precision." fields={FIELDS} calculate={(fields) => optimizeSvgTool(fields)} />;
}
