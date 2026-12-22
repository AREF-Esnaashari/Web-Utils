import { PdfToLongImagePage } from "@/components/tools/pdf-to-long-image";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-long-image");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToLongImagePage />}>
            <ToolHelp path="/pdf-to-long-image" />
        </ToolPageShell>
    );
}
