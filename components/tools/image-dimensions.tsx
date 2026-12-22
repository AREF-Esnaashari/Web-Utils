"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { dimensionsReport } from "@/lib/image/reports";

const CONTROLS: ImageControl[] = [];

const report: NonNullable<Parameters<typeof ImageFilterTool>[0]["report"]> = (img, _values, file) => dimensionsReport(img, { name: file.name, size: file.size, type: file.type });

export function ImageDimensionsPage() {
    return <ImageFilterTool name="Image Dimensions" description="Check an image's width, height, aspect ratio, megapixels and file size." controls={CONTROLS} report={report} reportFile="image-dimensions.txt" />;
}
