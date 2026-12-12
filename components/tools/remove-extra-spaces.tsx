"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { removeExtraSpaces } from "@/lib/tools/text";

export function RemoveExtraSpacesPage() {
    return (
        <TextTool
            name="Remove Extra Spaces"
            description="Remove Extra Spaces transforms pasted text on this device."
            transform={(text, fields) => removeExtraSpaces(text, fields)}
        />
    );
}
