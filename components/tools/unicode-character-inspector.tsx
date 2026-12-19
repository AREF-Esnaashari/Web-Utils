"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { unicodeCharacterInspector } from "@/lib/tools/developer";

export function UnicodeCharacterInspectorPage() {
    return (
        <TextTool
            name="Unicode Character Inspector"
            description="Unicode Character Inspector runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => unicodeCharacterInspector(text, fields)}
        />
    );
}
