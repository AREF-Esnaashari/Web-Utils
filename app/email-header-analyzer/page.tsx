import { EmailHeaderAnalyzerPage } from "@/components/tools/email-header-analyzer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("email-header-analyzer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<EmailHeaderAnalyzerPage />}>
            <ToolHelp path="/email-header-analyzer" />
        </ToolPageShell>
    );
}
