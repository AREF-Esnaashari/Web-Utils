import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rss-feed-viewer");

export default function Page() {
    return <CatalogToolPage slug="rss-feed-viewer" />;
}
