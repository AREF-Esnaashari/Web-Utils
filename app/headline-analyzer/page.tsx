import { HeadlineAnalyzerPage } from "@/components/tools/headline-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("headline-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<HeadlineAnalyzerPage />}>
            <ToolHelp path="/headline-analyzer" />
        </ToolPageShell>
    );
}
