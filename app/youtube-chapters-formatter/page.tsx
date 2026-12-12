import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-chapters-formatter");

export default function Page() {
    return <CatalogToolPage slug="youtube-chapters-formatter" />;
}
