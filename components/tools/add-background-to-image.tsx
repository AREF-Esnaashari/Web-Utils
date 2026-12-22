"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [
    {
        "id": "color",
        "label": "Background colour",
        "defaultValue": "#ffffff",
        "kind": "color"
    }
];

export function AddBackgroundToImagePage() {
    return <ImageFilterTool name="Add Background To Image" description="Fill transparent areas of a PNG with a solid colour." controls={CONTROLS} filter="background" />;
}
