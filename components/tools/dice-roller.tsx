"use client";

import { FormTool, type FormToolField } from "@/components/tool-kit/form-tool";
import { rollDice } from "@/lib/random-tools";

const FIELDS: FormToolField[] = [
    {
        "id": "notation",
        "label": "Dice",
        "type": "text",
        "defaultValue": "2d6",
        "placeholder": "e.g. 2d6+3, d20, 4d6kh3, d%"
    },
    {
        "id": "rolls",
        "label": "Number of rolls",
        "type": "number",
        "defaultValue": "1"
    }
];

export function DiceRollerPage() {
    return <FormTool name="Dice Roller" description="Roll dice using notation like 2d6+3, d20 or 4d6kh3." fields={FIELDS} calculate={(fields) => rollDice(fields)} />;
}
