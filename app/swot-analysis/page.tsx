import { SwotAnalysisPage } from "@/components/tools/swot-analysis";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("swot-analysis");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SwotAnalysisPage />}>
            <ToolHelp path="/swot-analysis" />
        </ToolPageShell>
    );
}
