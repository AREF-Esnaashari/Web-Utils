import { ExtractHashtagsPage } from "@/components/tools/extract-hashtags";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("extract-hashtags");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<ExtractHashtagsPage />}>
            <ToolHelp path="/extract-hashtags" />
        </ToolPageShell>
    );
}
