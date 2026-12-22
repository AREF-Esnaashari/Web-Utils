import { DuplicatePdfPagesPage } from "@/components/tools/duplicate-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("duplicate-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<DuplicatePdfPagesPage />}>
            <ToolHelp path="/duplicate-pdf-pages" />
        </ToolPageShell>
    );
}
