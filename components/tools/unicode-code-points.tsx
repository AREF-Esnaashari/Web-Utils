"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { unicodeCodePoints } from "@/lib/tools/developer";

export function UnicodeCodePointsPage() {
    return (
        <TextTool
            name="Unicode Code Points"
            description="Unicode Code Points runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => unicodeCodePoints(text, fields)}
        />
    );
}
