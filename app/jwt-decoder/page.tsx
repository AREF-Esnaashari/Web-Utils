import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("jwt-decoder");

export default function Page() {
    return <CatalogToolPage slug="jwt-decoder" />;
}
