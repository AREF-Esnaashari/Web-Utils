"use client";

import { TextTool } from "@/components/tools/_text-tool";
import { fetchCodeGenerator } from "@/lib/tools/developer";

export function FetchCodeGeneratorPage() {
    return (
        <TextTool
            name="Fetch Code Generator"
            description="Fetch Code Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => fetchCodeGenerator(text, fields)}
        />
    );
}
