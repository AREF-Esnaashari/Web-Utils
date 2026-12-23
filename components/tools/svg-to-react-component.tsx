"use client";

import { FileTool, type FileToolField } from "@/components/tool-kit/file-tool";

const FIELDS: FileToolField[] = [
    {
        id: "componentName",
        label: "Component name",
        defaultValue: "SvgIcon",
        placeholder: "MyIcon",
    },
    {
        id: "language",
        label: "Language",
        type: "select",
        defaultValue: "tsx",
        options: [
            { value: "tsx", label: "TypeScript (.tsx)" },
            { value: "jsx", label: "JavaScript (.jsx)" },
        ],
    },
];

async function runTool(files: File[], fields: Record<string, string>) {
    const { svgToReactComponent } = await import("@/lib/svg-tools");
    const inputs = await Promise.all(files.map(async (file) => ({ name: file.name, type: file.type, bytes: new Uint8Array(await file.arrayBuffer()) })));
    return svgToReactComponent(inputs, fields);
}

export function SvgToReactComponentPage() {
    return <FileTool name="SVG To React Component" description="Convert an SVG file into a React component that passes its props to the root <svg>." accept="image/svg+xml,.svg" multiple={false} fields={FIELDS} runTool={runTool} />;
}
