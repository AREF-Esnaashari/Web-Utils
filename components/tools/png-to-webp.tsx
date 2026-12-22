"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function PngToWebpPage() {
    return <ImageFilterTool name="PNG To WebP" description="Convert PNG images to WebP in your browser. Files stay on this device." controls={CONTROLS} outputFormat="webp" />;
}
