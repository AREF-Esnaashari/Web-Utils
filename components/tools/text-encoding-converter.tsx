"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "from",
        "label": "From",
        "type": "select",
        "defaultValue": "auto",
        "options": [
            {
                "value": "auto",
                "label": "Detect"
            },
            {
                "value": "utf-8",
                "label": "utf-8"
            },
            {
                "value": "utf-16le",
                "label": "utf-16le"
            },
            {
                "value": "utf-16be",
                "label": "utf-16be"
            },
            {
                "value": "windows-1252",
                "label": "windows-1252"
            },
            {
                "value": "iso-8859-1",
                "label": "iso-8859-1"
            },
            {
                "value": "iso-8859-2",
                "label": "iso-8859-2"
            },
            {
                "value": "iso-8859-15",
                "label": "iso-8859-15"
            },
            {
                "value": "windows-1250",
                "label": "windows-1250"
            },
            {
                "value": "windows-1251",
                "label": "windows-1251"
            },
            {
                "value": "koi8-r",
                "label": "koi8-r"
            },
            {
                "value": "shift_jis",
                "label": "shift_jis"
            },
            {
                "value": "euc-jp",
                "label": "euc-jp"
            },
            {
                "value": "gbk",
                "label": "gbk"
            },
            {
                "value": "gb18030",
                "label": "gb18030"
            },
            {
                "value": "big5",
                "label": "big5"
            },
            {
                "value": "euc-kr",
                "label": "euc-kr"
            },
            {
                "value": "macintosh",
                "label": "macintosh"
            }
        ]
    },
    {
        "id": "to",
        "label": "To",
        "type": "select",
        "defaultValue": "utf-8",
        "options": [
            {
                "value": "utf-8",
                "label": "utf-8"
            },
            {
                "value": "utf-16le",
                "label": "utf-16le"
            },
            {
                "value": "utf-16be",
                "label": "utf-16be"
            },
            {
                "value": "windows-1252",
                "label": "windows-1252"
            },
            {
                "value": "iso-8859-1",
                "label": "iso-8859-1"
            },
            {
                "value": "iso-8859-2",
                "label": "iso-8859-2"
            },
            {
                "value": "iso-8859-15",
                "label": "iso-8859-15"
            },
            {
                "value": "windows-1250",
                "label": "windows-1250"
            },
            {
                "value": "windows-1251",
                "label": "windows-1251"
            },
            {
                "value": "koi8-r",
                "label": "koi8-r"
            },
            {
                "value": "macintosh",
                "label": "macintosh"
            }
        ]
    },
    {
        "id": "bom",
        "label": "Write BOM",
        "type": "select",
        "defaultValue": "no",
        "options": [
            {
                "value": "no",
                "label": "No"
            },
            {
                "value": "yes",
                "label": "Yes"
            }
        ]
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { convertEncoding } = await import("@/lib/file-bytes");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return convertEncoding(inputs, fields);
}

export function TextEncodingConverterPage() {
    return <FileTool name="Text Encoding Converter" description="Convert text files between UTF-8, UTF-16, Windows-1252, Latin-1 and other encodings." accept="text/*,.txt,.csv,.srt,.html,.xml" multiple={false} fields={FIELDS} runTool={runTool} />;
}
