"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { linkInBioBuilder } from "@/lib/tools/text";

export function LinkInBioBuilderPage() {
    return (
        <TextTool
            name="Link In Bio Builder"
            description="Link In Bio Builder builds social or marketing text on this device."
            transform={(text, fields) => linkInBioBuilder(text, fields)}
        />
    );
}
