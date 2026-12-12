import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-prefix-suffix");

export default function Page() {
    return <CatalogToolPage slug="add-prefix-suffix" />;
}
