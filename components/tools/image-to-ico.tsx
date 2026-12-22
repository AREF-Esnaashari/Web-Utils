"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function ImageToIcoPage() {
    return <ImageFilterTool name="Image To ICO" description="Convert JPG, PNG or WebP images to ICO icon files." controls={CONTROLS} outputFormat="ico" icoSizes={[16,24,32,48,64,128,256]} />;
}
