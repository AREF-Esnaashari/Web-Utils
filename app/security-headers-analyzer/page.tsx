import { SecurityHeadersAnalyzerPage } from "@/components/tools/security-headers-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("security-headers-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SecurityHeadersAnalyzerPage />}>
            <ToolHelp path="/security-headers-analyzer" />
        </ToolPageShell>
    );
}
