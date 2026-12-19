"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { keyboardEventInspector } from "@/lib/tools/developer";

export function KeyboardEventInspectorPage() {
    return (
        <TextTool
            name="Keyboard Event Inspector"
            description="Keyboard Event Inspector runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => keyboardEventInspector(text, fields)}
        />
    );
}
