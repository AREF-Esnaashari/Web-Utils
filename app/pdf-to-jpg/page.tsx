import { PdfToJpgPage } from "@/components/tools/pdf-to-jpg";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-to-jpg");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfToJpgPage />}>
            <ToolHelp path="/pdf-to-jpg" />
        </ToolPageShell>
    );
}
