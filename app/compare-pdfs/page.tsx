import { ComparePdfsPage } from "@/components/tools/compare-pdfs";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compare-pdfs");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ComparePdfsPage />}>
            <ToolHelp path="/compare-pdfs" />
        </ToolPageShell>
    );
}
