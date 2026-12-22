import { PdfToPngPage } from "@/components/tools/pdf-to-png";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-png");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToPngPage />}>
            <ToolHelp path="/pdf-to-png" />
        </ToolPageShell>
    );
}
