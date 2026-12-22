import { DominantColorExtractorPage } from "@/components/tools/dominant-color-extractor";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("dominant-color-extractor");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DominantColorExtractorPage />}>
            <ToolHelp path="/dominant-color-extractor" />
        </ToolPageShell>
    );
}
