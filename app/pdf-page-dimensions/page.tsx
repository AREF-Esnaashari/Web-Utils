import { PdfPageDimensionsPage } from "@/components/tools/pdf-page-dimensions";
import { catalogMetadata } from "@/lib/catalog";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";

export const metadata = catalogMetadata("pdf-page-dimensions");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfPageDimensionsPage />}>
            <ToolHelp path="/pdf-page-dimensions" />
        </ToolPageShell>
    );
}
