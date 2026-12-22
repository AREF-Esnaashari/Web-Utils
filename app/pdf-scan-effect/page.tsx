import { PdfScanEffectPage } from "@/components/tools/pdf-scan-effect";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-scan-effect");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfScanEffectPage />}>
            <ToolHelp path="/pdf-scan-effect" />
        </ToolPageShell>
    );
}
