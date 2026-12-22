"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { runRecipe } from "@/lib/text-utilities";

const FIELDS: FormToolField[] = [
    {
        "id": "input",
        "label": "Input",
        "type": "textarea",
        "defaultValue": "Hello, world"
    },
    {
        "id": "recipe",
        "label": "Recipe (one step per line)",
        "type": "textarea",
        "defaultValue": "to-base64\nreverse\nsha256"
    }
];

export function CryptoRecipeWorkbenchPage() {
    return <FormTool name="Crypto Recipe Workbench" description="Chain encode, decode, hash and XOR steps, one per line, like a recipe." fields={FIELDS} calculate={(fields) => runRecipe(fields)} />;
}
