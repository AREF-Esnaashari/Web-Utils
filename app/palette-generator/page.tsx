import { PaletteGeneratorPage } from "@/components/tools/palette-generator";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palette-generator");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PaletteGeneratorPage />}>
            <ToolHelp path="/palette-generator" />
        </ToolPageShell>
    );
}
