import { CompressPdfPage } from "@/components/tools/compress-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CompressPdfPage />}>
            <ToolHelp path="/compress-pdf" />
        </ToolPageShell>
    );
}
