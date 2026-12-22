"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function ImageCompressorPage() {
    return <ImageFilterTool name="Image Compressor" description="Compress JPG, PNG and WebP images by re-encoding them with a lower quality." controls={CONTROLS} defaultFormat="webp" />;
}
