"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function AvifToJpgPage() {
    return <ImageFilterTool name="AVIF To JPG" description="Convert AVIF images to JPG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="jpeg" />;
}
