"use client";

import { FileTool } from "@/components/tool-kit/file-tool";
import { halftoneEffect } from "@/lib/tools/image";

export function HalftoneEffectPage() {
    return (
        <FileTool
            name="Halftone Effect"
            description="Turn an image into a halftone dot screen. Adjust the dot size and angle, then download the result. Nothing is uploaded."
            accept="image/*"
            multiple={false}
            fields={[
                { id: "size", label: "Dot size (px)", type: "number", placeholder: "4" },
                { id: "angle", label: "Screen angle (degrees)", type: "number", placeholder: "45" },
            ]}
            runTool={(files, fields, text) => halftoneEffect(files, fields, text)}
        />
    );
}
