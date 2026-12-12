import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("youtube-thumbnail-image");

export default function Page() {
    return <CatalogToolPage slug="youtube-thumbnail-image" />;
}
