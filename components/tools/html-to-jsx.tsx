"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { htmlToJsx } from "@/lib/tools/developer";

export function HtmlToJsxPage() {
    return (
        <TextTool
            name="HTML To Jsx"
            description="Paste HTML and get JSX for React: class becomes className, style strings become objects, attributes and event handlers get their React names, and comments become JSX comments. Runs in this tab."
            fields={[]}
            transform={(text) => htmlToJsx(text)}
        />
    );
}
