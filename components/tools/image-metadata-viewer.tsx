"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { metadataReport } from "@/lib/image/exif";

const CONTROLS: ImageControl[] = [];

const report: NonNullable<Parameters<typeof ImageFilterTool>[0]["report"]> = async (img, _values, file) => metadataReport(new Uint8Array(await file.arrayBuffer()), { name: file.name, size: file.size, type: file.type, width: img.width, height: img.height });

export function ImageMetadataViewerPage() {
    return <ImageFilterTool name="Image Metadata Viewer" description="View EXIF, GPS and text metadata inside JPG, PNG and WebP files." controls={CONTROLS} report={report} reportFile="image-metadata-viewer.txt" />;
}
