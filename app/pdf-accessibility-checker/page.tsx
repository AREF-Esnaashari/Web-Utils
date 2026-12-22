import { PdfAccessibilityCheckerPage } from "@/components/tools/pdf-accessibility-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-accessibility-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfAccessibilityCheckerPage />}>
            <ToolHelp path="/pdf-accessibility-checker" />
        </ToolPageShell>
    );
}
