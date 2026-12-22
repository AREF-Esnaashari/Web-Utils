import { PdfDateStampPage } from "@/components/tools/pdf-date-stamp";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-date-stamp");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfDateStampPage />}>
            <ToolHelp path="/pdf-date-stamp" />
        </ToolPageShell>
    );
}
