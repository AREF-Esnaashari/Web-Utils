import { PosterSplitterPage } from "@/components/tools/poster-splitter";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("poster-splitter");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<PosterSplitterPage />}>
            <ToolHelp path="/poster-splitter" />
        </ToolPageShell>
    );
}
