import { SplitPdfBySizePage } from "@/components/tools/split-pdf-by-size";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("split-pdf-by-size");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SplitPdfBySizePage />}>
            <ToolHelp path="/split-pdf-by-size" />
        </ToolPageShell>
    );
}
