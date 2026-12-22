"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function GifToJpgPage() {
    return <ImageFilterTool name="GIF To JPG" description="Convert GIF images to JPG in your browser. Files stay on this device." controls={CONTROLS} outputFormat="jpeg" />;
}
