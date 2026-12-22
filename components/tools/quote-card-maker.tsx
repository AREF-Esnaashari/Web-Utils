"use client";

import { CanvasGeneratorTool, type GeneratorField } from "@/components/tool-kit/canvas-generator-tool";

const FIELDS: GeneratorField[] = [
    { id: "quote", label: "Quote", defaultValue: "The best way to predict the future is to invent it.", kind: "textarea" },
    { id: "author", label: "Author", defaultValue: "Alan Kay" },
    { id: "preset", label: "Size", defaultValue: "instagram", kind: "select", options: [{ value: "instagram", label: "Square 1080×1080" }, { value: "story", label: "Story 1080×1920" }, { value: "og", label: "Wide 1200×630" }, { value: "pinterest", label: "Pinterest 1000×1500" }] },
    { id: "background", label: "Background", defaultValue: "solid", kind: "select", options: [{ value: "solid", label: "Solid" }, { value: "gradient", label: "Gradient" }, { value: "dots", label: "Solid with dots" }] },
    { id: "color1", label: "Background colour", defaultValue: "#0f172a", kind: "color" },
    { id: "color2", label: "Gradient end", defaultValue: "#1e3a8a", kind: "color" },
    { id: "accent", label: "Accent", defaultValue: "#f59e0b", kind: "color" },
    { id: "text", label: "Text colour", defaultValue: "#f8fafc", kind: "color" },
    { id: "font", label: "Font", defaultValue: 'Georgia, "Times New Roman", serif', kind: "select", options: [{ value: 'Georgia, "Times New Roman", serif', label: "Serif" }, { value: "system-ui, sans-serif", label: "Sans-serif" }, { value: '"Courier New", monospace', label: "Typewriter" }] },
];

export function QuoteCardMakerPage() {
    return <CanvasGeneratorTool name="Quote Card Maker" description="Turn a quote into a shareable image card with the author's name." design="quoteCard" fields={FIELDS} fileName="quote-card" extras={["jpg"]} />;
}
