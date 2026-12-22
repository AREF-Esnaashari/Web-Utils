"use client";

import { CssPreviewTool, type CssPreviewField } from "@/components/tool-kit/css-preview-tool";
import { cssKeyframes } from "@/lib/css-generators";

const FIELDS: CssPreviewField[] = [
    {
        "id": "preset",
        "label": "Animation",
        "defaultValue": "slide-up",
        "kind": "select",
        "options": [
            {
                "value": "fade-in",
                "label": "fade-in"
            },
            {
                "value": "slide-up",
                "label": "slide-up"
            },
            {
                "value": "zoom-in",
                "label": "zoom-in"
            },
            {
                "value": "bounce",
                "label": "bounce"
            },
            {
                "value": "shake",
                "label": "shake"
            },
            {
                "value": "spin",
                "label": "spin"
            },
            {
                "value": "pulse",
                "label": "pulse"
            },
            {
                "value": "wiggle",
                "label": "wiggle"
            }
        ]
    },
    {
        "id": "name",
        "label": "Animation name (optional)",
        "defaultValue": "",
        "kind": "text"
    },
    {
        "id": "duration",
        "label": "Duration (s)",
        "defaultValue": "1",
        "kind": "number",
        "min": 0.1,
        "max": 10,
        "step": 0.1
    },
    {
        "id": "delay",
        "label": "Delay (s)",
        "defaultValue": "0",
        "kind": "number",
        "min": 0,
        "max": 10,
        "step": 0.1
    },
    {
        "id": "easing",
        "label": "Easing",
        "defaultValue": "ease",
        "kind": "select",
        "options": [
            {
                "value": "ease",
                "label": "ease"
            },
            {
                "value": "linear",
                "label": "linear"
            },
            {
                "value": "ease-in",
                "label": "ease-in"
            },
            {
                "value": "ease-out",
                "label": "ease-out"
            },
            {
                "value": "ease-in-out",
                "label": "ease-in-out"
            },
            {
                "value": "spring",
                "label": "spring"
            }
        ]
    },
    {
        "id": "iterations",
        "label": "Repeat",
        "defaultValue": "infinite",
        "kind": "select",
        "options": [
            {
                "value": "infinite",
                "label": "Forever"
            },
            {
                "value": "1",
                "label": "Once"
            }
        ]
    },
    {
        "id": "direction",
        "label": "Direction",
        "defaultValue": "normal",
        "kind": "select",
        "options": [
            {
                "value": "normal",
                "label": "normal"
            },
            {
                "value": "reverse",
                "label": "reverse"
            },
            {
                "value": "alternate",
                "label": "alternate"
            }
        ]
    },
    {
        "id": "fill",
        "label": "Fill mode",
        "defaultValue": "both",
        "kind": "select",
        "options": [
            {
                "value": "both",
                "label": "both"
            },
            {
                "value": "none",
                "label": "none"
            }
        ]
    },
    {
        "id": "color",
        "label": "Box colour",
        "defaultValue": "#6366f1",
        "kind": "color"
    }
];

export function CssKeyframesGeneratorPage() {
    return <CssPreviewTool name="CSS Keyframes Generator" description="Generate CSS @keyframes animations like fade, slide, bounce and shake." fields={FIELDS} generate={cssKeyframes} filename="css-keyframes-generator.css" />;
}
