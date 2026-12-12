import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-expiry-inspector");

export default function Page() {
    return <CatalogToolPage slug="jwt-expiry-inspector" />;
}
