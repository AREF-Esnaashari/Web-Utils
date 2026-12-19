import { SpriteSheetGeneratorPage } from "@/components/tools/sprite-sheet-generator";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("sprite-sheet-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SpriteSheetGeneratorPage />}>
            <ToolHelp path="/sprite-sheet-generator" />
        </ToolPageShell>
    );
}
