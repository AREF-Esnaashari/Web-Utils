"use client";

import { CanvasGeneratorTool, type GeneratorField } from "@/components/tool-kit/canvas-generator-tool";

const FIELDS: GeneratorField[] = [
    { id: "width", label: "Width (px)", defaultValue: "1200", kind: "number" },
    { id: "height", label: "Height (px)", defaultValue: "630", kind: "number" },
    { id: "label", label: "Label (blank = size)", defaultValue: "" },
    { id: "color1", label: "Background", defaultValue: "#cbd5e1", kind: "color" },
    { id: "textColor", label: "Text colour", defaultValue: "#475569", kind: "color" },
    { id: "cross", label: "Diagonal lines", defaultValue: "no", kind: "select", options: [{ value: "no", label: "No" }, { value: "yes", label: "Yes" }] },
];

export function PlaceholderImageGeneratorPage() {
    return <CanvasGeneratorTool name="Placeholder Image Generator" description="Create placeholder images of any size as PNG, JPG or SVG." design="placeholderImage" fields={FIELDS} fileName="placeholder" extras={["jpg", "svg"]} />;
}
