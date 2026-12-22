import { PdfFormFieldsInspectorPage } from "@/components/tools/pdf-form-fields-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-form-fields-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfFormFieldsInspectorPage />}>
            <ToolHelp path="/pdf-form-fields-inspector" />
        </ToolPageShell>
    );
}
