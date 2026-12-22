"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function CircleCropPage() {
    return <ImageFilterTool name="Circle Crop" description="Crop an image into a circle with a transparent background." controls={CONTROLS} filter="circle" defaultFormat="png" />;
}
