"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function ImageConverterPage() {
    return <ImageFilterTool name="Image Converter" description="Convert images between PNG, JPG and WebP in your browser." controls={CONTROLS} defaultFormat="webp" />;
}
