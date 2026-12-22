import { PdfVersionCheckerPage } from "@/components/tools/pdf-version-checker";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("pdf-version-checker");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PdfVersionCheckerPage />}>
            <ToolHelp path="/pdf-version-checker" />
        </ToolPageShell>
    );
}
