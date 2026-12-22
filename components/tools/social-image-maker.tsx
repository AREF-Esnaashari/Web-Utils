"use client";

import { CanvasGeneratorTool, type GeneratorField } from "@/components/tool-kit/canvas-generator-tool";

const FIELDS: GeneratorField[] = [
    { id: "preset", label: "Size", defaultValue: "og", kind: "select", options: [{ value: "og", label: "Open Graph / link preview 1200×630" }, { value: "instagram", label: "Instagram post 1080×1080" }, { value: "story", label: "Story 1080×1920" }, { value: "x", label: "X post 1600×900" }, { value: "linkedin", label: "LinkedIn 1200×627" }, { value: "youtube", label: "YouTube thumbnail 1280×720" }, { value: "pinterest", label: "Pinterest 1000×1500" }] },
    { id: "title", label: "Headline", defaultValue: "Ship faster with fewer meetings", kind: "textarea" },
    { id: "subtitle", label: "Subtitle", defaultValue: "A practical guide for small teams" },
    { id: "brand", label: "Brand or site name", defaultValue: "example.com" },
    { id: "background", label: "Background", defaultValue: "gradient", kind: "select", options: [{ value: "gradient", label: "Gradient" }, { value: "solid", label: "Solid" }, { value: "dots", label: "Solid with dots" }] },
    { id: "color1", label: "Colour 1", defaultValue: "#4f46e5", kind: "color" },
    { id: "color2", label: "Colour 2", defaultValue: "#db2777", kind: "color" },
    { id: "text", label: "Text colour", defaultValue: "#ffffff", kind: "color" },
    { id: "align", label: "Layout", defaultValue: "left", kind: "select", options: [{ value: "left", label: "Bottom left" }, { value: "center", label: "Centred" }] },
];

export function SocialImageMakerPage() {
    return <CanvasGeneratorTool name="Social Image Maker" description="Design Open Graph, Instagram, X, LinkedIn and YouTube images with a headline and brand." design="socialImage" fields={FIELDS} fileName="social-image" extras={["jpg"]} />;
}
