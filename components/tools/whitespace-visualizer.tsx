"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { whitespaceVisualizer } from "@/lib/tools/text";

export function WhitespaceVisualizerPage() {
    return (
        <TextTool
            name="Whitespace Visualizer"
            description="Whitespace Visualizer transforms pasted text on this device."
            transform={(text, fields) => whitespaceVisualizer(text, fields)}
        />
    );
}
