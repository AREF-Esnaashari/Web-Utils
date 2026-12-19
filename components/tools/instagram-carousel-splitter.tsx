"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { instagramCarouselSplitter } from "@/lib/tools/image";

export function InstagramCarouselSplitterPage() {
    return (
        <FileTool
            name="Instagram Carousel Splitter"
            description="Instagram Carousel Splitter builds social or marketing text on this device."
            accept="image/*"
            multiple={false}
            runTool={(files, fields, text) => instagramCarouselSplitter(files, fields, text)}
        />
    );
}
