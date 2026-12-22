import { TorrentFileInspectorPage } from "@/components/tools/torrent-file-inspector";
import { ToolPageShell } from "@/components/tool-kit/tool-page-shell";
import { ToolHelp } from "@/components/tool-kit/tool-seo-section";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("torrent-file-inspector");

export default function Page() {
    return (
        <ToolPageShell toolSlot={<TorrentFileInspectorPage />}>
            <ToolHelp path="/torrent-file-inspector" />
        </ToolPageShell>
    );
}
