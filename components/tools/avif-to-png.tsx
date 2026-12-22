"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function AvifToPngPage() {
    return <ImageFilterTool name="AVIF To PNG" description="Convert AVIF images to PNG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="png" />;
}
