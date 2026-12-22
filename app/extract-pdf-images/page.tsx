import { ExtractPdfImagesPage } from "@/components/tools/extract-pdf-images";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-pdf-images");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractPdfImagesPage />}>
            <ToolHelp path="/extract-pdf-images" />
        </ToolPageShell>
    );
}
