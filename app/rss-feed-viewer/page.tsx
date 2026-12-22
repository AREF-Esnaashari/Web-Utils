import { RssFeedViewerPage } from "@/components/tools/rss-feed-viewer";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rss-feed-viewer");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<RssFeedViewerPage />}>
            <ToolHelp path="/rss-feed-viewer" />
        </ToolPageShell>
    );
}
