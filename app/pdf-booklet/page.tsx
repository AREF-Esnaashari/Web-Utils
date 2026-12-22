import { PdfBookletPage } from "@/components/tools/pdf-booklet";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-booklet");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfBookletPage />}>
            <ToolHelp path="/pdf-booklet" />
        </ToolPageShell>
    );
}
