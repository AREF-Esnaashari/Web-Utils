"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "preset",
        "label": "Size",
        "defaultValue": "instagram-square",
        "kind": "select",
        "options": [
            {
                "value": "instagram-square",
                "label": "Instagram post 1080×1080"
            },
            {
                "value": "instagram-portrait",
                "label": "Instagram portrait 1080×1350"
            },
            {
                "value": "instagram-story",
                "label": "Instagram story 1080×1920"
            },
            {
                "value": "facebook-post",
                "label": "Facebook post 1200×630"
            },
            {
                "value": "facebook-cover",
                "label": "Facebook cover 1640×624"
            },
            {
                "value": "x-post",
                "label": "X post 1600×900"
            },
            {
                "value": "x-header",
                "label": "X header 1500×500"
            },
            {
                "value": "linkedin-post",
                "label": "LinkedIn post 1200×627"
            },
            {
                "value": "linkedin-banner",
                "label": "LinkedIn banner 1584×396"
            },
            {
                "value": "youtube-thumbnail",
                "label": "YouTube thumbnail 1280×720"
            },
            {
                "value": "pinterest-pin",
                "label": "Pinterest pin 1000×1500"
            },
            {
                "value": "tiktok-video",
                "label": "TikTok 1080×1920"
            }
        ]
    },
    {
        "id": "fit",
        "label": "Fit",
        "defaultValue": "crop",
        "kind": "select",
        "options": [
            {
                "value": "crop",
                "label": "Crop to fill"
            },
            {
                "value": "pad",
                "label": "Fit with background"
            }
        ]
    },
    {
        "id": "position",
        "label": "Keep",
        "defaultValue": "center",
        "kind": "select",
        "options": [
            {
                "value": "start",
                "label": "Left or top"
            },
            {
                "value": "center",
                "label": "Centre"
            },
            {
                "value": "end",
                "label": "Right or bottom"
            }
        ]
    },
    {
        "id": "background",
        "label": "Background colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    }
];

export function SocialImageResizerPage() {
    return <ImageFilterTool name="Social Image Resizer" description="Resize images to exact Instagram, Facebook, X, LinkedIn, YouTube and Pinterest sizes." controls={CONTROLS} filter="social" />;
}
