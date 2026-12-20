"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { blankCharacterCopier } from "@/lib/tools/text";

export function BlankCharacterCopierPage() {
    return (
        <TextTool
            name="Blank Character Copier"
            description="Blank Character Copier builds social or marketing text on this device."
            transform={(text, fields) => blankCharacterCopier(text, fields)}
        />
    );
}
