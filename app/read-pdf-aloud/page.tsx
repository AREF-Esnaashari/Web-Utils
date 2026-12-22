import { ReadPdfAloudPage } from "@/components/tools/read-pdf-aloud";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("read-pdf-aloud");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ReadPdfAloudPage />}>
            <ToolHelp path="/read-pdf-aloud" />
        </ToolPageShell>
    );
}
