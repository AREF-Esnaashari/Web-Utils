"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { htmlTableGenerator } from "@/lib/tools/developer";

export function HtmlTableGeneratorPage() {
    return (
        <TextTool
            name="HTML Table Generator"
            description="HTML Table Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => htmlTableGenerator(text, fields)}
        />
    );
}
