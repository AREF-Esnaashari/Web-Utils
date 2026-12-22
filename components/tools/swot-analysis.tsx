"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { swotAnalysis } from "@/lib/business-docs";

const FIELDS: FormToolField[] = [
    {
        "id": "title",
        "label": "Title",
        "type": "text",
        "defaultValue": "SWOT analysis"
    },
    {
        "id": "strengths",
        "label": "Strengths (separate with ;)",
        "type": "text",
        "defaultValue": "Loyal customers; Strong brand"
    },
    {
        "id": "weaknesses",
        "label": "Weaknesses",
        "type": "text",
        "defaultValue": "Small team; Limited budget"
    },
    {
        "id": "opportunities",
        "label": "Opportunities",
        "type": "text",
        "defaultValue": "New markets; Partnerships"
    },
    {
        "id": "threats",
        "label": "Threats",
        "type": "text",
        "defaultValue": "New competitors; Rising costs"
    }
];

export function SwotAnalysisPage() {
    return <FormTool name="SWOT Analysis" description="Build a SWOT analysis with TOWS strategy prompts, ready to copy as Markdown." fields={FIELDS} calculate={(fields) => swotAnalysis(fields)} />;
}
