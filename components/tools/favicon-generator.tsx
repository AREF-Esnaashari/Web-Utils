"use client";

import { ImageFilterTool, type ImageControl } from "@/components/tool-kit/image-filter-tool";

const CONTROLS: ImageControl[] = [];

export function FaviconGeneratorPage() {
    return <ImageFilterTool name="Favicon Generator" description="Make a favicon.ico with 16, 32 and 48 pixel sizes from any image." controls={CONTROLS} outputFormat="ico" icoSizes={[16,32,48]} />;
}
