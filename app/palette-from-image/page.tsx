import { PaletteFromImagePage } from "@/components/tools/palette-from-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("palette-from-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PaletteFromImagePage />}>
            <ToolHelp path="/palette-from-image" />
        </ToolPageShell>
    );
}
