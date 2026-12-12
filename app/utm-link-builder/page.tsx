import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("utm-link-builder");

export default function Page() {
    return <CatalogToolPage slug="utm-link-builder" />;
}
