"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { httpieCommandGenerator } from "@/lib/tools/developer";

export function HttpieCommandGeneratorPage() {
    return (
        <TextTool
            name="Httpie Command Generator"
            description="Httpie Command Generator runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => httpieCommandGenerator(text, fields)}
        />
    );
}
