"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { paletteReport } from "@/lib/image/filters";

const CONTROLS: ImageControl[] = [
    {
        "id": "count",
        "label": "Colours",
        "defaultValue": "5",
        "kind": "range",
        "min": 1,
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

export function DominantColorExtractorPage() {
    return <ImageFilterTool name="Dominant Color Extractor" description="Find the main colours in an image with their share of pixels." controls={CONTROLS} report={report} reportFile="dominant-color-extractor.txt" />;
}
