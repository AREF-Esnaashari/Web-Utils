import { SerpSnippetPreviewPage } from "@/components/tools/serp-snippet-preview";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("serp-snippet-preview");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<SerpSnippetPreviewPage />}>
            <ToolHelp path="/serp-snippet-preview" />
        </ToolPageShell>
    );
}
