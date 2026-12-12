"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { robotsTxtGenerator } from "@/lib/tools/text";

export function RobotsTxtGeneratorPage() {
    return (
        <TextTool
            name="Robots Txt Generator"
            description="Robots Txt Generator builds social or marketing text on this device."
            transform={(text, fields) => robotsTxtGenerator(text, fields)}
        />
    );
}
