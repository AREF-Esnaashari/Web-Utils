import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypted-share-link");

export default function Page() {
    return <CatalogToolPage slug="encrypted-share-link" />;
}
