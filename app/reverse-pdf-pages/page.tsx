import { ReversePdfPagesPage } from "@/components/tools/reverse-pdf-pages";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("reverse-pdf-pages");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReversePdfPagesPage />}>
            <ToolHelp path="/reverse-pdf-pages" />
        </ToolPageShell>
    );
}
