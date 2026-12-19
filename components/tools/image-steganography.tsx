"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { imageSteganography } from "@/lib/tools/security";

export function ImageSteganographyPage() {
    return (
        <FileTool
            name="Image Steganography"
            description="Image Steganography hashes, encodes or inspects data on this device."
            accept="*/*"
            multiple={false}
            runTool={(files, fields, text) => imageSteganography(files, fields, text)}
        />
    );
}
