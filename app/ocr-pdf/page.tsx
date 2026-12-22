import { OcrPdfPage } from "@/components/tools/ocr-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("ocr-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<OcrPdfPage />}>
            <ToolHelp path="/ocr-pdf" />
        </ToolPageShell>
    );
}
