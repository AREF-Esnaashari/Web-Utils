import { PdfToCsvPage } from "@/components/tools/pdf-to-csv";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-csv");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToCsvPage />}>
            <ToolHelp path="/pdf-to-csv" />
        </ToolPageShell>
    );
}
