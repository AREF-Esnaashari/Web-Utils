"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { typescriptToJavascript } from "@/lib/tools/developer";

export function TypescriptToJavascriptPage() {
    return (
        <TextTool
            name="Typescript To Javascript"
            description="Typescript To Javascript runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => typescriptToJavascript(text, fields)}
        />
    );
}
