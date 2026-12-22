"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function JpgToWebpPage() {
    return <ImageFilterTool name="JPG To WebP" description="Convert JPG images to WebP in your browser. Files stay on this device." controls={CONTROLS} outputFormat="webp" />;
}
