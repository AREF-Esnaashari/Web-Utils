import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("video-thumbnail-grid");

export default function Page() {
    return <CatalogToolPage slug="video-thumbnail-grid" />;
}
