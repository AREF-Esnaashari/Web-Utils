import { WatermarkPdfPage } from "@/components/tools/watermark-pdf";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("watermark-pdf");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<WatermarkPdfPage />}>
            <ToolHelp path="/watermark-pdf" />
        </ToolPageShell>
    );
}
