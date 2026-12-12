import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("strip-image-metadata");

export default function Page() {
    return <CatalogToolPage slug="strip-image-metadata" />;
}
