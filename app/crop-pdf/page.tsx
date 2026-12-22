import { CropPdfPage } from "@/components/tools/crop-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("crop-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<CropPdfPage />}>
            <ToolHelp path="/crop-pdf" />
        </ToolPageShell>
    );
}
