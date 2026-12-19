"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { metaTagGenerator } from "@/lib/tools/text";

export function MetaTagGeneratorPage() {
    return (
        <TextTool
            name="Meta Tag Generator"
            description="Meta Tag Generator builds social or marketing text on this device."
            fields={[{"id":"a","label":"Title","type":"text","placeholder":"Web Utils"},{"id":"b","label":"Description","type":"text","placeholder":"Client-side tools"}]}
            transform={(text, fields) => metaTagGenerator(text, fields)}
        />
    );
}
