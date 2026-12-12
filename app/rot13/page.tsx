import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("rot13");

export default function Page() {
    return <CatalogToolPage slug="rot13" />;
}
