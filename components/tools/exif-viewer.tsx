"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";
import { metadataReport } from "@/lib/image/exif";

const CONTROLS: ImageControl[] = [];

const report: NonNullable<Parameters<typeof ImageFilterTool>[0]["report"]> = async (img, _values, file) => metadataReport(new Uint8Array(await file.arrayBuffer()), { name: file.name, size: file.size, type: file.type, width: img.width, height: img.height });

export function ExifViewerPage() {
    return <ImageFilterTool name="EXIF Viewer" description="Read camera, lens, exposure and GPS EXIF data from photos." controls={CONTROLS} report={report} reportFile="exif-viewer.txt" />;
}
