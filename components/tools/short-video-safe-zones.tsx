"use client";

import { CalculatorTool, type CalculatorField } from "@/components/tool-kit/calculator-tool";
import { shortVideoSafeZones } from "@/lib/business-docs";

const FIELDS: CalculatorField[] = [
    {
        "id": "platform",
        "label": "Platform",
        "defaultValue": "tiktok",
        "kind": "select",
        "options": [
            {
                "value": "tiktok",
                "label": "TikTok"
            },
            {
                "value": "reels",
                "label": "Instagram Reels"
            },
            {
                "value": "shorts",
                "label": "YouTube Shorts"
            },
            {
                "value": "snapchat",
                "label": "Snapchat Spotlight"
            },
            {
                "value": "facebook",
                "label": "Facebook Reels"
            }
        ]
    },
    {
        "id": "width",
        "label": "Frame width (px)",
        "defaultValue": "1080"
    },
    {
        "id": "height",
        "label": "Frame height (px)",
        "defaultValue": "1920"
    }
];

export function ShortVideoSafeZonesPage() {
    return <CalculatorTool name="Short Video Safe Zones" description="Find the safe area for text and faces in TikTok, Reels and Shorts videos." fields={FIELDS} compute={shortVideoSafeZones} />;
}
