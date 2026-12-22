"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function JpgToPngPage() {
    return <ImageFilterTool name="JPG To PNG" description="Convert JPG images to PNG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="png" />;
}
