"use client";

import { LiveTextTool, type LiveTextOption, type LiveTextResult } from "@/components/tool-kit/live-text-tool";
import { validateXml } from "@/lib/parsers";

const OPTIONS: LiveTextOption[] = [];

function compute(text: string): LiveTextResult {
    return { kind: "text", text: validateXml(text) };
}

export function XmlValidatorPage() {
    return (
        <LiveTextTool
            name="XML Validator"
            description="Check that XML is well-formed and find the line and column of errors."
            options={OPTIONS}
            compute={compute}
            filename="xml-validator.txt"
        />
    );
}
