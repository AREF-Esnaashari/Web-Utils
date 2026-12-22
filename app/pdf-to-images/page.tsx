import { PdfToImagesPage } from "@/components/tools/pdf-to-images";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-images");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToImagesPage />}>
            <ToolHelp path="/pdf-to-images" />
        </ToolPageShell>
    );
}
