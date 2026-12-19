"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { camelCase } from "@/lib/tools/text";

export function CamelCasePage() {
    return (
        <TextTool
            name="Camel Case"
            description="Camel Case transforms pasted text on this device."
            transform={(text, fields) => camelCase(text, fields)}
        />
    );
}
