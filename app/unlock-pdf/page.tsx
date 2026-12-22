import { UnlockPdfPage } from "@/components/tools/unlock-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("unlock-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<UnlockPdfPage />}>
            <ToolHelp path="/unlock-pdf" />
        </ToolPageShell>
    );
}
