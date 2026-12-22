"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function PngToJpgPage() {
    return <ImageFilterTool name="PNG To JPG" description="Convert PNG images to JPG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="jpeg" />;
}
