"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        "id": "prefix",
        "label": "ID prefix",
        "defaultValue": "icon-"
    }
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { buildSprite } = await import("@/lib/svg-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return buildSprite(inputs, fields);
}

export function SvgSpriteBuilderPage() {
    return <FileTool name="SVG Sprite Builder" description="Combine SVG icons into one sprite with <symbol> elements." accept="image/svg+xml,.svg" multiple={true} fields={FIELDS} runTool={runTool} />;
}
