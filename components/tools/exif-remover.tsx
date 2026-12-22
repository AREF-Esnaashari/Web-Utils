"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function ExifRemoverPage() {
    return <ImageFilterTool name="EXIF Remover" description="Delete EXIF data, including GPS location, from photos." controls={CONTROLS} defaultFormat="jpeg" />;
}
