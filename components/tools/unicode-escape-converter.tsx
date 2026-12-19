"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { unicodeEscapeConverter } from "@/lib/tools/developer";

export function UnicodeEscapeConverterPage() {
    return (
        <TextTool
            name="Unicode Escape Converter"
            description="Unicode Escape Converter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => unicodeEscapeConverter(text, fields)}
        />
    );
}
