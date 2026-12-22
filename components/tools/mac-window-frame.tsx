"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "style",
        "label": "Window style",
        "defaultValue": "mac",
        "kind": "select",
        "options": [
            {
                "value": "mac",
                "label": "macOS"
            },
            {
                "value": "windows",
                "label": "Windows"
            },
            {
                "value": "browser",
                "label": "Browser"
            }
        ]
    },
    {
        "id": "dark",
        "label": "Dark title bar",
        "defaultValue": "false",
        "kind": "checkbox"
    },
    {
        "id": "margin",
        "label": "Margin (%)",
        "defaultValue": "6",
        "kind": "range",
        "min": 0,
        "max": 20
    },
    {
        "id": "transparent",
        "label": "Transparent background",
        "defaultValue": "true",
        "kind": "checkbox"
    },
    {
        "id": "background",
        "label": "Background colour",
        "defaultValue": "#e5e7eb",
        "kind": "color"
    }
];

export function MacWindowFramePage() {
    return <ImageFilterTool name="Mac Window Frame" description="Wrap screenshots in a macOS-style window with traffic-light buttons." controls={CONTROLS} filter="window" defaultFormat="png" />;
}
