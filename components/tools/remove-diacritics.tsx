"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { removeDiacritics } from "@/lib/tools/text";

export function RemoveDiacriticsPage() {
    return (
        <TextTool
            name="Remove Diacritics"
            description="Remove Diacritics transforms pasted text on this device."
            transform={(text, fields) => removeDiacritics(text, fields)}
        />
    );
}
