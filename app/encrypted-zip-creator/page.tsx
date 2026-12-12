import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("encrypted-zip-creator");

export default function Page() {
    return <CatalogToolPage slug="encrypted-zip-creator" />;
}
