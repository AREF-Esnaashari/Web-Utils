import { DiceRollerPage } from "@/components/tools/dice-roller";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dice-roller");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DiceRollerPage />}>
            <ToolHelp path="/dice-roller" />
        </ToolPageShell>
    );
}
