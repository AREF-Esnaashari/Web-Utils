import { CompressPdfToSizePage } from "@/components/tools/compress-pdf-to-size";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("compress-pdf-to-size");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CompressPdfToSizePage />}>
            <ToolHelp path="/compress-pdf-to-size" />
        </ToolPageShell>
    );
}
