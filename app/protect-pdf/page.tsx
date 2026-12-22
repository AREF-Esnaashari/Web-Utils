import { ProtectPdfPage } from "@/components/tools/protect-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("protect-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ProtectPdfPage />}>
            <ToolHelp path="/protect-pdf" />
        </ToolPageShell>
    );
}
