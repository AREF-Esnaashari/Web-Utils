"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "preset",
        "label": "Size",
        "defaultValue": "linkedin-post",
        "kind": "select",
        "options": [
            {
                "value": "linkedin-post",
                "label": "LinkedIn Post Image (default)"
            },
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
                "value": "open-graph",
                "label": "Open Graph 1200×630"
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
                "value": "linkedin-banner",
                "label": "LinkedIn banner 1584×396"
            },
            {
                "value": "youtube-thumbnail",
                "label": "YouTube thumbnail 1280×720"
            },
            {
                "value": "youtube-banner",
                "label": "YouTube banner 2560×1440"
            },
            {
                "value": "pinterest-pin",
                "label": "Pinterest pin 1000×1500"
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

export function LinkedinPostImagePage() {
    return <ImageFilterTool name="LinkedIn Post Image" description="Resize images to LinkedIn's 1200×627 link and post size." controls={CONTROLS} filter="social" />;
}
