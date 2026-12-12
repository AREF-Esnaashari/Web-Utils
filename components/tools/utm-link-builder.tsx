"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { utmLinkBuilder } from "@/lib/tools/developer";

export function UtmLinkBuilderPage() {
    return (
        <TextTool
            name="UTM Link Builder"
            description="UTM Link Builder runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => utmLinkBuilder(text, fields)}
        />
    );
}
