"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { joinSplitLines } from "@/lib/tools/text";

export function JoinSplitLinesPage() {
    return (
        <TextTool
            name="Join Split Lines"
            description="Join Split Lines transforms pasted text on this device."
            fields={[{"id":"a","label":"Separator","type":"text","placeholder":", "}]}
            transform={(text, fields) => joinSplitLines(text, fields)}
        />
    );
}
