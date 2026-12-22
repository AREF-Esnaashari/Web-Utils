"use client";

import { CanvasGeneratorTool, type GeneratorField } from "@/components/tool-kit/canvas-generator-tool";

const FIELDS: GeneratorField[] = [
    { id: "name", label: "Name", defaultValue: "Alex Morgan" },
    { id: "role", label: "Job title", defaultValue: "Product Designer" },
    { id: "company", label: "Company", defaultValue: "Northwind Studio" },
    { id: "phone", label: "Phone", defaultValue: "+1 555 010 2030" },
    { id: "email", label: "Email", defaultValue: "alex@example.com" },
    { id: "website", label: "Website", defaultValue: "example.com" },
    { id: "address", label: "Address", defaultValue: "" },
    { id: "format", label: "Card size", defaultValue: "us", kind: "select", options: [{ value: "us", label: "3.5 × 2 in (US) at 300 DPI" }, { value: "eu", label: "85 × 55 mm (EU) at 300 DPI" }] },
    { id: "layout", label: "Layout", defaultValue: "band", kind: "select", options: [{ value: "band", label: "Side band" }, { value: "bottom", label: "Bottom stripe" }] },
    { id: "theme", label: "Theme", defaultValue: "light", kind: "select", options: [{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }] },
    { id: "color1", label: "Dark background", defaultValue: "#111827", kind: "color" },
    { id: "accent", label: "Accent", defaultValue: "#2563eb", kind: "color" },
];

export function BusinessCardMakerPage() {
    return <CanvasGeneratorTool name="Business Card Maker" description="Design a print-ready business card at 300 DPI." design="businessCard" fields={FIELDS} fileName="business-card" extras={["jpg"]} />;
}
