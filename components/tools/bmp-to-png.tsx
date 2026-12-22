"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function BmpToPngPage() {
    return <ImageFilterTool name="BMP To PNG" description="Convert BMP images to PNG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="png" />;
}
