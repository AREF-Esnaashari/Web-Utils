"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "to",
        "label": "Convert to",
        "type": "select",
        "defaultValue": "lf",
        "options": [
            {
                "value": "lf",
                "label": "LF (Unix, macOS)"
            },
            {
                "value": "crlf",
                "label": "CRLF (Windows)"
            },
            {
                "value": "cr",
                "label": "CR (classic Mac)"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { convertLineEndings } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return convertLineEndings(inputs, fields);
}

export function LineEndingConverterPage() {
    return <FileTool name="Line Ending Converter" description="Convert line endings between Windows (CRLF), Unix (LF) and old Mac (CR)." accept="text/*,.txt,.csv,.md,.json,.js,.ts,.py,.sh,.yml,.yaml,.xml,.html,.css" multiple={true} fields={FIELDS} runTool={runTool} />;
}
