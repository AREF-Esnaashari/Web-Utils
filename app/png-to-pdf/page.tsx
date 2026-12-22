import { PngToPdfPage } from "@/components/tools/png-to-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("png-to-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PngToPdfPage />}>
            <ToolHelp path="/png-to-pdf" />
        </ToolPageShell>
    );
}
