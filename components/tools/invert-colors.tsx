"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function InvertColorsPage() {
    return <ImageFilterTool name="Invert Colors" description="Invert the colours of an image to make a negative." controls={CONTROLS} filter="invert" />;
}
