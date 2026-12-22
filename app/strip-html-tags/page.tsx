import { StripHtmlTagsPage } from "@/components/tools/strip-html-tags";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strip-html-tags");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<StripHtmlTagsPage />}>
            <ToolHelp path="/strip-html-tags" />
        </ToolPageShell>
    );
}
