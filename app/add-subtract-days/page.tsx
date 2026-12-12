import { CatalogToolPage } from "@/components/catalog/catalog-tool-page";
import { catalogMetadata } from "@/lib/catalog";

export const metadata = catalogMetadata("add-subtract-days");

export default function Page() {
    return <CatalogToolPage slug="add-subtract-days" />;
}
