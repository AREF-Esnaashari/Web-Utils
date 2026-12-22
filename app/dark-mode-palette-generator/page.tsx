import { DarkModePaletteGeneratorPage } from "@/components/tools/dark-mode-palette-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dark-mode-palette-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DarkModePaletteGeneratorPage />}>
            <ToolHelp path="/dark-mode-palette-generator" />
        </ToolPageShell>
    );
}
