"use client";

import { TextTool } from "@/components/tool-kit/text-tool";
import { curlConverter } from "@/lib/tools/developer";

export function CurlConverterPage() {
    return (
        <TextTool
            name="Curl Converter"
            description="Curl Converter runs on code and developer data in this tab."
            fields={[]}
            transform={(text, fields) => curlConverter(text, fields)}
        />
    );
}
