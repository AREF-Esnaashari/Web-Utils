import { TorrentFileInspectorPage } from "@/components/tools/torrent-file-inspector";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("torrent-file-inspector");

export default function Page() {
    return <TorrentFileInspectorPage />;
}
