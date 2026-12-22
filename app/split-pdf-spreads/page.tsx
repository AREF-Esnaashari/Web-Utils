import { SplitPdfSpreadsPage } from "@/components/tools/split-pdf-spreads";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-pdf-spreads");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SplitPdfSpreadsPage />}>
            <ToolHelp path="/split-pdf-spreads" />
        </ToolPageShell>
    );
}
