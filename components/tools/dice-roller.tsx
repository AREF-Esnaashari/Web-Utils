"use client";

import { FormTool } from "@/components/tool-kit/form-tool";
import { diceRoller } from "@/lib/tools/calc";

export function DiceRollerPage() {
    return (
        <FormTool
            name="Dice Roller"
            description="Dice Roller calculates the result in this browser. Nothing is uploaded."
            fields={[]}
            calculate={(fields) => diceRoller(fields)}
        />
    );
}
