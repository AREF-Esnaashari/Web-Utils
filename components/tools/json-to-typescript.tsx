"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { jsonToTypescript } from "@/lib/tools/developer";

export function JsonToTypescriptPage() {
    return (
        <TextTool
            name="JSON To Typescript"
            description="JSON To Typescript runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => jsonToTypescript(text, fields)}
        />
    );
}
