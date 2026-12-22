"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { businessModelCanvas } from "@/lib/extra-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "title",
        "label": "Title",
        "type": "text",
        "defaultValue": "Business Model Canvas"
    },
    {
        "id": "segments",
        "label": "Customer segments",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "value",
        "label": "Value propositions",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "channels",
        "label": "Channels",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "relationships",
        "label": "Customer relationships",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "revenue",
        "label": "Revenue streams",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "resources",
        "label": "Key resources",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "activities",
        "label": "Key activities",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "partners",
        "label": "Key partners",
        "type": "text",
        "defaultValue": ""
    },
    {
        "id": "costs",
        "label": "Cost structure",
        "type": "text",
        "defaultValue": ""
    }
];

export function BusinessModelCanvasPage() {
    return <FormTool name="Business Model Canvas" description="Fill in the nine blocks of a Business Model Canvas and export it as Markdown." fields={FIELDS} calculate={(fields) => businessModelCanvas(fields)} />;
}
