"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { homoglyphDetector } from "@/lib/tools/security";

export function HomoglyphDetectorPage() {
    return (
        <TextTool
            name="Homoglyph Detector"
            description="Homoglyph Detector hashes, encodes or inspects data on this device."
            transform={async (text, fields) => {
                const result = await homoglyphDetector(text, fields);
                return typeof result === "string" ? result : result.text ?? "";
            }}
        />
    );
}
