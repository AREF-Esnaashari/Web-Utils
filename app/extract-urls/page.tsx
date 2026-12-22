import { ExtractUrlsPage } from "@/components/tools/extract-urls";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-urls");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractUrlsPage />}>
            <ToolHelp path="/extract-urls" />
        </ToolPageShell>
    );
}
