"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function StripImageMetadataPage() {
    return <ImageFilterTool name="Strip Image Metadata" description="Remove EXIF, GPS and other metadata from photos." controls={CONTROLS} defaultFormat="jpeg" />;
}
