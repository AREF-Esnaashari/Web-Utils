"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { inspectSvg } from "@/lib/svg-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "svg",
        "label": "SVG markup",
        "type": "textarea",
        "defaultValue": ""
    }
];

export function SvgInspectorPage() {
    return <FormTool name="SVG Inspector" description="Inspect SVG size, viewBox, elements, colours and security risks." fields={FIELDS} calculate={(fields) => inspectSvg(fields)} />;
}
