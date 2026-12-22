"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { histogramReport } from "@/lib/image/filters";

const CONTROLS: ImageControl[] = [];

const report: NonNullable<Parameters<typeof ImageFilterTool>[0]["report"]> = (img) => histogramReport(img);

export function ImageHistogramPage() {
    return <ImageFilterTool name="Image Histogram" description="See the brightness and RGB histograms of an image and check its exposure." controls={CONTROLS} report={report} reportFile="image-histogram.txt" />;
}
