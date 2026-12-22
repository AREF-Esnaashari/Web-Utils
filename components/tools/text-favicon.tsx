"use client";

import { CanvasGeneratorTool, type GeneratorField } from "@/components/tool-kit/canvas-generator-tool";

const FIELDS: GeneratorField[] = [
    { id: "text", label: "Letters (1 to 3)", defaultValue: "W" },
    { id: "shape", label: "Shape", defaultValue: "rounded", kind: "select", options: [{ value: "rounded", label: "Rounded square" }, { value: "circle", label: "Circle" }, { value: "square", label: "Square" }] },
    { id: "color1", label: "Background", defaultValue: "#2563eb", kind: "color" },
    { id: "textColor", label: "Text colour", defaultValue: "#ffffff", kind: "color" },
    { id: "weight", label: "Weight", defaultValue: "800", kind: "select", options: [{ value: "500", label: "Medium" }, { value: "700", label: "Bold" }, { value: "800", label: "Extra bold" }] },
    { id: "font", label: "Font", defaultValue: "system-ui, sans-serif", kind: "select", options: [{ value: "system-ui, sans-serif", label: "Sans-serif" }, { value: "Georgia, serif", label: "Serif" }, { value: "ui-monospace, monospace", label: "Monospace" }] },
    { id: "size", label: "PNG size (px)", defaultValue: "512", kind: "number" },
];

export function TextFaviconPage() {
    return <CanvasGeneratorTool name="Text Favicon" description="Make a favicon from letters or an emoji, as PNG and favicon.ico." design="textFavicon" fields={FIELDS} fileName="favicon" extras={["ico"]} />;
}
