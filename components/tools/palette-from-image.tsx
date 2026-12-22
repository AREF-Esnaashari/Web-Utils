"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { paletteReport } from "@/lib/image/filters";

const CONTROLS: ImageControl[] = [
    {
        "id": "count",
        "label": "Colours",
        "defaultValue": "6",
        "kind": "range",
        "min": 2,
        "max": 16
    },
    {
        "id": "format",
        "label": "Format",
        "defaultValue": "list",
        "kind": "select",
        "options": [
            {
                "value": "list",
                "label": "List"
            },
            {
                "value": "css",
                "label": "CSS variables"
            },
            {
                "value": "json",
                "label": "JSON"
            },
            {
                "value": "tailwind",
                "label": "Tailwind"
            }
        ]
    }
];

const report: NonNullable<Parameters<typeof ImageFilterTool>[0]["report"]> = (img, values) => paletteReport(img, Number(values.count), values.format);

export function PaletteFromImagePage() {
    return <ImageFilterTool name="Palette From Image" description="Generate a colour palette from a photo as CSS, JSON or Tailwind." controls={CONTROLS} report={report} reportFile="palette-from-image.txt" />;
}
