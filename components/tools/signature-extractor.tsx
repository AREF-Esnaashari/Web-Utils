"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "threshold",
        "label": "Paper threshold (%)",
        "defaultValue": "60",
        "kind": "range",
        "min": 20,
        "max": 95
    },
    {
        "id": "recolor",
        "label": "Change ink colour",
        "defaultValue": "false",
        "kind": "checkbox"
    },
    {
        "id": "color",
        "label": "Ink colour",
        "defaultValue": "#1e3a8a",
        "kind": "color"
    },
    {
        "id": "crop",
        "label": "Crop to signature",
        "defaultValue": "true",
        "kind": "checkbox"
    }
];

export function SignatureExtractorPage() {
    return <ImageFilterTool name="Signature Extractor" description="Turn a photo of a signature into a clean transparent PNG." controls={CONTROLS} filter="signature" defaultFormat="png" />;
}
