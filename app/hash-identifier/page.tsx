import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("hash-identifier");

export default function Page() {
    return <CatalogToolPage slug="hash-identifier" />;
}
