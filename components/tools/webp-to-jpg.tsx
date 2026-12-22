"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function WebpToJpgPage() {
    return <ImageFilterTool name="WebP To JPG" description="Convert WebP images to JPG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="jpeg" />;
}
