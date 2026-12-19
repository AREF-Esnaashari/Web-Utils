"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { schemaMarkupGenerator } from "@/lib/tools/text";

export function SchemaMarkupGeneratorPage() {
    return (
        <TextTool
            name="Schema Markup Generator"
            description="Schema Markup Generator builds social or marketing text on this device."
            fields={[{"id":"a","label":"Title","type":"text","placeholder":"Web Utils"},{"id":"b","label":"Description","type":"text","placeholder":"Client-side tools"}]}
            transform={(text, fields) => schemaMarkupGenerator(text, fields)}
        />
    );
}
