import { SuspiciousUrlAnalyzerPage } from "@/components/tools/suspicious-url-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("suspicious-url-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SuspiciousUrlAnalyzerPage />}>
            <ToolHelp path="/suspicious-url-analyzer" />
        </ToolPageShell>
    );
}
