import { RedactPdfPage } from "@/components/tools/redact-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("redact-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RedactPdfPage />}>
            <ToolHelp path="/redact-pdf" />
        </ToolPageShell>
    );
}
