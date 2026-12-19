"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { snakeCase } from "@/lib/tools/text";

export function SnakeCasePage() {
    return (
        <TextTool
            name="Snake Case"
            description="Snake Case transforms pasted text on this device."
            transform={(text, fields) => snakeCase(text, fields)}
        />
    );
}
