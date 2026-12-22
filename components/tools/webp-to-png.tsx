"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function WebpToPngPage() {
    return <ImageFilterTool name="WebP To PNG" description="Convert WebP images to PNG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="png" />;
}
