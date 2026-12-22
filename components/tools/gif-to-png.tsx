"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function GifToPngPage() {
    return <ImageFilterTool name="GIF To PNG" description="Convert GIF images to PNG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="png" />;
}
