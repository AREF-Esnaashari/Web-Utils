"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { asciiArtBanner } from "@/lib/tools/text";

export function AsciiArtBannerPage() {
    return (
        <TextTool
            name="ASCII Art Banner"
            description="ASCII Art Banner transforms pasted text on this device."
            transform={(text, fields) => asciiArtBanner(text, fields)}
        />
    );
}
