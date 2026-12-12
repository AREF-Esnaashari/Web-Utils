import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("torrent-file-inspector");

export default function Page() {
    return <CatalogToolPage slug="torrent-file-inspector" />;
}
