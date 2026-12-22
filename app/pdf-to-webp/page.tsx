import { PdfToWebpPage } from "@/components/tools/pdf-to-webp";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-webp");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToWebpPage />}>
            <ToolHelp path="/pdf-to-webp" />
        </ToolPageShell>
    );
}
