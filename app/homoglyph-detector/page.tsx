import { HomoglyphDetectorPage } from "@/components/tools/homoglyph-detector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("homoglyph-detector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HomoglyphDetectorPage />}>
            <ToolHelp path="/homoglyph-detector" />
        </ToolPageShell>
    );
}
