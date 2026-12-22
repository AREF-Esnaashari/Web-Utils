import { FillPdfFormPage } from "@/components/tools/fill-pdf-form";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("fill-pdf-form");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<FillPdfFormPage />}>
            <ToolHelp path="/fill-pdf-form" />
        </ToolPageShell>
    );
}
