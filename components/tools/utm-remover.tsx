"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { utmRemover } from "@/lib/tools/developer";

export function UtmRemoverPage() {
    return (
        <TextTool
            name="UTM Remover"
            description="UTM Remover runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => utmRemover(text, fields)}
        />
    );
}
