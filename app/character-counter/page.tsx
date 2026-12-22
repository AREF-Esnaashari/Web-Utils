import { CharacterCounterPage } from "@/components/tools/character-counter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("character-counter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CharacterCounterPage />}>
            <ToolHelp path="/character-counter" />
        </ToolPageShell>
    );
}
