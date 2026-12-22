"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "style",
        "label": "Window style",
        "defaultValue": "windows",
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

export function WindowsWindowFramePage() {
    return <ImageFilterTool name="Windows Window Frame" description="Wrap screenshots in a Windows-style window with minimise, maximise and close buttons." controls={CONTROLS} filter="window" defaultFormat="png" />;
}
