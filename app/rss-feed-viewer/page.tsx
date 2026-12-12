import { RssFeedViewerPage } from "@/components/tools/rss-feed-viewer";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rss-feed-viewer");

export default function Page() {
    return <RssFeedViewerPage />;
}
