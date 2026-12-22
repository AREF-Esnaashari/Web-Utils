"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function PngToIcoPage() {
    return <ImageFilterTool name="PNG To ICO" description="Convert PNG images to Windows ICO icons with several sizes." controls={CONTROLS} outputFormat="ico" />;
}
