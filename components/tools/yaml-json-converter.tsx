"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { yamlJsonConvert } from "@/lib/extra-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "direction",
        "label": "Direction",
        "type": "select",
        "defaultValue": "yaml-to-json",
        "options": [
            {
                "value": "yaml-to-json",
                "label": "YAML to JSON"
            },
            {
                "value": "json-to-yaml",
                "label": "JSON to YAML"
            }
        ]
    },
    {
        "id": "text",
        "label": "Input",
        "type": "textarea",
        "defaultValue": ""
    },
    {
        "id": "indent",
        "label": "Indent",
        "type": "select",
        "defaultValue": "2",
        "options": [
            {
                "value": "2",
                "label": "2"
            },
            {
                "value": "4",
                "label": "4"
            }
        ]
    }
];

export function YamlJsonConverterPage() {
    return <FormTool name="YAML JSON Converter" description="Convert YAML to JSON and JSON to YAML." fields={FIELDS} calculate={(fields) => yamlJsonConvert(fields)} />;
}
